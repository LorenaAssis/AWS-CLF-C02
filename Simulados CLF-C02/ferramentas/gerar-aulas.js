// Lê "Aulas completas/**/NN-slug.md" e gera:
//   dados/aulas.js  (window.QUEST_AULAS)  para o Cloud Quest avulso
//   com "--servidor <pasta>": <pasta>/privado/aulas.js  (o material do curso fica fora do git)
// Uso: node gerar-aulas.js [--pasta <dir de aulas>] [--servidor <dir do projeto cloud-quest>]
const fs = require("fs"), path = require("path");
const site = path.resolve(__dirname, "..");
const arg = (n) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; };
const base = path.resolve(arg("--pasta") || path.join(site, "Aulas completas"));

const GRUPOS = [
  { dir: "D1-conceitos-da-nuvem", dom: 1, grupo: "Conceitos da nuvem", sub: "" },
  { dir: "D2-seguranca-e-conformidade", dom: 2, grupo: "Segurança e conformidade", sub: "" },
  { dir: "D3-tecnologia/a-acesso-e-computacao", dom: 3, grupo: "Tecnologia e serviços", sub: "Acesso e computação" },
  { dir: "D3-tecnologia/b-armazenamento-e-bancos", dom: 3, grupo: "Tecnologia e serviços", sub: "Armazenamento e bancos de dados" },
  { dir: "D3-tecnologia/c-redes-integracao-analise", dom: 3, grupo: "Tecnologia e serviços", sub: "Redes, integração e análise de dados" },
  { dir: "D3-tecnologia/d-ia-dev-e-gestao", dom: 3, grupo: "Tecnologia e serviços", sub: "IA, desenvolvimento e gestão" },
  { dir: "D4-cobranca-e-suporte", dom: 4, grupo: "Cobrança, preços e suporte", sub: "" },
];

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
function inline(s) {
  let t = esc(s);
  t = t.replace(/`([^`]+)`/g, "<code>$1</code>");
  t = t.replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
  t = t.replace(/(^|[\s(])\*([^*\s][^*]*?)\*(?=[\s).,;:!?]|$)/g, "$1<i>$2</i>");
  t = t.replace(/(^|[\s(])_([^_\s][^_]*?)_(?=[\s).,;:!?]|$)/g, "$1<i>$2</i>");
  return t;
}
function tabela(linhas) {
  const cel = (l) => l.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());
  const cab = cel(linhas[0]);
  const corpo = linhas.slice(2).map(cel);
  return `<div class="tbl"><table><thead><tr>${cab.map((c) => `<th>${inline(c)}</th>`).join("")}</tr></thead><tbody>${corpo.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}
// md simples -> html (parágrafos, listas com aninhamento, tabelas, citações, código)
function md(texto) {
  const L = texto.replace(/\r/g, "").split("\n");
  const out = [];
  let i = 0;
  while (i < L.length) {
    const l = L[i];
    if (!l.trim()) { i++; continue; }
    if (/^```/.test(l)) { const buf = []; i++; while (i < L.length && !/^```/.test(L[i])) buf.push(L[i++]); i++; out.push(`<pre>${esc(buf.join("\n"))}</pre>`); continue; }
    if (/^\s*\|/.test(l) && i + 1 < L.length && /^\s*\|?\s*:?-{2,}/.test(L[i + 1])) { const buf = []; while (i < L.length && /^\s*\|/.test(L[i])) buf.push(L[i++]); out.push(tabela(buf)); continue; }
    if (/^###\s+/.test(l)) { out.push(`<h4>${inline(l.replace(/^###\s+/, ""))}</h4>`); i++; continue; }
    if (/^>\s?/.test(l)) { const buf = []; while (i < L.length && /^>\s?/.test(L[i])) buf.push(L[i++].replace(/^>\s?/, "")); out.push(`<blockquote>${buf.map(inline).join("<br>")}</blockquote>`); continue; }
    if (/^\s*([-*+]|\d+[.)])\s+/.test(l)) {
      const itens = [];
      while (i < L.length && (/^\s*([-*+]|\d+[.)])\s+/.test(L[i]) || (/^\s{2,}\S/.test(L[i]) && itens.length))) {
        const m = L[i].match(/^(\s*)([-*+]|\d+[.)])\s+(.*)$/);
        if (m) itens.push({ n: Math.floor(m[1].length / 2), ord: /\d/.test(m[2]), t: m[3] });
        else itens[itens.length - 1].t += " " + L[i].trim();
        i++;
      }
      let html = "", pilha = [];
      const fecha = (ate) => { while (pilha.length > ate) html += `</li></${pilha.pop()}>`; };
      for (const it of itens) {
        const tag = it.ord ? "ol" : "ul";
        if (it.n === 0 && pilha.length && pilha[0] !== tag) fecha(0);
        if (it.n + 1 > pilha.length) { while (pilha.length < it.n + 1) { html += `<${tag}>`; pilha.push(tag); html += "<li>"; if (pilha.length < it.n + 1) {} } }
        else { fecha(it.n + 1); html += "</li><li>"; }
        html += inline(it.t);
      }
      fecha(0);
      out.push(html);
      continue;
    }
    if (/^---+$/.test(l.trim())) { i++; continue; }
    const buf = [];
    while (i < L.length && L[i].trim() && !/^(#{1,3}\s|>|\s*\||```|\s*([-*+]|\d+[.)])\s+)/.test(L[i])) buf.push(L[i++]);
    if (!buf.length) { buf.push(L[i++]); }
    out.push(`<p>${inline(buf.join(" "))}</p>`);
  }
  return out.join("\n");
}
function testeSe(texto) {
  const partes = texto.split(/\*\*P:\*\*/).slice(1);
  if (!partes.length) return md(texto);
  return partes.map((p) => {
    const [q, ...r] = p.split(/\*\*R:\*\*/);
    const resp = r.join(" ").replace(/\s*\/\s*$/, "").trim();
    return `<details class="qa"><summary>${inline(q.replace(/\/\s*$/, "").replace(/^\s*[-*\d.)]+\s*/, "").trim())}</summary><div>${md(resp)}</div></details>`;
  }).join("\n");
}
function plain(h) { return h.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/\s+/g, " ").trim(); }

const aulas = [];
const avisos = [];
for (const g of GRUPOS) {
  const dir = path.join(base, g.dir);
  if (!fs.existsSync(dir)) { avisos.push("pasta ausente: " + g.dir); continue; }
  const arquivos = fs.readdirSync(dir).filter((f) => /^\d+.*\.md$/.test(f) && !f.startsWith("_")).sort();
  for (const f of arquivos) {
    const bruto = fs.readFileSync(path.join(dir, f), "utf8").replace(/^\uFEFF/, "");
    const linhas = bruto.replace(/\r/g, "").split("\n");
    const titulo = (linhas.find((l) => /^#\s+/.test(l)) || "# " + f).replace(/^#\s+/, "").trim();
    const meta = linhas.filter((l) => /^>/.test(l)).join(" ");
    const dom = +((meta.match(/Dom[ií]nio\s*(\d)/) || [])[1] || g.dom);
    const tarefa = (meta.match(/Tarefa\s*([\d.]+)/) || [])[1] || "";
    const prio = Math.min(3, [...((meta.match(/Prioridade:\s*((?:⭐)+)/) || [])[1] || "⭐⭐")].length);
    const nq = +((meta.match(/em\s+(\d+)\s+quest/i) || [])[1] || 0);
    const buscaM = meta.match(/Busca:\s*([^>]*?)(?:$|·)/i);
    const busca = buscaM ? buscaM[1].split(/[,;]/).map((x) => x.trim().toLowerCase()).filter((x) => x.length > 1) : [];
    if (!busca.length) avisos.push("sem 'Busca:' em " + g.dir + "/" + f);
    const corpo = linhas.filter((l) => !/^#\s+/.test(l) && !/^>/.test(l)).join("\n");
    const secoes = [];
    const partes = corpo.split(/^##\s+/m);
    for (const p of partes.slice(1)) {
      const nl = p.indexOf("\n");
      const t = (nl < 0 ? p : p.slice(0, nl)).trim();
      const txt = nl < 0 ? "" : p.slice(nl + 1);
      if (!txt.trim()) continue;
      secoes.push({ t, h: /^teste/i.test(t) ? testeSe(txt) : md(txt) });
    }
    if (!secoes.length) { avisos.push("sem seções em " + g.dir + "/" + f); continue; }
    aulas.push({ id: "a" + (aulas.length + 1), arq: g.dir + "/" + f, dom, grupo: g.grupo, sub: g.sub, n: aulas.length + 1, titulo, tarefa, prio, nq, busca, secoes, txt: plain(secoes.map((s) => s.t + " " + s.h).join(" ")).toLowerCase() });
  }
}
// conta, em palavras inteiras, quantas questões distintas do banco citam os termos de busca de cada aula
{
  global.window = {}; eval(fs.readFileSync(path.join(site, "dados", "simulados-quest.js"), "utf8"));
  const un = (s) => String(s).replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");
  const norm = (s) => un(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const vistos = new Map();
  window.QUEST_SIMS.filter((s) => s.grupo !== "erros").forEach((s) => s.questions.forEach((q) => { const k = norm(q.q).slice(0, 80); if (!vistos.has(k)) vistos.set(k, norm(q.q + " " + q.o.join(" "))); }));
  const textos = [...vistos.values()];
  const re = (t) => new RegExp("(^|[^a-z0-9])" + norm(t).replace(/[.*+?^${}()|[]\]/g, "\$&") + "([^a-z0-9]|$)");
  aulas.forEach((a) => { const rs = a.busca.filter((t) => norm(t).length >= 2).map(re); a.nq = rs.length ? textos.filter((x) => rs.some((r) => r.test(x))).length : 0; });
}
const js = "window.QUEST_AULAS = " + JSON.stringify(aulas) + ";\n";
const srv = arg("--servidor");
const alvo = srv ? path.join(path.resolve(srv), "privado", "aulas.js") : path.join(site, "dados", "aulas.js");
fs.mkdirSync(path.dirname(alvo), { recursive: true });
fs.writeFileSync(alvo, js, "utf8");
const porDom = {}; aulas.forEach((a) => { const k = a.dom + (a.sub ? " " + a.sub : ""); porDom[k] = (porDom[k] || 0) + 1; });
console.log("aulas:", aulas.length, "|", Object.entries(porDom).map(([k, v]) => k + "=" + v).join(" | "));
console.log("gerado:", alvo, Math.round(js.length / 1024) + " KB");
avisos.forEach((a) => console.log("AVISO:", a));
