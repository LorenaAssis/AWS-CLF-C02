import fs from 'node:fs';
import path from 'node:path';

// Gravação atômica: escreve num arquivo temporário e renomeia, para nunca deixar um JSON pela metade.
export function gravarJson(arquivo, obj) {
  fs.mkdirSync(path.dirname(arquivo), { recursive: true });
  const tmp = `${arquivo}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(obj), { mode: 0o600 });
  fs.renameSync(tmp, arquivo);
}

export function lerJson(arquivo, padrao = null) {
  try { return JSON.parse(fs.readFileSync(arquivo, 'utf8')); }
  catch (e) { if (e.code === 'ENOENT') return padrao; throw e; }
}

export const LIMITE_ESTADO = 512 * 1024;

// Progresso de cada usuário: um arquivo por id. O id é um UUID gerado pelo servidor, nunca vem do cliente.
export function criarArmazem(pastaDados) {
  const arquivo = (uid) => {
    if (!/^[0-9a-f-]{36}$/.test(uid)) throw new Error('id inválido');
    return path.join(pastaDados, 'estado', `${uid}.json`);
  };
  return {
    ler: (uid) => lerJson(arquivo(uid), null),
    gravar(uid, estado) {
      if (!estado || typeof estado !== 'object' || Array.isArray(estado)) throw new Error('Estado inválido.');
      if (JSON.stringify(estado).length > LIMITE_ESTADO) throw Object.assign(new Error('Estado grande demais.'), { status: 413 });
      gravarJson(arquivo(uid), estado);
    }
  };
}
