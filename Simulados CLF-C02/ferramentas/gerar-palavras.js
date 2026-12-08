// Gera a aba "Palavras-chave" do Cloud Quest (window.QUEST_PALAVRAS):
//   - as tabelas "Quando escolher (palavras-chave do enunciado)" das Aulas completas
//   - os macetes do professor (dados/slides-dN.json)
// Rode depois de gerar-aulas.js.
// Uso: node gerar-palavras.js                     -> dados/palavras.js
//      node gerar-palavras.js --servidor <pasta>  -> <pasta>/privado/palavras.js
const fs = require("fs"), path = require("path");
const site = path.resolve(__dirname, "..");
const arg = (n) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; };
const base = path.join(site, "Aulas completas");
global.window = {};
eval(fs.readFileSync(path.join(site, "dados", "aulas.js"), "utf8"));
const AULAS = window.QUEST_AULAS || [];
const limpa = (s) => String(s).replace(/\*\*([^*]+)\*\*/g, "$1").replace(/`([^`]+)`/g, "$1").replace(/(^|\s)\*([^*]+)\*/g, "$1$2").replace(/\s+/g, " ").trim();
const nz = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, " ").trim();

const itens = [], vistos = new Set();
for (const a of AULAS) {
  const bruto = fs.readFileSync(path.join(base, a.arq), "utf8").replace(/\r/g, "");
  const sec = bruto.split(/^## /m).find((s) => /^Quando escolher/i.test(s));
  if (!sec) continue;
  const linhas = sec.split("\n").filter((l) => /^\s*\|/.test(l));
  linhas.slice(1).forEach((l) => {
    if (/^\s*\|?\s*:?-{2,}/.test(l)) return;
    const cel = l.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => limpa(c));
    if (cel.length < 2 || !cel[0] || !cel[1]) return;
    const k = cel[0], r = cel.slice(1).join(" · ");
    const chave = nz(k) + "|" + nz(r);
    if (vistos.has(chave)) return;
    vistos.add(chave);
    itens.push({ k, r, dom: a.dom, aula: a.id });
  });
}
const macetes = [];
for (let d = 1; d <= 4; d++) {
  const f = path.join(site, "dados", `slides-d${d}.json`);
  if (!fs.existsSync(f)) continue;
  const j = JSON.parse(fs.readFileSync(f, "utf8").replace(/^﻿/, ""));
  (j.macetes || []).forEach((m) => macetes.push({ m: limpa(m), dom: d }));
}
const js = "window.QUEST_PALAVRAS = " + JSON.stringify({ itens, macetes }) + ";\n";
const srv = arg("--servidor");
const alvo = srv ? path.join(path.resolve(srv), "privado", "palavras.js") : path.join(site, "dados", "palavras.js");
fs.mkdirSync(path.dirname(alvo), { recursive: true });
fs.writeFileSync(alvo, js, "utf8");
const porD = {}; itens.forEach((i) => (porD[i.dom] = (porD[i.dom] || 0) + 1));
console.log(`palavras-chave: ${itens.length} (${Object.entries(porD).map(([d, n]) => "D" + d + "=" + n).join(" ")}) | macetes do professor: ${macetes.length}`);
console.log("gerado:", alvo, Math.round(js.length / 1024) + " KB");
