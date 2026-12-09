// Monta cloud-quest.html a partir do arquivo original (Gemini/aws_cloud_quest_clf_c02.html), sem alterar o original.
// Uso: node montar-quest.js   (rode dentro da pasta "Simulados CLF-C02" ou de qualquer lugar)
const fs = require("fs"), path = require("path");
const site = path.resolve(__dirname, "..");
const origem = path.join(site, "Gemini", "aws_cloud_quest_clf_c02.html");
// Com "--servidor <pasta do projeto cloud-quest>" gera a variante com login no servidor (app/index.html).
const iSrv = process.argv.indexOf("--servidor");
const srv = iSrv > 0 ? path.resolve(process.argv[iSrv + 1]) : null;
const destino = srv ? path.join(srv, "app", "index.html") : path.join(site, "cloud-quest.html");
let h = fs.readFileSync(origem, "utf8");
const roteiro = fs.readFileSync(path.join(__dirname, "extras.js.txt"), "utf8") + fs.readFileSync(path.join(__dirname, "roteiro.js.txt"), "utf8") + fs.readFileSync(path.join(__dirname, "simulados.js.txt"), "utf8") + fs.readFileSync(path.join(__dirname, "aulas.js.txt"), "utf8") + fs.readFileSync(path.join(__dirname, "painel.js.txt"), "utf8") + fs.readFileSync(path.join(__dirname, "palavras.js.txt"), "utf8") + fs.readFileSync(path.join(__dirname, "plano.js.txt"), "utf8") + fs.readFileSync(path.join(__dirname, "historico.js.txt"), "utf8") + fs.readFileSync(path.join(__dirname, "trilha.js.txt"), "utf8") + fs.readFileSync(path.join(__dirname, "curso.js.txt"), "utf8") + fs.readFileSync(path.join(__dirname, "tema.js.txt"), "utf8") + fs.readFileSync(path.join(__dirname, srv ? "servidor.js.txt" : "login.js.txt"), "utf8");

function troca(a, b, todas) {
  if (!h.includes(a)) throw new Error("trecho nao encontrado: " + a.slice(0, 70));
  h = todas ? h.split(a).join(b) : h.replace(a, () => b);
}

// CSS extra
troca("</style>", `
    .rt b { color: #fcd34d; font-weight: 700; }
    .rt code { background: #0f172a; padding: 0 4px; border-radius: 4px; font-size: 0.9em; }
    summary::-webkit-details-marker { display: none; }
    @media print {
      header, footer, nav, .no-print, #toast-container { display: none !important; }
      body { background: #fff !important; color: #000 !important; }
      main section { background: #fff !important; border-color: #999 !important; break-inside: avoid; }
      main * { color: #000 !important; }
    }
  </style>`);
// dados externos
troca("<style>", "<script>(function(){var t='dark';try{var s=localStorage.getItem('cloudquest.tema');if(s==='dark'||s==='navy'||s==='light')t=s}catch(e){}document.documentElement.dataset.theme=t})();</script>\n  <style>");
troca("function updateHeaderUI() {", "function updateHeaderUI() {\n      if (typeof temaSincroniza === 'function') temaSincroniza();");
troca("</head>", srv
  ? '<script src="dados/quest-dados.js"></script>\n<script src="dados/simulados-site.js"></script>\n<script src="dados/simulados-meus.js"></script>\n<script src="dados/aulas.js"></script>\n<script src="dados/painel.js"></script>\n<script src="dados/palavras.js"></script>\n<script src="dados/curso.js"></script>\n</head>'
  :'<script src="dados/quest-dados.js"></script>\n<script src="dados/simulados-quest.js"></script>\n<script src="dados/aulas.js"></script>\n<script src="dados/painel.js"></script>\n<script src="dados/palavras.js"></script>\n<script src="dados/curso.js"></script>\n</head>');
troca('<span class="truncate">Simulado Express</span>', '<span class="truncate">Simulados</span>');
troca('<span class="truncate">Trilha do Curso</span>', '<span class="truncate">Trilha</span>');
troca('function renderTrailView(container) {', 'function renderTrailViewOriginal(container) {');
troca('<span class="truncate">Cola Rápida & Flashcards</span>', '<span class="truncate">Cola rápida</span>');
// navegação: 4 abas
troca('<nav class="grid grid-cols-3 gap-1.5 sm:gap-2 mt-3" aria-label="Navegação Principal">', '<nav class="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-1.5 sm:gap-2 mt-3" aria-label="Navegação Principal">');
troca('</nav>', `<button id="tab-btn-historico" onclick="switchMainTab('historico')" class="main-tab-btn flex items-center justify-center gap-1.5 sm:gap-2 py-2.5 px-2 sm:px-4 rounded-xl text-xs sm:text-sm font-bold transition border">
          <span>🗂️</span>
          <span class="truncate">Histórico</span>
        </button>
      </nav>`);
troca('<button id="tab-btn-cram"', `<button id="tab-btn-painel" onclick="switchMainTab('painel')" class="main-tab-btn flex items-center justify-center gap-1.5 sm:gap-2 py-2.5 px-2 sm:px-4 rounded-xl text-xs sm:text-sm font-bold transition border">
          <span>📊</span>
          <span class="truncate">Painel</span>
        </button>
        <button id="tab-btn-curso" onclick="switchMainTab('curso')" class="main-tab-btn flex items-center justify-center gap-1.5 sm:gap-2 py-2.5 px-2 sm:px-4 rounded-xl text-xs sm:text-sm font-bold transition border">
          <span>🎓</span>
          <span class="truncate">Curso</span>
        </button>
        <button id="tab-btn-palavras" onclick="switchMainTab('palavras')" class="main-tab-btn flex items-center justify-center gap-1.5 sm:gap-2 py-2.5 px-2 sm:px-4 rounded-xl text-xs sm:text-sm font-bold transition border">
          <span>🔑</span>
          <span class="truncate">Palavras-chave</span>
        </button>
        <button id="tab-btn-aulas" onclick="switchMainTab('aulas')" class="main-tab-btn flex items-center justify-center gap-1.5 sm:gap-2 py-2.5 px-2 sm:px-4 rounded-xl text-xs sm:text-sm font-bold transition border">
          <span>📚</span>
          <span class="truncate">Aulas</span>
        </button>
        <button id="tab-btn-plan" onclick="switchMainTab('plan')" class="main-tab-btn flex items-center justify-center gap-1.5 sm:gap-2 py-2.5 px-2 sm:px-4 rounded-xl text-xs sm:text-sm font-bold transition border">
          <span>🧭</span>
          <span class="truncate">Meu Roteiro</span>
        </button>
        <button id="tab-btn-cram"`);
troca("const tabs = ['trail', 'cram', 'exam'];", "const tabs = ['painel', 'curso', 'trail', 'aulas', 'palavras', 'plan', 'cram', 'exam', 'historico'];");
troca("} else if (state.activeMainTab === 'cram') {", "} else if (state.activeMainTab === 'curso') {\n        renderCursoView(main);\n      } else if (state.activeMainTab === 'historico') {\n        renderHistoricoView(main);\n      } else if (state.activeMainTab === 'painel') {\n        renderPainelView(main);\n      } else if (state.activeMainTab === 'palavras') {\n        renderPalavrasView(main);\n      } else if (state.activeMainTab === 'aulas') {\n        renderAulasView(main);\n      } else if (state.activeMainTab === 'plan') {\n        renderPlanView(main);\n      } else if (state.activeMainTab === 'cram') {");
// estado
troca("wrongQuestionIds: []      // array of question IDs missed in last/recent exams", "wrongQuestionIds: [],     // array of question IDs missed in last/recent exams\n      studiedServices: [],      // serviços marcados como estudados (aba Meu Roteiro)\n      awardedServices: [],      // XP já concedido (serviços, tarefas, perguntas)\n      planView: 'roteiro',      // 'roteiro' | 'colinha' | 'plano'\n      planDays: []              // dias do plano de 14 dias concluídos");
troca("{ ...defaultState }", "JSON.parse(JSON.stringify(defaultState))", true);
troca("const STORAGE_KEY = 'aws_cloud_quest_clf_c02_v1';", "if (window.QUEST_FLASH) FLASHCARDS.push(...window.QUEST_FLASH);\n    if (window.QUEST_RADAR) KEYWORD_RADAR.push(...window.QUEST_RADAR);\n    const STORAGE_KEY = 'aws_cloud_quest_clf_c02_v2';");
// progresso geral inclui o roteiro
troca("const pct = Math.round((lessonRatio * 0.7 + cardRatio * 0.3) * 100);", "const svcTotal = (typeof planTotalServices === 'function') ? planTotalServices() : 0;\n      const svcRatio = svcTotal ? Math.min(1, state.studiedServices.length / svcTotal) : 0;\n      const pct = Math.round((lessonRatio * 0.4 + svcRatio * 0.4 + cardRatio * 0.2) * 100);");
// radar: categoria Conceitos
troca("const cats = ['Todos', 'Segurança', 'Tecnologia', 'Cobrança'];", "const cats = ['Todos', 'Conceitos', 'Segurança', 'Tecnologia', 'Cobrança'];");
// código do roteiro + inicialização
troca("window.addEventListener('DOMContentLoaded', () => {\n      renderActiveMainTab();\n    });", roteiro + "\n    window.addEventListener('DOMContentLoaded', () => {\n      applyExtras();\n      aplicaPainel();\n      renderActiveMainTab();\n      " + (srv ? "iniciaServidor" : "iniciaLogin") + "();\n    });");
// botão da conta no topo
troca('title="Resetar Progresso">', 'title="Resetar Progresso">');
troca('          <button onclick="openResetModal()"', '          <button onclick="' + (srv ? "cqsConta" : "cqAbrirConta") + '()" class="px-2.5 py-2 rounded-xl bg-[#1e293b] hover:bg-slate-700 border border-[#334155] text-xs text-slate-300 transition" title="Conta: trocar senha, sair">\n            🔒 Conta\n          </button>\n\n          <button onclick="openResetModal()"');
troca("<title>AWS Cloud Quest • CLF-C02</title>", "<title>AWS Cloud Quest • CLF-C02</title>");
fs.mkdirSync(path.join(destino, ".."), { recursive: true });
if (srv) { fs.mkdirSync(path.join(srv, "app", "dados"), { recursive: true }); fs.copyFileSync(path.join(site, "dados", "quest-dados.js"), path.join(srv, "app", "dados", "quest-dados.js"));
  const imgs = path.join(site, "imagens"), imgsDest = path.join(srv, "app", "imagens");
  if (fs.existsSync(imgs)) { fs.mkdirSync(imgsDest, { recursive: true }); fs.readdirSync(imgs).filter((n) => n.endsWith(".svg")).forEach((n) => fs.copyFileSync(path.join(imgs, n), path.join(imgsDest, n))); }
}
fs.writeFileSync(destino, h);

// checagem de sintaxe dos scripts inline
const scripts = [...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
scripts.forEach((s, i) => { try { new Function(s); console.log("script", i, "sintaxe OK"); } catch (e) { console.log("script", i, "ERRO:", e.message); process.exitCode = 1; } });
console.log("gerado:", destino, Math.round(h.length / 1024) + " KB");
