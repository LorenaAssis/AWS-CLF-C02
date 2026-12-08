// Gera dados/simulados-quest.js (window.QUEST_SIMS e window.QUEST_ASSUNTOS) para o Cloud Quest.
// Junta: 4 simulados do site (dados/simulado*.json), 12 simulados da Lorena + erros (dados/meus.js) e as 28 questões do Gemini.
// Uso: node gerar-banco-quest.js   (a classificação por assunto vem do index.html, para ter uma fonte só)
const fs = require("fs"), path = require("path");
const site = path.resolve(__dirname, "..");
const idx = fs.readFileSync(path.join(site, "index.html"), "utf8");
const i0 = idx.indexOf("const ASSUNTOS = ["), i1 = idx.indexOf("const ASSUNTO_POR_K");
const ASSUNTOS = eval("(" + idx.slice(i0 + "const ASSUNTOS = ".length, i1).trim().replace(/;$/, "") + ")");
const cont = (re, s) => (s.match(re) || []).length;
function assunto(q, dom) {
  const certas = q.answer.map((i) => q.options[i]).join(" "), ops = q.options.join(" ");
  let best = null, bs = -1;
  ASSUNTOS.filter((a) => !dom || a.d === dom).forEach((a) => {
    const p = cont(a.re, q.question) * 2 + cont(a.re, certas) * 3 + cont(a.re, ops) * 0.5;
    if (p > bs) { bs = p; best = a; }
  });
  return best || ASSUNTOS.find((a) => a.k === "gestao");
}
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const sims = [];
function add(id, grupo, titulo, nota, qs) {
  const questions = qs.map((q) => {
    const a = assunto(q, q.domain || 0);
    return { id: q.id, q: esc(q.question), o: q.options.map(esc), a: q.answer, m: q.answer.length > 1 ? 1 : 0, e: esc(q.explanation || ""), x: q.errou ? 1 : 0, d: q.domain || a.d, s: a.k };
  });
  sims.push({ id, grupo, titulo, nota: nota || "", questions });
}
// simulados do site
for (let n = 1; n <= 4; n++) {
  const j = JSON.parse(fs.readFileSync(path.join(site, "dados", `simulado${n}.json`), "utf8"));
  add("S" + n, "site", `Simulado ${n}`, "", j.questions.map((q) => ({ ...q, id: q.id })));
}
// simulados dela
global.window = {}; eval(fs.readFileSync(path.join(site, "dados", "meus.js"), "utf8"));
const M = global.window.BANCO_MEUS;
Object.keys(M).map(Number).filter((n) => n !== 30).sort((a, b) => a - b).forEach((n) => add("M" + n, "meus", M[n].titulo, M[n].nota, M[n].questions));
// questões do Gemini
{
  const h = fs.readFileSync(path.join(site, "Gemini", "aws_cloud_quest_clf_c02.html"), "utf8");
  const i = h.indexOf("const EXAM_QUESTIONS = ["), s = h.indexOf("\n    ];", i);
  const arr = eval(h.slice(i + "const EXAM_QUESTIONS = ".length, s + 7).replace(/;\s*$/, ""));
  const DM = { Conceitos: 1, "Segurança": 2, Tecnologia: 3, "Cobrança": 4 };
  const questions = arr.map((q) => {
    const o = { id: "G-" + q.id, domain: DM[q.domain], question: q.question, options: q.options, answer: [q.correct], explanation: q.explanation };
    const a = assunto(o, o.domain);
    return { id: o.id, q: q.question, o: q.options, a: o.answer, m: 0, e: q.explanation, x: 0, d: o.domain, s: a.k };
  });
  sims.push({ id: "G", grupo: "site", titulo: "Questões do Cloud Quest", nota: "", questions });
}
// ids únicos
const vistos = new Set(); let dup = 0;
sims.forEach((s) => s.questions.forEach((q) => { if (vistos.has(q.id)) { dup++; q.id += "_" + s.id; } vistos.add(q.id); }));
// erros do ano passado: aponta para as mesmas questões (mesmo id, para as estatísticas unirem)
const erros = [];
sims.filter((s) => s.grupo === "meus").forEach((s) => s.questions.forEach((q) => { if (q.x) erros.push(q); }));
sims.push({ id: "ERROS", grupo: "erros", titulo: "Só os erros do ano passado", nota: "", questions: erros });

const assuntos = ASSUNTOS.map((a) => ({ k: a.k, d: a.d, nome: a.nome }));
const iSrv = process.argv.indexOf("--servidor");
let out;
if (iSrv > 0) {
  // Variante com servidor: o que é seu (simulados do ano passado e erros) vai para privado/, que o .gitignore exclui.
  const srv = path.resolve(process.argv[iSrv + 1]);
  const publicos = sims.filter((s) => s.grupo === "site"), privados = sims.filter((s) => s.grupo !== "site");
  fs.mkdirSync(path.join(srv, "app", "dados"), { recursive: true }); fs.mkdirSync(path.join(srv, "privado"), { recursive: true });
  const a = "window.QUEST_SIMS = " + JSON.stringify(publicos) + ";\nwindow.QUEST_ASSUNTOS = " + JSON.stringify(assuntos) + ";\n";
  const b = "window.QUEST_SIMS.push(..." + JSON.stringify(privados) + ");\n";
  fs.writeFileSync(path.join(srv, "app", "dados", "simulados-site.js"), a, "utf8");
  fs.writeFileSync(path.join(srv, "privado", "simulados-meus.js"), b, "utf8");
  out = a + b;
  console.log("público:", publicos.map((s) => s.id).join(","), "| privado:", privados.map((s) => s.id).join(","));
} else {
  out = "window.QUEST_SIMS = " + JSON.stringify(sims) + ";\nwindow.QUEST_ASSUNTOS = " + JSON.stringify(assuntos) + ";\n";
  fs.writeFileSync(path.join(site, "dados", "simulados-quest.js"), out, "utf8");
}
let tot = 0;
sims.forEach((s) => { if (s.grupo !== "erros") tot += s.questions.length; console.log(s.id.padEnd(6), s.titulo.padEnd(36), String(s.questions.length).padStart(3), "q,", s.questions.filter((q) => q.m).length, "multi"); });
console.log("total (sem 'erros'):", tot, "| ids duplicados renomeados:", dup, "| tamanho:", Math.round(out.length / 1024), "KB");
