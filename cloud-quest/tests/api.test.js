import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, before, describe, it } from 'node:test';
import { criarApp } from '../src/app.js';
import { lerConfig } from '../src/config.js';

let pasta, servidor, base;

before(async () => {
  pasta = fs.mkdtempSync(path.join(os.tmpdir(), 'cq-teste-'));
  const config = { ...lerConfig({}), pastaDados: pasta, porta: 0, host: '127.0.0.1' };
  servidor = criarApp(config).servidor;
  await new Promise((ok) => servidor.listen(0, '127.0.0.1', ok));
  base = `http://127.0.0.1:${servidor.address().port}`;
});
after(() => { servidor.close(); fs.rmSync(pasta, { recursive: true, force: true }); });

// cliente mínimo com cookie
function cliente() {
  let cookie = '';
  return async (metodo, url, corpo, extra = {}) => {
    const r = await fetch(base + url, {
      method: metodo, redirect: 'manual',
      headers: { ...(corpo !== undefined ? { 'Content-Type': 'application/json' } : {}), ...(cookie ? { Cookie: cookie } : {}), ...extra },
      body: corpo !== undefined ? JSON.stringify(corpo) : undefined
    });
    const set = r.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0].endsWith('=') ? '' : set.split(';')[0];
    const tipo = r.headers.get('content-type') || '';
    return { status: r.status, cabecalhos: r.headers, set, corpo: tipo.includes('json') ? await r.json() : await r.text() };
  };
}

describe('acesso', () => {
  const lorena = cliente();
  let codigo;

  it('sem login: app e dados redirecionam, API responde 401', async () => {
    const anon = cliente();
    assert.equal((await anon('GET', '/')).status, 302);
    assert.equal((await anon('GET', '/dados/quest-dados.js')).status, 302);
    assert.equal((await anon('GET', '/dados/simulados-meus.js')).status, 302);
    assert.equal((await anon('GET', '/dados/aulas.js')).status, 302);
    assert.equal((await anon('GET', '/guia/seguranca.html')).status, 302);
    assert.equal((await anon('GET', '/imagens/cloudtrail.svg')).status, 302);
    assert.equal((await anon('GET', '/api/estado')).status, 401);
    assert.equal((await anon('PUT', '/api/estado', { estado: {} })).status, 401);
    assert.equal((await anon('GET', '/login')).status, 200);
  });

  it('o primeiro cadastro é liberado e valida usuário e senha', async () => {
    assert.equal((await lorena('GET', '/api/status')).corpo.existeUsuario, false);
    assert.equal((await lorena('POST', '/api/cadastro', { usuario: 'lo', senha: 'senha-bem-forte' })).status, 400);
    assert.equal((await lorena('POST', '/api/cadastro', { usuario: 'lorena', senha: 'curta' })).status, 400);
    const r = await lorena('POST', '/api/cadastro', { usuario: 'lorena', senha: 'senha-bem-forte' });
    assert.equal(r.status, 201);
    assert.match(r.corpo.codigoRecuperacao, /^([A-Z2-9]{4}-){5}[A-Z2-9]{4}$/);
    assert.match(r.set, /HttpOnly/);
    assert.match(r.set, /SameSite=Strict/);
    codigo = r.corpo.codigoRecuperacao;
  });

  it('segundo cadastro é recusado com o cadastro fechado', async () => {
    const outro = cliente();
    assert.equal((await outro('POST', '/api/cadastro', { usuario: 'maria', senha: 'outra-senha-forte' })).status, 403);
  });

  it('logada: acessa o app e os dados, com cabeçalhos de segurança', async () => {
    const r = await lorena('GET', '/');
    assert.equal(r.status, 200);
    assert.match(r.cabecalhos.get('content-security-policy'), /frame-ancestors 'none'/);
    assert.equal(r.cabecalhos.get('x-content-type-options'), 'nosniff');
    assert.equal(r.cabecalhos.get('cache-control'), 'no-store');
    assert.equal((await lorena('GET', '/dados/quest-dados.js')).status, 200);
    assert.equal((await lorena('GET', '/dados/simulados-meus.js')).status, 200);
    assert.equal((await lorena('GET', '/dados/aulas.js')).status, 200);
    assert.equal((await lorena('GET', '/dados/curso.js')).status, 200);
    assert.equal((await lorena('GET', '/guia/nao-existe.html')).status, 404);
    assert.equal((await lorena('GET', '/guia/..%2F..%2Fsrc%2Fapp.js')).status, 404);
  });

  it('não deixa sair da pasta (path traversal)', async () => {
    for (const u of ['/dados/..%2Fsrc%2Fapp.js', '/dados/../src/app.js', '/login/..%2F..%2Fpackage.json', '/privado/simulados-meus.js', '/src/app.js']) {
      const r = await lorena('GET', u);
      assert.ok([302, 404].includes(r.status), `${u} -> ${r.status}`);
      assert.ok(!String(r.corpo).includes('criarApp'), u);
    }
  });

  it('o progresso é gravado e lido por usuário', async () => {
    assert.equal((await lorena('GET', '/api/estado')).corpo.estado, null);
    assert.equal((await lorena('PUT', '/api/estado', { estado: { xp: 42, simQ: { a: 1 } } })).status, 200);
    assert.deepEqual((await lorena('GET', '/api/estado')).corpo.estado, { xp: 42, simQ: { a: 1 } });
    // duas abas: a que está desatualizada recebe 409 com o estado atual, em vez de apagar o progresso da outra
    const r1 = await lorena('PUT', '/api/estado', { estado: { xp: 5, aulas: [1] }, base: 0 });
    assert.equal(r1.status, 200); assert.equal(r1.corpo.v, 1);
    const r2 = await lorena('PUT', '/api/estado', { estado: { xp: 9, aulas: [2] }, base: 1 });
    assert.equal(r2.status, 200); assert.equal(r2.corpo.v, 2);
    const velha = await lorena('PUT', '/api/estado', { estado: { xp: 7, aulas: [3] }, base: 1 });
    assert.equal(velha.status, 409); assert.equal(velha.corpo.v, 2); assert.deepEqual(velha.corpo.estado.aulas, [2]);
    assert.deepEqual((await lorena('GET', '/api/estado')).corpo.estado.aulas, [2]);
    assert.equal((await lorena('PUT', '/api/estado', { estado: { xp: 42, simQ: { a: 1 } } })).status, 200);   // sem base: comportamento antigo
    assert.equal((await lorena('PUT', '/api/estado', { estado: [1] })).status, 400);
    assert.equal((await lorena('PUT', '/api/estado', { estado: { grande: 'x'.repeat(520 * 1024) } })).status, 413);
  });

  it('bloqueia pedido de outra origem (CSRF) e corpo que não é JSON', async () => {
    assert.equal((await lorena('PUT', '/api/estado', { estado: { xp: 1 } }, { Origin: 'http://evil.example' })).status, 403);
    const r = await fetch(base + '/api/logout', { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: 'x' });
    assert.equal(r.status, 415);
    assert.equal((await lorena('GET', '/api/estado')).corpo.estado.xp, 42);
  });

  it('login certo, trocar senha derruba outras sessões, e sair encerra', async () => {
    const a = cliente(), b = cliente();
    assert.equal((await a('POST', '/api/login', { usuario: 'Lorena', senha: 'senha-bem-forte' })).status, 200);   // usuário sem diferenciar maiúsculas
    assert.equal((await b('POST', '/api/login', { usuario: 'lorena', senha: 'senha-bem-forte' })).status, 200);
    assert.equal((await a('POST', '/api/senha', { atual: 'errada-errada', nova: 'nova-senha-forte' })).status, 401);
    assert.equal((await a('POST', '/api/senha', { atual: 'senha-bem-forte', nova: 'nova-senha-forte' })).status, 200);
    assert.equal((await a('GET', '/api/estado')).status, 200);
    assert.equal((await b('GET', '/api/estado')).status, 401);
    assert.equal((await a('POST', '/api/logout', {})).status, 200);
    assert.equal((await a('GET', '/api/estado')).status, 401);
    const velha = cliente();
    assert.equal((await velha('POST', '/api/login', { usuario: 'lorena', senha: 'senha-bem-forte', })).status, 401);
    assert.equal((await velha('POST', '/api/login', { usuario: 'lorena', senha: 'nova-senha-forte' })).status, 200);
  });

  it('recuperação: código errado falha; certo redefine, é de uso único e devolve outro', async () => {
    const c = cliente();
    const errado = await c('POST', '/api/recuperar', { usuario: 'lorena', codigo: 'AAAA-AAAA-AAAA-AAAA-AAAA-AAAA', novaSenha: 'senha-recuperada-1' });
    assert.equal(errado.status, 401);
    const ok = await c('POST', '/api/recuperar', { usuario: 'lorena', codigo: codigo.toLowerCase(), novaSenha: 'senha-recuperada-1' });
    assert.equal(ok.status, 200);
    assert.notEqual(ok.corpo.codigoRecuperacao, codigo);
    assert.equal((await c('GET', '/api/estado')).corpo.estado.xp, 42);   // o progresso continua
    const reuso = await cliente()('POST', '/api/recuperar', { usuario: 'lorena', codigo, novaSenha: 'outra-senha-forte-2' });
    assert.equal(reuso.status, 401);
  });

  it('login errado devolve a mesma mensagem, e 5 erros bloqueiam', async () => {
    const c = cliente();
    assert.equal((await c('POST', '/api/login', { usuario: 'lorena', senha: 'senha-recuperada-1' })).status, 200);   // zera o contador de erros
    for (let i = 0; i < 5; i++) {
      const r = await c('POST', '/api/login', { usuario: 'lorena', senha: 'errada-errada' });
      assert.equal(r.status, 401);
      assert.equal(r.corpo.erro, 'Usuário ou senha incorretos.');
    }
    assert.equal((await c('POST', '/api/login', { usuario: 'lorena', senha: 'senha-bem-forte' })).status, 429);
    const fantasma = await c('POST', '/api/login', { usuario: 'ninguem', senha: 'qualquer-coisa' });
    assert.equal(fantasma.corpo.erro, 'Usuário ou senha incorretos.');
  });

  it('só guarda hash: nada de senha em texto nos arquivos', () => {
    const txt = fs.readFileSync(path.join(pasta, 'usuarios.json'), 'utf8');
    for (const s of ['senha-bem-forte', 'nova-senha-forte', 'senha-recuperada-1', codigo]) assert.ok(!txt.includes(s));
  });
});
