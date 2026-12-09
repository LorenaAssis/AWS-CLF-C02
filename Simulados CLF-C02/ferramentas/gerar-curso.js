// Gera a lista das aulas do curso (guia-rapido/*.html) para a aba Curso do Cloud Quest.
// Uso: node gerar-curso.js                     -> dados/curso.js
//      node gerar-curso.js --servidor <pasta>  -> <pasta>/privado/curso.js e copia as aulas para <pasta>/privado/guia/
const fs = require("fs"), path = require("path");
const site = path.resolve(__dirname, "..");
const dirGuia = path.join(site, "guia-rapido");
const AULAS = [
  { id: "conceitos", n: 1, t: "Conceitos da nuvem", e: "☁️", d: "Vantagens da nuvem, infraestrutura global, Well-Architected, CAF e migração" },
  { id: "seguranca", n: 2, t: "Segurança", e: "🛡️", d: "Responsabilidade compartilhada, IAM, Shield, WAF, GuardDuty, KMS, CloudTrail" },
  { id: "computacao", n: 3, t: "Servidores e computação", e: "🖥️", d: "EC2, Auto Scaling, Load Balancer, Lambda, contêineres e Beanstalk" },
  { id: "armazenamento", n: 4, t: "Armazenamento e bancos", e: "🗄️", d: "S3 e todas as classes, EBS, EFS, RDS, Aurora, DynamoDB e Redshift" },
  { id: "rede", n: 5, t: "Rede e entrega", e: "🌐", d: "VPC, gateways, Route 53, CloudFront, Direct Connect e VPN" },
  { id: "integracao-ia", n: 6, t: "Integração, análise e IA", e: "🧩", d: "SQS, SNS, EventBridge, Athena, Glue e os serviços de IA" },
  { id: "custos", n: 7, t: "Custos e preços", e: "💰", d: "Modelos de compra do EC2, Budgets, Cost Explorer e Pricing Calculator" },
  { id: "suporte", n: 8, t: "Suporte", e: "🛟", d: "Planos de suporte, Trusted Advisor e recursos de ajuda" },
];
const bloco = fs.readFileSync(path.join(__dirname, "tema-aula.txt"), "utf8").trim();
function comTema(f) {
  let t = fs.readFileSync(f, "utf8");
  t = t.replace(/\n?<!--cq-tema-inicio-->[\s\S]*?<!--cq-tema-fim-->/, "");
  if (!t.includes("</head>")) throw new Error("sem </head>: " + f);
  t = t.replace("</head>", () => bloco + "\n</head>");
  fs.writeFileSync(f, t);
}
const lista = AULAS.map((a) => {
  const f = path.join(dirGuia, a.id + ".html");
  const ok = fs.existsSync(f);
  if (ok) comTema(f);
  return { ...a, arquivo: a.id + ".html", disponivel: ok, kb: ok ? Math.round(fs.statSync(f).size / 1024) : 0 };
});
const js = "window.QUEST_CURSO = " + JSON.stringify({ aulas: lista }) + ";\n";
const i = process.argv.indexOf("--servidor");
if (i > 0) {
  const srv = path.resolve(process.argv[i + 1]);
  const destGuia = path.join(srv, "privado", "guia");
  fs.mkdirSync(destGuia, { recursive: true });
  lista.filter((a) => a.disponivel).forEach((a) => fs.copyFileSync(path.join(dirGuia, a.arquivo), path.join(destGuia, a.arquivo)));
  fs.writeFileSync(path.join(srv, "privado", "curso.js"), js, "utf8");
  console.log("servidor:", path.join(srv, "privado", "curso.js"), "| aulas copiadas para privado/guia:", lista.filter((a) => a.disponivel).length);
} else {
  fs.writeFileSync(path.join(site, "dados", "curso.js"), js, "utf8");
  console.log("gerado: dados/curso.js");
}
console.log("prontas:", lista.filter((a) => a.disponivel).map((a) => a.id).join(", ") || "nenhuma", "| em produção:", lista.filter((a) => !a.disponivel).length);
