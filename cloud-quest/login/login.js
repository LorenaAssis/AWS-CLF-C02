'use strict';
// Tela de login: entrar, criar conta, esqueci a senha e código de recuperação.
const cartao = document.getElementById('cartao');
let status = { existeUsuario: true, cadastroAberto: false };
let animou = false;

const el = (tag, attrs, ...filhos) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (k === 'class') e.className = v; else if (k.startsWith('on')) e[k] = v; else if (v !== false && v != null) e.setAttribute(k, v);
  }
  filhos.flat().forEach((f) => e.append(f && f.nodeType ? f : document.createTextNode(f ?? '')));
  return e;
};
const campo = (rotulo, attrs) => el('label', null, el('span', null, rotulo), el('input', attrs));
const pausa = (ms) => new Promise((r) => setTimeout(r, ms));

async function api(metodo, url, corpo) {
  const r = await fetch(url, { method: metodo, headers: corpo ? { 'Content-Type': 'application/json' } : {}, body: corpo ? JSON.stringify(corpo) : undefined, credentials: 'same-origin' });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.erro || 'Algo deu errado. Tente de novo.');
  return j;
}

// "Hello, Word." -> comentário do dev -> apaga -> texto certo (toca uma vez)
async function hero() {
  const t = document.getElementById('digita'), o = document.getElementById('ops'), final = 'Bem-vinda ao Cloud Quest.';
  if (animou || matchMedia('(prefers-reduced-motion: reduce)').matches) { t.textContent = final; return; }
  animou = true;
  const digita = async (s, ms) => { for (const c of s) { t.textContent += c; await pausa(ms + Math.random() * ms * 0.8); } };
  await pausa(500); await digita('Hello, Word.', 65); await pausa(600);
  o.textContent = '// ops. o dev errou o código...'; await pausa(1300);
  while (t.textContent.length) { t.textContent = t.textContent.slice(0, -1); await pausa(30); }
  await digita(final, 50); o.textContent = '// corrigido ✓';
}

function formulario(campos, textoBtn, ocupado, aoEnviar, extra) {
  const err = el('div', { class: 'erro', role: 'alert' });
  const btn = el('button', { class: 'principal', type: 'submit' }, textoBtn);
  const f = el('form', { novalidate: '' }, extra, campos, btn, err);
  f.onsubmit = async (e) => {
    e.preventDefault(); err.textContent = ''; btn.disabled = true; btn.textContent = ocupado;
    try { await aoEnviar(Object.fromEntries([...f.querySelectorAll('input')].map((i, n) => [n, i.value]))); }
    catch (x) { err.textContent = x.message; }
    btn.disabled = false; btn.textContent = textoBtn;
  };
  return f;
}

function mostrar(titulo, sub, ...corpo) {
  cartao.replaceChildren(el('h2', null, titulo), el('p', { class: 'sub' }, sub), ...corpo.filter(Boolean));
  const i = cartao.querySelector('input:not([type=checkbox])');
  if (i) i.focus();
}
const voltarLink = (texto, fn) => el('div', { class: 'centro' }, el('button', { class: 'link', type: 'button', onclick: fn }, texto));
const depoisDeEntrar = () => { location.href = '/'; };

function telaEntrar() {
  mostrar('Entrar', 'Use seu usuário e senha.',
    formulario([
      campo('Usuário', { type: 'text', autocomplete: 'username', autocapitalize: 'none', spellcheck: 'false', maxlength: 40 }),
      campo('Senha', { type: 'password', autocomplete: 'current-password' })
    ], 'Entrar', 'Verificando…', async (v) => {
      if (!v[0].trim() || !v[1]) throw new Error('Digite usuário e senha.');
      await api('POST', '/api/login', { usuario: v[0], senha: v[1] });
      depoisDeEntrar();
    }),
    voltarLink('Esqueci minha senha', telaEsqueci),
    status.cadastroAberto && status.existeUsuario ? voltarLink('Criar uma conta', telaCriar) : null);
}

function telaCriar() {
  mostrar('Criar conta', 'Escolha um usuário e uma senha para guardar seu progresso.',
    formulario([
      campo('Usuário', { type: 'text', autocomplete: 'username', autocapitalize: 'none', spellcheck: 'false', maxlength: 40 }),
      campo('Senha (mínimo 10 caracteres)', { type: 'password', autocomplete: 'new-password' }),
      campo('Confirme a senha', { type: 'password', autocomplete: 'new-password' })
    ], 'Criar conta', 'Criando…', async (v) => {
      if (v[0].trim().length < 3) throw new Error('O usuário precisa ter pelo menos 3 caracteres.');
      if (v[1].length < 10) throw new Error('A senha precisa ter pelo menos 10 caracteres.');
      if (v[1] !== v[2]) throw new Error('As senhas não conferem.');
      const r = await api('POST', '/api/cadastro', { usuario: v[0], senha: v[1] });
      telaCodigo(r.codigoRecuperacao, v[0]);
    }, el('div', { class: 'aviso' }, 'No próximo passo você recebe um código de recuperação para usar em "Esqueci minha senha". Ele aparece só uma vez.')),
    status.existeUsuario ? voltarLink('Já tenho conta', telaEntrar) : null);
}

function telaEsqueci() {
  mostrar('Esqueci minha senha', 'Informe seu usuário, o código de recuperação e a nova senha.',
    formulario([
      campo('Usuário', { type: 'text', autocomplete: 'username', autocapitalize: 'none', spellcheck: 'false', maxlength: 40 }),
      campo('Código de recuperação', { type: 'text', autocomplete: 'off', spellcheck: 'false', placeholder: 'XXXX-XXXX-XXXX-XXXX-XXXX-XXXX' }),
      campo('Nova senha (mínimo 10 caracteres)', { type: 'password', autocomplete: 'new-password' }),
      campo('Confirme a nova senha', { type: 'password', autocomplete: 'new-password' })
    ], 'Redefinir senha', 'Verificando…', async (v) => {
      if (v[2].length < 10) throw new Error('A nova senha precisa ter pelo menos 10 caracteres.');
      if (v[2] !== v[3]) throw new Error('As senhas não conferem.');
      const r = await api('POST', '/api/recuperar', { usuario: v[0], codigo: v[1], novaSenha: v[2] });
      telaCodigo(r.codigoRecuperacao, v[0], true);
    }),
    voltarLink('Voltar', telaEntrar));
}

function telaCodigo(codigo, usuario, aposRecuperar) {
  const msg = el('div', { class: 'msg' });
  const email = el('input', { type: 'email', autocomplete: 'email', placeholder: 'seuemail@exemplo.com' });
  const ok = el('input', { type: 'checkbox' });
  const seguir = el('button', { class: 'principal', type: 'button', disabled: '', onclick: depoisDeEntrar }, 'Continuar');
  ok.onchange = () => { seguir.disabled = !ok.checked; };
  mostrar(aposRecuperar ? 'Senha redefinida' : 'Código de recuperação',
    aposRecuperar ? 'Esse código foi usado. Guarde o novo: o antigo não vale mais.' : 'Com ele você redefine a senha se esquecer. Ele aparece só agora.',
    el('div', { class: 'codigo' }, codigo),
    el('button', { class: 'sec', type: 'button', onclick: async () => { try { await navigator.clipboard.writeText(codigo); msg.textContent = 'Código copiado.'; } catch { msg.textContent = 'Não consegui copiar; selecione e copie à mão.'; } } }, 'Copiar código'),
    el('div', { class: 'espaco' }, email),
    el('button', { class: 'sec', type: 'button', onclick: () => {
      const para = email.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(para)) { msg.textContent = 'Digite um e-mail válido.'; return; }
      const corpo = `Código de recuperação do meu AWS Cloud Quest (usuário: ${usuario}):\n\n${codigo}\n\nPara redefinir a senha: abra o site, clique em "Esqueci minha senha", informe o usuário, cole este código e escolha uma nova senha. Não compartilhe este código.`;
      location.href = `mailto:${encodeURIComponent(para)}?subject=${encodeURIComponent('Código de recuperação - AWS Cloud Quest')}&body=${encodeURIComponent(corpo)}`;
      msg.textContent = 'Seu programa de e-mail abriu com a mensagem pronta. Confira e envie.';
    } }, 'Enviar para meu e-mail'),
    msg,
    el('div', { class: 'aviso' }, 'Quem tiver este código redefine sua senha. Guarde no seu e-mail pessoal ou num gerenciador de senhas, nunca no e-mail da empresa.'),
    el('label', { class: 'check' }, ok, 'Já guardei o código em lugar seguro'),
    seguir);
}

(async () => {
  hero();
  try { status = await api('GET', '/api/status'); }
  catch { mostrar('Servidor indisponível', 'Não consegui falar com o servidor. Confira se ele está rodando e recarregue a página.'); return; }
  if (status.autenticado) { depoisDeEntrar(); return; }
  if (!status.existeUsuario) telaCriar(); else telaEntrar();
})();
