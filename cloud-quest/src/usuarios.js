import crypto from 'node:crypto';
import path from 'node:path';
import { gravarJson, lerJson } from './armazem.js';

export class ErroNegocio extends Error {
  constructor(status, mensagem) { super(mensagem); this.status = status; }
}

const KDF = { N: 2 ** 15, r: 8, p: 1, tamanho: 32 };
export const MIN_SENHA = 10;
const ALFABETO = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function scrypt(segredo, sal) {
  const maxmem = 128 * KDF.N * KDF.r * 2;
  return new Promise((ok, erro) => crypto.scrypt(String(segredo).normalize('NFC'), sal, KDF.tamanho, { N: KDF.N, r: KDF.r, p: KDF.p, maxmem }, (e, k) => (e ? erro(e) : ok(k))));
}
const igual = (a, b) => a.length === b.length && crypto.timingSafeEqual(a, b);
const chave = (u) => String(u).trim().toLowerCase();
export const normalizarCodigo = (c) => String(c ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '');
const novoCodigo = () => [...crypto.randomBytes(24)].map((b) => ALFABETO[b & 31]).join('').match(/.{4}/g).join('-');
// O código tem 120 bits de entropia, então um hash rápido com sal basta.
const hashCodigo = (codigo, sal) => crypto.createHash('sha256').update(Buffer.concat([sal, Buffer.from(normalizarCodigo(codigo))])).digest();

export function validarUsuario(u) {
  const v = String(u ?? '').trim();
  if (v.length < 3) throw new ErroNegocio(400, 'O usuário precisa ter pelo menos 3 caracteres.');
  if (v.length > 40 || !/^[\p{L}\p{N}._@-]+$/u.test(v)) throw new ErroNegocio(400, 'Use no usuário só letras, números, ponto, hífen, sublinhado ou @, sem espaços.');
  return v;
}
export function validarSenha(s, rotulo = 'A senha') {
  if (typeof s !== 'string' || s.length < MIN_SENHA) throw new ErroNegocio(400, `${rotulo} precisa ter pelo menos ${MIN_SENHA} caracteres.`);
  if (s.length > 200) throw new ErroNegocio(400, `${rotulo} é longa demais.`);
  return s;
}

export function criarUsuarios(pastaDados) {
  const arquivo = path.join(pastaDados, 'usuarios.json');
  let db = lerJson(arquivo, { usuarios: {} });
  let fila = Promise.resolve();
  const salvar = () => gravarJson(arquivo, db);
  const exclusivo = (fn) => { const p = fila.then(fn); fila = p.catch(() => {}); return p; };   // uma alteração por vez
  const porNome = (u) => Object.values(db.usuarios).find((x) => chave(x.usuario) === chave(u));
  const SAL_FALSO = crypto.randomBytes(16);

  async function hashSenha(senha) {
    const sal = crypto.randomBytes(16);
    return { sal: sal.toString('base64'), hash: (await scrypt(senha, sal)).toString('base64') };
  }
  async function conferir(u, senha) {
    const alvo = u ? Buffer.from(u.hash, 'base64') : Buffer.alloc(KDF.tamanho);
    const calc = await scrypt(senha, u ? Buffer.from(u.sal, 'base64') : SAL_FALSO);   // mesmo custo com ou sem usuário
    return !!u && igual(alvo, calc);
  }
  async function gerarCodigo(u) {
    const codigo = novoCodigo(), sal = crypto.randomBytes(16);
    u.rec = { sal: sal.toString('base64'), hash: hashCodigo(codigo, sal).toString('base64') };
    return codigo;
  }

  return {
    quantidade: () => Object.keys(db.usuarios).length,
    nome: (id) => db.usuarios[id]?.usuario ?? null,

    criar: (usuario, senha) => exclusivo(async () => {
      const nome = validarUsuario(usuario);
      validarSenha(senha);
      if (porNome(nome)) throw new ErroNegocio(409, 'Esse usuário já existe.');
      const id = crypto.randomUUID();
      const u = { id, usuario: nome, ...(await hashSenha(senha)), criadoEm: new Date().toISOString() };
      const codigo = await gerarCodigo(u);
      db.usuarios[id] = u; salvar();
      return { id, usuario: nome, codigo };
    }),

    entrar: async (usuario, senha) => {
      const u = porNome(usuario ?? '');
      const ok = await conferir(u, String(senha ?? ''));
      return ok ? { id: u.id, usuario: u.usuario } : null;
    },

    trocarSenha: (id, atual, nova) => exclusivo(async () => {
      const u = db.usuarios[id];
      validarSenha(nova, 'A nova senha');
      if (!(await conferir(u, String(atual ?? '')))) throw new ErroNegocio(401, 'Senha atual incorreta.');
      Object.assign(u, await hashSenha(nova)); salvar();
    }),

    novoCodigo: (id, senha) => exclusivo(async () => {
      const u = db.usuarios[id];
      if (!(await conferir(u, String(senha ?? '')))) throw new ErroNegocio(401, 'Senha incorreta.');
      const codigo = await gerarCodigo(u); salvar();
      return codigo;
    }),

    // Redefinir com o código: ele é de uso único, então devolvemos um novo.
    recuperar: (usuario, codigo, nova) => exclusivo(async () => {
      validarSenha(nova, 'A nova senha');
      if (normalizarCodigo(codigo).length !== 24) throw new ErroNegocio(400, 'O código tem 24 letras e números (6 grupos de 4).');
      const u = porNome(usuario ?? '');
      const sal = u ? Buffer.from(u.rec.sal, 'base64') : SAL_FALSO;
      const calc = hashCodigo(codigo, sal);
      if (!u || !igual(Buffer.from(u.rec.hash, 'base64'), calc)) return null;
      Object.assign(u, await hashSenha(nova));
      const novo = await gerarCodigo(u); salvar();
      return { id: u.id, usuario: u.usuario, codigo: novo };
    }),

    // Para o administrador (scripts/redefinir-senha.js): não exige a senha antiga.
    redefinirComoAdmin: (usuario, nova) => exclusivo(async () => {
      validarSenha(nova, 'A nova senha');
      const u = porNome(usuario);
      if (!u) throw new ErroNegocio(404, 'Usuário não encontrado.');
      Object.assign(u, await hashSenha(nova)); salvar();
      return u.id;
    }),
    recarregar() { db = lerJson(arquivo, { usuarios: {} }); }
  };
}
