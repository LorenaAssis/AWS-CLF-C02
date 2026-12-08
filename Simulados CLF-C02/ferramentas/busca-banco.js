// Uso: node busca-banco.js <termo> [<termo2> ...] [--max N]
// Procura no banco de 1170+ questões (site + simulados dela) as perguntas que citam o termo (sem diferenciar maiúsculas).
// Mostra enunciado, alternativas, resposta certa e explicação. Use para ver COMO A PROVA COBRA cada serviço.
const fs = require("fs");
const arq = require("path").join(__dirname, "..", "dados", "simulados-quest.js");
global.window = {}; eval(fs.readFileSync(arq, "utf8"));
const un = (s) => String(s).replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");
const args = process.argv.slice(2);
let max = 12; const i = args.indexOf("--max"); if (i >= 0) { max = +args[i + 1]; args.splice(i, 2); }
const termos = args.map((t) => t.toLowerCase());
const visto = new Set(); let achou = 0, total = 0;
const LET = "ABCDEF";
for (const s of window.QUEST_SIMS) {
  if (s.grupo === "erros") continue;
  for (const q of s.questions) {
    const txt = un(q.q + " " + q.o.join(" ")).toLowerCase();
    if (!termos.some((t) => txt.includes(t))) continue;
    const chave = un(q.q).slice(0, 70);
    if (visto.has(chave)) continue; visto.add(chave); total++;
    if (achou >= max) continue; achou++;
    console.log(`\n[${s.titulo}] ${un(q.q)}`);
    q.o.forEach((o, k) => console.log(`  ${LET[k]}) ${un(o)}${q.a.includes(k) ? "   <== CERTA" : ""}`));
    if (q.e) console.log(`  Explicação: ${un(q.e).slice(0, 300)}`);
  }
}
console.log(`\n(${total} questões distintas citam ${termos.join(" / ")}; mostradas ${achou})`);
