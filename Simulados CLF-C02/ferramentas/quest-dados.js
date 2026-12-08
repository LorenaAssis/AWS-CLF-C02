// Gera dados/quest-dados.js para o cloud-quest.html a partir do "Guia de Estudos CLF-C02.md" (versão curta).
// Uso: node quest-dados.js "<Guia de Estudos CLF-C02.md>" "<pasta dados>"
const fs = require("fs"), path = require("path");
const [mdFile, dirDados] = process.argv.slice(2);
const DOM = {
  1: { name: "Conceitos de nuvem", short: "Conceitos", weight: 24 },
  2: { name: "Segurança e conformidade", short: "Segurança", weight: 30 },
  3: { name: "Tecnologia e serviços da nuvem", short: "Tecnologia", weight: 34 },
  4: { name: "Cobrança, preços e suporte", short: "Cobrança", weight: 12 },
};
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const inline = (s) => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
const plain = (s) => s.replace(/\*\*/g, "").replace(/`/g, "").trim();
const cells = (l) => l.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());

const lines = fs.readFileSync(mdFile, "utf8").replace(/^\uFEFF/, "").split(/\r?\n/);
const dominios = {};
for (const d of [1, 2, 3, 4]) dominios[d] = { domain: d, ...DOM[d], tasks: [], cola: [], review: [] };
let curD = 0, task = null, modo = "", quizBuf = null, quizTitulo = "";
const flash = [], radar = [];

function parseQuiz(blk) {
  const qs = []; let cur = null, campo = null;
  for (const raw of blk) {
    const ln = raw.trim(); if (!ln) continue;
    let m;
    if ((m = ln.match(/^\*\*(\d+)\.\*\*\s*(.*)$/))) { cur = { q: m[2], o: [], r: "", e: "" }; qs.push(cur); campo = "q"; }
    else if (cur && (m = ln.match(/^([A-F])\)\s*(.*)$/))) { cur.o.push(m[2]); campo = "o"; }
    else if (cur && (m = ln.match(/^Resposta:\s*(.*)$/i))) { cur.r = m[1]; campo = "r"; }
    else if (cur && (m = ln.match(/^Explicação:\s*(.*)$/i))) { cur.e = m[1]; campo = "e"; }
    else if (cur) { if (campo === "q") cur.q += " " + ln; else if (campo === "o") cur.o[cur.o.length - 1] += " " + ln; else if (campo === "e") cur.e += " " + ln; }
  }
  return qs.map((q) => {
    const r = q.r.split(/[,\s]+/).filter(Boolean).map((x) => "ABCDEF".indexOf(x.toUpperCase())).filter((x) => x >= 0);
    if (!r.length || r.some((x) => x >= q.o.length)) throw new Error("resposta invalida: " + q.q.slice(0, 50));
    return { q: plain(q.q), o: q.o.map(plain), correct: r, explanation: plain(q.e) };
  });
}

for (let i = 0; i < lines.length; i++) {
  const l = lines[i]; let m;
  if ((m = l.match(/^## Domínio (\d)/))) { curD = +m[1]; task = null; modo = ""; continue; }
  if (/^## /.test(l)) { curD = 0; task = null; modo = ""; continue; }
  if ((m = l.match(/^### Tarefa (\d\.\d): (.*)$/))) {
    task = { id: m[1], title: plain(m[2]), bullets: [], figures: [], services: [], pitfalls: [], quiz: [] };
    dominios[curD].tasks.push(task); modo = ""; continue;
  }
  if ((m = l.match(/^#### Revisão rápida do Domínio (\d)/))) { task = null; curD = +m[1]; modo = "review"; continue; }
  if ((m = l.match(/^#### Cola do Domínio (\d)/))) { task = null; curD = +m[1]; modo = "cola"; continue; }
  if (/^:::quiz/.test(l)) {
    quizBuf = []; quizTitulo = l.replace(/^:::quiz\s*/, ""); i++;
    while (i < lines.length && !/^:::\s*$/.test(lines[i])) { quizBuf.push(lines[i]); i++; }
    if (task) task.quiz = parseQuiz(quizBuf).map((q, n) => ({ ...q, id: `${task.id}-q${n + 1}` }));
    quizBuf = null; continue;
  }
  if (modo === "review" && (m = l.match(/^- \[ \]\s*(.*)$/))) { dominios[curD].review.push(inline(m[1])); continue; }
  if (modo === "cola" && /^\|/.test(l) && !/^\|[\s-|]+\|$/.test(l)) {
    const c = cells(l); if (/^Se o enunciado diz/i.test(c[0])) continue;
    if (c.length >= 2) dominios[curD].cola.push({ t: plain(c[0]), s: plain(c[1]) });
    continue;
  }
  if (!task) continue;
  if (/^\*\*Em 30 segundos\*\*/.test(l)) { modo = "b30"; continue; }
  if (/^\*\*Pegadinhas:?\*\*/.test(l)) { modo = "peg"; continue; }
  if ((m = l.match(/^!\[([^\]]*)\]\(([^)]+)\)\s*$/))) { task.figures.push({ alt: plain(m[1]), src: m[2].replace(/^.*?imagens\//, "imagens/") }); continue; }
  if (modo === "b30" && /^- /.test(l)) { task.bullets.push(inline(l.slice(2))); continue; }
  if (modo === "peg" && /^- /.test(l)) { task.pitfalls.push(inline(l.slice(2))); continue; }
  if (/^\|/.test(l) && i + 1 < lines.length && /^\|[\s:|-]+\|$/.test(lines[i + 1])) {
    const head = cells(l); i += 2; const rows = [];
    while (i < lines.length && /^\|/.test(lines[i])) { rows.push(cells(lines[i])); i++; }
    i--;
    if (head.length === 3 && /enunciado diz/i.test(head[1])) {
      for (const r of rows) task.services.push({ name: inline(r[0]), kw: inline(r[1]), confuse: inline(r[2]) });
    }
    continue;
  }
}

// flashcards e radar derivados
let fcN = 0;
for (const d of [1, 2, 3, 4]) {
  for (const t of dominios[d].tasks) {
    t.services.forEach((s) => {
      const nome = plain(s.name.replace(/<[^>]+>/g, "")).replace(/&amp;/g, "&");
      const kw = s.kw.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
      const cf = s.confuse.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
      const prof = (kw.match(/🎓\s*"([^"]+)"/) || [])[1] || "";
      flash.push({ id: `fcx${++fcN}`, domain: DOM[d].short, front: `Tarefa ${t.id}: quais palavras-chave do enunciado levam a "${nome}"?`, back: `🔑 ${kw}  ⚠️ Não confunda com: ${cf}`, mnemonic: prof ? `O professor: "${prof}"` : "" });
    });
    // coberto: a cola abaixo alimenta o radar
  }
  for (const c of dominios[d].cola) radar.push({ trigger: c.t, service: c.s, category: DOM[d].short, tip: "" });
}

const out = Object.values(dominios);
const nSvc = out.reduce((a, d) => a + d.tasks.reduce((b, t) => b + t.services.length, 0), 0);
const nQ = out.reduce((a, d) => a + d.tasks.reduce((b, t) => b + t.quiz.length, 0), 0);
const vazias = out.flatMap((d) => d.tasks.filter((t) => !t.services.length || !t.bullets.length).map((t) => t.id));
fs.writeFileSync(path.join(dirDados, "quest-dados.js"),
  "window.QUEST_ROTEIRO = " + JSON.stringify(out) + ";\nwindow.QUEST_FLASH = " + JSON.stringify(flash) + ";\nwindow.QUEST_RADAR = " + JSON.stringify(radar) + ";\n", "utf8");
console.log(`tarefas: ${out.reduce((a, d) => a + d.tasks.length, 0)} | servicos/termos: ${nSvc} | perguntas: ${nQ} | flashcards: ${flash.length} | radar: ${radar.length} | tarefas sem servicos/bullets: ${vazias.join(",") || "nenhuma"}`);
out.forEach((d) => console.log(` D${d.domain}: ${d.tasks.map((t) => `${t.id}(${t.services.length}s/${t.figures.length}f/${t.quiz.length}q)`).join(" ")} | cola ${d.cola.length} | revisao ${d.review.length}`));
