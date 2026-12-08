// Gera os dados do Painel do Cloud Quest (window.QUEST_PAINEL):
//   - ranking dos serviços mais citados nos simulados (com a aula correspondente)
//   - perguntas que se repetem em 3 ou mais simulados
//   - roteiro das 4 aulas de revisão (dados/slides-dN.json), com a aula mais parecida de cada assunto
// Rode depois de gerar-banco-quest.js e gerar-aulas.js.
// Uso: node gerar-painel.js                      -> dados/painel.js
//      node gerar-painel.js --servidor <pasta>   -> <pasta>/privado/painel.js (material do curso fica fora do git)
const fs = require("fs"), path = require("path");
const site = path.resolve(__dirname, "..");
const arg = (n) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; };
const un = (s) => String(s).replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");
const nz = (s) => un(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const chave = (s) => nz(s).replace(/\(escolha[^)]*\)/g, "").replace(/[^a-z0-9]+/g, " ").trim();
const escRe = (t) => t.split("").map((c) => (".*+?^${}()|[]\\/".includes(c) ? "\\" + c : c)).join("");
const re = (t) => new RegExp("(^|[^a-z0-9])" + escRe(nz(t)) + "([^a-z0-9]|$)");

global.window = {};
eval(fs.readFileSync(path.join(site, "dados", "simulados-quest.js"), "utf8"));
const SIMS = window.QUEST_SIMS.filter((s) => s.grupo !== "erros");
eval(fs.readFileSync(path.join(site, "dados", "aulas.js"), "utf8"));
const AULAS = window.QUEST_AULAS || [];

// ---- perguntas distintas ----
const grupos = new Map();
SIMS.forEach((s) => s.questions.forEach((q) => {
  const k = chave(q.q).slice(0, 100);
  if (!grupos.has(k)) grupos.set(k, { copias: [], sets: new Set() });
  const g = grupos.get(k);
  g.copias.push({ q, set: s.titulo });
  g.sets.add(s.titulo);
}));
const distintas = [...grupos.values()].map((g) => {
  const c0 = g.copias[0].q;
  return { g, txt: nz(c0.q + " " + c0.o.join(" ")), cert: nz(c0.a.map((i) => c0.o[i]).join(" ")) };
});

// ---- ranking de serviços ----
const SERV = [
  ["Amazon EC2", ["ec2", "elastic compute cloud"]], ["Amazon S3", ["s3", "simple storage service"]], ["AWS IAM", ["iam", "identity and access management"]],
  ["AWS Trusted Advisor", ["trusted advisor"]], ["Amazon RDS", ["rds"]], ["AWS Artifact", ["artifact"]], ["Planos de suporte AWS", ["support", "suporte"]],
  ["Amazon VPC", ["vpc"]], ["Amazon DynamoDB", ["dynamodb"]], ["Amazon Inspector", ["inspector"]], ["AWS Well-Architected", ["well-architected", "well architected"]],
  ["AWS Config", ["aws config"]], ["AWS Shield", ["shield"]], ["Amazon EBS", ["ebs", "elastic block store"]], ["Amazon CloudFront", ["cloudfront"]], ["AWS WAF", ["waf"]],
  ["AWS Lambda", ["lambda"]], ["AWS CloudTrail", ["cloudtrail"]], ["Amazon CloudWatch", ["cloudwatch"]], ["Amazon GuardDuty", ["guardduty"]], ["AWS Organizations", ["organizations"]],
  ["AWS Cost Explorer", ["cost explorer"]], ["AWS Direct Connect", ["direct connect"]], ["AWS Budgets", ["budgets"]], ["Amazon Redshift", ["redshift"]], ["AWS CAF", ["caf", "cloud adoption framework"]],
  ["CI/CD (CodePipeline, CodeDeploy...)", ["codedeploy", "codepipeline", "codebuild", "codecommit"]], ["Amazon Macie", ["macie"]], ["AWS KMS", ["kms", "key management"]], ["Amazon Aurora", ["aurora"]],
  ["AWS CloudFormation", ["cloudformation"]], ["AWS Snow Family", ["snowball", "snowmobile", "snowcone"]], ["Amazon Route 53", ["route 53"]], ["AWS Pricing Calculator", ["pricing calculator"]],
  ["Elastic Load Balancing", ["load balancer", "load balancing", "elb"]], ["AWS Storage Gateway", ["storage gateway"]], ["AWS Secrets Manager", ["secrets manager"]], ["AWS Marketplace", ["marketplace"]],
  ["AWS Outposts", ["outposts"]], ["Amazon SQS", ["sqs", "simple queue"]], ["AWS Systems Manager", ["systems manager"]], ["AWS Fargate", ["fargate"]], ["Amazon EFS", ["efs", "elastic file system"]],
  ["Amazon Athena", ["athena"]], ["AWS Security Hub", ["security hub"]], ["AWS DMS", ["dms", "database migration service"]], ["AWS Health Dashboard", ["health dashboard"]], ["Amazon ECS", ["ecs", "elastic container service"]],
  ["Amazon QuickSight", ["quicksight"]], ["AWS Elastic Beanstalk", ["beanstalk"]], ["Amazon EC2 Auto Scaling", ["auto scaling"]], ["Amazon SNS", ["sns", "simple notification"]],
  ["AWS IAM Identity Center", ["identity center", "single sign-on"]], ["AWS Transit Gateway", ["transit gateway"]], ["AWS Global Accelerator", ["global accelerator"]], ["Amazon Polly", ["polly"]],
  ["Amazon Rekognition", ["rekognition"]], ["Amazon Connect", ["amazon connect"]], ["Amazon WorkSpaces", ["workspaces"]], ["AWS Compute Optimizer", ["compute optimizer"]],
];
const DICA = { "AWS IAM": "iam", "Amazon VPC": "vpc", "Planos de suporte AWS": "planos de suporte", "AWS Well-Architected": "well-architected", "AWS CAF": "cloud adoption framework", "CI/CD (CodePipeline, CodeDeploy...)": "codecommit", "Elastic Load Balancing": "elastic load balancing", "AWS Snow Family": "snow family" };
const FIXO = {
  "AWS Trusted Advisor": "30-trusted-advisor-e-health-dashboard.md", "Planos de suporte AWS": "20-planos-de-suporte-classicos.md", "Amazon DynamoDB": "16-amazon-dynamodb.md",
  "AWS Systems Manager": "15-systems-manager.md", "Amazon Connect": "04-amazon-lex-connect.md", "AWS Organizations": "08-aws-organizations.md",
  "Amazon CloudWatch": "25-", "AWS Shield": "11-", "AWS WAF": "12-",
};
function aulaPorArquivo(f, dom) { const a = AULAS.find((x) => x.arq.split("/").pop().startsWith(f) && (!dom || x.dom === dom)); return a ? a.id : null; }
function aulaDoServico(nome, termos) {
  if (FIXO[nome]) { const id = aulaPorArquivo(FIXO[nome], /^\d+-$/.test(FIXO[nome]) ? 2 : 0); if (id) return id; }
  const alvo = [DICA[nome] || nome.replace(/^(Amazon|AWS)\s+/, "")].concat(termos).map(nz);
  const cands = AULAS.map((a) => {
    const t = nz(a.titulo);
    let p = 0;
    alvo.forEach((x, i) => { if (re(x).test(t)) p += i === 0 ? 3 : 1; });
    if (p && /x |como escolher|comparativo|checklist|glossario|regras de ouro/.test(t)) p -= 1.5;
    return { a, p: p - t.length / 400 };
  }).filter((c) => c.p > 0).sort((x, y) => y.p - x.p);
  return cands.length ? cands[0].a.id : null;
}
const servicos = SERV.map(([nome, termos]) => {
  const rs = termos.map(re);
  const citam = distintas.filter((x) => rs.some((r) => r.test(x.txt))).length;
  const certa = distintas.filter((x) => rs.some((r) => r.test(x.cert))).length;
  const aula = aulaDoServico(nome, termos);
  const a = AULAS.find((y) => y.id === aula);
  return { nome, citam, certa, aula, dom: a ? a.dom : 0, termos };
}).sort((a, b) => b.citam - a.citam);

// ---- perguntas repetidas (3+ simulados) ----
const repetidas = [...grupos.values()].filter((g) => g.sets.size >= 3).map((g) => {
  // representante: a cópia cuja resposta é a mais comum entre as cópias; entre essas, uma sem "errou antes"
  const conta = {};
  g.copias.forEach((c) => { const r = c.q.a.map((i) => chave(c.q.o[i])).sort().join("|"); (conta[r] = conta[r] || []).push(c); });
  const melhor = Object.values(conta).sort((a, b) => b.length - a.length)[0];
  const rep = melhor.find((c) => !c.q.x) || melhor[0];
  return { id: rep.q.id, n: g.sets.size, q: un(rep.q.q), resp: rep.q.a.map((i) => un(rep.q.o[i])).join(" + "), sets: [...g.sets] };
}).sort((a, b) => b.n - a.n || a.q.localeCompare(b.q));

// ---- aulas de revisão (slides) ----
const tokens = (s) => new Set(nz(s).replace(/[^a-z0-9 ]+/g, " ").split(/\s+/).filter((w) => w.length > 2 && !["aws", "amazon", "com", "para", "dos", "das", "que", "uma", "nos", "por"].includes(w)));
const ASSUNTO_FIXO = [
  [/dedicad/, "D4-cobranca-e-suporte/07-"], [/sob demanda/, "D4-cobranca-e-suporte/03-"], [/reservad|savings/, "D4-cobranca-e-suporte/04-"],
  [/spot/, "D4-cobranca-e-suporte/06-"], [/classes de armazenamento/, "b-armazenamento-e-bancos/02-"], [/tipos de instancia|familias de instancia/, "a-acesso-e-computacao/05-"],
];
function aulaDoAssunto(as) {
  const fx = ASSUNTO_FIXO.find(([r]) => r.test(nz(as.titulo)));
  if (fx) { const a = AULAS.find((x) => x.arq.includes(fx[1])); if (a) return a.id; }
  // 1º: o título do assunto cita um serviço do ranking -> aula desse serviço (o mais cobrado, se citar vários)
  const tit = nz(as.titulo);
  const hit = servicos.filter((s) => s.aula && s.termos.some((t) => re(t).test(tit)));
  if (hit.length) return hit[0].aula;
  const t = tokens(as.titulo + " " + (as.servicos || []).join(" "));
  let best = null, bp = 0;
  AULAS.forEach((a) => {
    const u = tokens(a.titulo + " " + a.busca.join(" "));
    let i = 0; t.forEach((w) => { if (u.has(w)) i++; });
    const p = i / Math.sqrt(u.size + 1);
    if (p > bp) { bp = p; best = a.id; }
  });
  return bp > 0.25 ? best : null;
}
const revisao = [];
for (let d = 1; d <= 4; d++) {
  const f = path.join(site, "dados", `slides-d${d}.json`);
  if (!fs.existsSync(f)) continue;
  const j = JSON.parse(fs.readFileSync(f, "utf8").replace(/^﻿/, ""));
  (j.assuntos || []).forEach((a) => { a.aula = aulaDoAssunto(a); });
  revisao.push({ dom: d, titulo: j.titulo, assuntos: j.assuntos || [], servicos: j.servicos || [], macetes: j.macetes || [], questoes: j.questoes || [] });
}

const dados = { geradoEm: new Date().toISOString().slice(0, 10), totalDistintas: distintas.length, totalSimulados: SIMS.length, servicos, repetidas, revisao };
const js = "window.QUEST_PAINEL = " + JSON.stringify(dados) + ";\n";
const srv = arg("--servidor");
const alvo = srv ? path.join(path.resolve(srv), "privado", "painel.js") : path.join(site, "dados", "painel.js");
fs.mkdirSync(path.dirname(alvo), { recursive: true });
fs.writeFileSync(alvo, js, "utf8");
console.log(`painel: ${servicos.length} serviços | ${repetidas.length} perguntas repetidas | revisão: ${revisao.map((r) => "D" + r.dom + "=" + r.assuntos.length).join(" ") || "nenhuma"}`);
console.log("gerado:", alvo, Math.round(js.length / 1024) + " KB");
if (process.argv.includes("--ver")) {
  servicos.forEach((s) => console.log(String(s.citam).padStart(4), s.nome.padEnd(32), "->", s.aula ? AULAS.find((a) => a.id === s.aula).titulo.slice(0, 70) : "(sem aula)"));
  revisao.forEach((r) => r.assuntos.forEach((a) => console.log("D" + r.dom, a.titulo.slice(0, 50).padEnd(50), "->", a.aula ? AULAS.find((x) => x.id === a.aula).titulo.slice(0, 60) : "(sem aula)")));
}
