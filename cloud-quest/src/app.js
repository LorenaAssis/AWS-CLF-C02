import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { criarArmazem } from './armazem.js';
import { criarLimite } from './limite.js';
import { COOKIE, criarSessoes } from './sessoes.js';
import { criarUsuarios, ErroNegocio } from './usuarios.js';

const TIPOS = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.png': 'image/png' };
const LIMITE_CORPO = 600 * 1024;

const CSP_LOGIN = "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'";
// O app usa Tailwind pelo CDN e scripts inline; por isso essas exceções só valem para a página do app.
const CSP_APP = "default-src 'self'; script-src 'self' 'unsafe-inline' https://cdn.tailwindcss.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";

// As aulas do curso são páginas completas, sem nada externo: scripts e estilos inline, fontes e imagens embutidas.
const CSP_AULA = "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; media-src 'self' data: blob:; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";

export function criarApp(config) {
  const usuarios = criarUsuarios(config.pastaDados);
  const sessoes = criarSessoes(config.sessaoHoras);
  const limite = criarLimite();
  const armazem = criarArmazem(config.pastaDados);
  const pastaLogin = path.join(config.raiz, 'login');
  const pastaApp = path.join(config.raiz, 'app');
  const pastaPrivado = path.join(config.raiz, 'privado');

  // ---------- utilidades ----------
  const ip = (req) => (config.proxy && req.headers['x-forwarded-for'] ? String(req.headers['x-forwarded-for']).split(',')[0].trim() : req.socket.remoteAddress) || '?';
  const seguro = (req) => config.https || (config.proxy && req.headers['x-forwarded-proto'] === 'https');
  const cookies = (req) => Object.fromEntries(String(req.headers.cookie || '').split(';').map((c) => c.trim().split(/=(.*)/s).slice(0, 2)).filter((p) => p[0]));
  const cabecalhos = (res, csp) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'no-referrer');
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
    res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
    res.setHeader('Content-Security-Policy', csp);
    res.setHeader('Cache-Control', 'no-store');
  };
  const json = (res, status, obj) => {
    cabecalhos(res, "default-src 'none'");
    res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(obj));
  };
  const redireciona = (res, para) => { res.writeHead(302, { Location: para, 'Cache-Control': 'no-store' }); res.end(); };
  const cookieSessao = (req, token, maxAge) =>
    `${COOKIE}=${token}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${maxAge}${seguro(req) ? '; Secure' : ''}`;
  const sessaoDe = (req) => sessoes.validar(cookies(req)[COOKIE]);

  function lerCorpo(req) {
    return new Promise((ok, erro) => {
      if (!/^application\/json\b/i.test(req.headers['content-type'] || '')) return erro(new ErroNegocio(415, 'Envie JSON.'));
      let tam = 0; const partes = [];
      req.on('data', (c) => { tam += c.length; if (tam > LIMITE_CORPO) { erro(new ErroNegocio(413, 'Pedido grande demais.')); req.destroy(); } else partes.push(c); });
      req.on('end', () => { try { ok(JSON.parse(Buffer.concat(partes).toString('utf8') || '{}')); } catch { erro(new ErroNegocio(400, 'JSON inválido.')); } });
      req.on('error', erro);
    });
  }
  // CSRF: além do cookie SameSite=Strict, exige que a origem do pedido seja o próprio site.
  function origemOk(req) {
    const o = req.headers.origin;
    if (!o) return true;
    try { return new URL(o).host === req.headers.host; } catch { return false; }
  }

  function arquivo(res, caminho, csp) {
    let dados;
    try { dados = fs.readFileSync(caminho); } catch { return false; }
    cabecalhos(res, csp);
    res.writeHead(200, { 'Content-Type': TIPOS[path.extname(caminho)] || 'application/octet-stream' });
    res.end(dados);
    return true;
  }
  const noDiretorio = (base, nome) => {
    const alvo = path.resolve(base, nome);
    return alvo.startsWith(base + path.sep) ? alvo : null;
  };

  // ---------- rotas da API ----------
  const abreSessao = (req, res, id, usuario) => {
    const token = sessoes.criar(id, usuario);
    res.setHeader('Set-Cookie', cookieSessao(req, token, sessoes.ttlSegundos));
  };
  const exigeSessao = (req, res) => {
    const s = sessaoDe(req);
    if (!s) { json(res, 401, { erro: 'Faça login.' }); return null; }
    return s;
  };
  const bloqueado = (req, res, usuario) => {
    const falta = limite.restante(ip(req), usuario);
    if (!falta) return false;
    res.setHeader('Retry-After', String(falta));
    json(res, 429, { erro: `Muitas tentativas. Tente de novo em ${Math.ceil(falta / 60)} min.` });
    return true;
  };

  const rotas = {
    'GET /api/status': (req, res) => {
      const s = sessaoDe(req);
      json(res, 200, { existeUsuario: usuarios.quantidade() > 0, cadastroAberto: usuarios.quantidade() === 0 || config.cadastroAberto, autenticado: !!s, usuario: s ? s.usuario : null });
    },
    'POST /api/cadastro': async (req, res, corpo) => {
      if (usuarios.quantidade() > 0 && !config.cadastroAberto) return json(res, 403, { erro: 'O cadastro está fechado.' });
      const r = await usuarios.criar(corpo.usuario, corpo.senha);
      abreSessao(req, res, r.id, r.usuario);
      json(res, 201, { usuario: r.usuario, codigoRecuperacao: r.codigo });
    },
    'POST /api/login': async (req, res, corpo) => {
      if (typeof corpo.usuario !== 'string' || !corpo.usuario.trim() || typeof corpo.senha !== 'string' || !corpo.senha) return json(res, 400, { erro: 'Digite usuário e senha.' });
      if (bloqueado(req, res, corpo.usuario)) return;
      const u = await usuarios.entrar(corpo.usuario, corpo.senha);
      if (!u) { limite.falhou(ip(req), corpo.usuario); return json(res, 401, { erro: 'Usuário ou senha incorretos.' }); }
      limite.ok(ip(req), corpo.usuario);
      abreSessao(req, res, u.id, u.usuario);
      json(res, 200, { usuario: u.usuario });
    },
    'POST /api/recuperar': async (req, res, corpo) => {
      if (bloqueado(req, res, corpo.usuario)) return;
      const r = await usuarios.recuperar(corpo.usuario, corpo.codigo, corpo.novaSenha);
      if (!r) { limite.falhou(ip(req), corpo.usuario); return json(res, 401, { erro: 'Usuário ou código de recuperação incorretos.' }); }
      limite.ok(ip(req), corpo.usuario);
      sessoes.encerrarDoUsuario(r.id);
      abreSessao(req, res, r.id, r.usuario);
      json(res, 200, { usuario: r.usuario, codigoRecuperacao: r.codigo });
    },
    'POST /api/logout': (req, res) => {
      sessoes.encerrar(cookies(req)[COOKIE]);
      res.setHeader('Set-Cookie', cookieSessao(req, '', 0));
      json(res, 200, { ok: true });
    },
    'POST /api/senha': async (req, res, corpo) => {
      const s = exigeSessao(req, res); if (!s) return;
      if (bloqueado(req, res, s.usuario)) return;
      try { await usuarios.trocarSenha(s.id, corpo.atual, corpo.nova); }
      catch (e) { if (e.status === 401) limite.falhou(ip(req), s.usuario); throw e; }
      limite.ok(ip(req), s.usuario);
      sessoes.encerrarDoUsuario(s.id, cookies(req)[COOKIE]);   // derruba as outras sessões abertas
      json(res, 200, { ok: true });
    },
    'POST /api/novo-codigo': async (req, res, corpo) => {
      const s = exigeSessao(req, res); if (!s) return;
      if (bloqueado(req, res, s.usuario)) return;
      let codigo;
      try { codigo = await usuarios.novoCodigo(s.id, corpo.senha); }
      catch (e) { if (e.status === 401) limite.falhou(ip(req), s.usuario); throw e; }
      limite.ok(ip(req), s.usuario);
      json(res, 200, { codigoRecuperacao: codigo });
    },
    'GET /api/estado': (req, res) => {
      const s = exigeSessao(req, res); if (!s) return;
      json(res, 200, { usuario: s.usuario, estado: armazem.ler(s.id) });
    },
    'PUT /api/estado': (req, res, corpo) => {
      const s = exigeSessao(req, res); if (!s) return;
      const atual = armazem.ler(s.id), vAtual = (atual && atual._v) || 0;
      if (Number.isInteger(corpo.base) && corpo.base !== vAtual) return json(res, 409, { erro: "Outra aba já salvou.", v: vAtual, estado: atual });
      try { armazem.gravar(s.id, corpo.estado && typeof corpo.estado === "object" && !Array.isArray(corpo.estado) && Number.isInteger(corpo.base) ? { ...corpo.estado, _v: vAtual + 1 } : corpo.estado); } catch (e) { return json(res, e.status || 400, { erro: e.message }); }
      json(res, 200, { ok: true, v: vAtual + 1 });
    }
  };

  // ---------- páginas e arquivos ----------
  function pagina(req, res, url) {
    const s = sessaoDe(req);
    if (url.pathname === '/login' || url.pathname === '/login/') {
      if (s) return redireciona(res, '/');
      return arquivo(res, path.join(pastaLogin, 'index.html'), CSP_LOGIN) || json(res, 404, { erro: 'Não encontrado.' });
    }
    if (url.pathname.startsWith('/login/')) {   // css e js da tela de login (públicos)
      const alvo = noDiretorio(pastaLogin, decodeURIComponent(url.pathname.slice(7)));
      if (alvo && /\.(css|js|svg|ico)$/.test(alvo) && arquivo(res, alvo, CSP_LOGIN)) return;
      return json(res, 404, { erro: 'Não encontrado.' });
    }
    if (!s) return redireciona(res, '/login');
    if (url.pathname === '/' || url.pathname === '/index.html') return arquivo(res, path.join(pastaApp, 'index.html'), CSP_APP) || json(res, 500, { erro: 'App não encontrado.' });
    const img = url.pathname.match(/^\/imagens\/([A-Za-z0-9._-]+\.svg)$/);
    if (img) {
      const alvo = noDiretorio(path.join(pastaApp, 'imagens'), img[1]);
      if (alvo && arquivo(res, alvo, CSP_APP)) return;
      return json(res, 404, { erro: 'Imagem não encontrada.' });
    }
    const g = url.pathname.match(/^\/guia\/([a-z0-9-]+\.html)$/);
    if (g) {
      const alvo = noDiretorio(path.join(pastaPrivado, 'guia'), g[1]);
      if (alvo && arquivo(res, alvo, CSP_AULA)) return;
      return json(res, 404, { erro: 'Aula não encontrada.' });
    }
    const m = url.pathname.match(/^\/dados\/([A-Za-z0-9._-]+\.js)$/);
    if (m) {
      // dados privados (seus simulados) ficam fora do git, em /privado; se não existirem, o app roda só com os públicos
      const privado = noDiretorio(pastaPrivado, m[1]), publico = noDiretorio(path.join(pastaApp, 'dados'), m[1]);
      if (privado && arquivo(res, privado, CSP_APP)) return;
      if (publico && arquivo(res, publico, CSP_APP)) return;
      if (m[1] === 'simulados-meus.js' || m[1] === 'aulas.js' || m[1] === 'painel.js' || m[1] === 'palavras.js' || m[1] === 'curso.js') { cabecalhos(res, CSP_APP); res.writeHead(200, { 'Content-Type': TIPOS['.js'] }); return res.end('/* sem material privado neste servidor */'); }
    }
    return json(res, 404, { erro: 'Não encontrado.' });
  }

  const servidor = http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url, 'http://x');
      if (url.pathname.startsWith('/api/')) {
        const rota = rotas[`${req.method} ${url.pathname}`];
        if (!rota) return json(res, 404, { erro: 'Não encontrado.' });
        if (req.method !== 'GET') {
          if (!origemOk(req)) return json(res, 403, { erro: 'Origem não permitida.' });
          return await rota(req, res, await lerCorpo(req));
        }
        return await rota(req, res, null);
      }
      if (req.method !== 'GET' && req.method !== 'HEAD') return json(res, 405, { erro: 'Método não permitido.' });
      return pagina(req, res, url);
    } catch (e) {
      if (e instanceof ErroNegocio) return json(res, e.status, { erro: e.message });
      console.error('Erro interno:', e);
      if (!res.headersSent) json(res, 500, { erro: 'Erro interno.' });
    }
  });
  return { servidor, usuarios, sessoes };
}
