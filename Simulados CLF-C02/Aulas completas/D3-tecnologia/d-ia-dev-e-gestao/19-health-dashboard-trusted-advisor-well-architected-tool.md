# AWS Health Dashboard x AWS Trusted Advisor x Well-Architected Tool (o que cada um olha)

> Domínio 3 (gerenciamento) e Tarefa 4.3 · Prioridade: ⭐⭐ (cai bastante) · Aparece em 16 questões (Health Dashboard), 2 (Well-Architected Tool) do banco, mais as de Trusted Advisor
> Busca: Health Dashboard, Personal Health Dashboard, Service Health Dashboard, API do AWS Health, Trusted Advisor, Well-Architected Tool

## Em uma frase
Três ferramentas que "olham" coisas diferentes: o **Health Dashboard** olha a **AWS** (eventos que afetam você), o **Trusted Advisor** olha a **sua conta** e o **Well-Architected Tool** olha a **sua carga de trabalho**.

## Explicando como se fosse para um amigo
Pense em **um carro**:
- **Health Dashboard** é o **aviso da concessionária**: "estrada interditada, manutenção na rua". É sobre o que acontece **fora do seu carro** e pode te atingir.
- **Trusted Advisor** é o **check-up do mecânico**: olha o seu carro e diz "pneu careca, óleo vencido". Fala da **sua configuração**.
- **Well-Architected Tool** é a **revisão completa com questionário**: "o carro é adequado para a viagem que você planeja?". Compara o **projeto inteiro** com as boas práticas.

## Como funciona
**AWS Health Dashboard** (antes **Personal Health Dashboard** e **Service Health Dashboard**)
- Mostra **eventos da AWS** (falha de serviço, manutenção programada) e o **impacto nos seus recursos**.
- Duas visões: **Service Health** (estado geral dos serviços, público) e **Account Health** (eventos que afetam a sua conta).
- A **API do AWS Health** e o **EventBridge** permitem **automatizar** alertas e ações.

**AWS Trusted Advisor** (veja também: tópico do Domínio 2)
- **Verificações** na conta em: **custo, desempenho, segurança, tolerância a falhas, limites de serviço** e excelência operacional. Só **recomenda**. O conjunto de verificações depende do **plano de Support**.

**AWS Well-Architected Tool**
- Ferramenta gratuita no console para **revisar uma carga de trabalho** contra os **pilares** do **Well-Architected Framework**, respondendo perguntas.
- Gera relatório com **riscos** e **plano de melhoria**.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "ser alertado sobre eventos de serviço AWS que afetam **meus** recursos", "manutenção programada", "degradação" | Health Dashboard |
| "automatizar alertas de eventos do AWS Health" | API do AWS Health |
| "recomendações de melhores práticas em custo, desempenho, segurança, tolerância a falhas" | Trusted Advisor |
| "limites de serviço", "instância parada há 3 meses" | Trusted Advisor |
| "revisar uma carga de trabalho com base nos pilares" | Well-Architected Tool |

## Não confunda com
| Ferramenta | O que olha | Pergunta que responde |
|---|---|---|
| **Health Dashboard** | Eventos **da AWS** | "A AWS tem algum problema que me afeta?" |
| **Trusted Advisor** | **A conta** e suas configurações | "Minha conta segue boas práticas?" |
| **Well-Architected Tool** | **A carga de trabalho** (arquitetura) | "Meu projeto segue os pilares?" |
| Config | Mudanças de configuração de recursos | "O que mudou e está em conformidade?" |
| CloudWatch | Métricas e logs da aplicação | "Quanto de CPU está usando?" |
| Artifact | Relatórios de conformidade da AWS | "Posso provar conformidade?" |

## Preço e custo
- **Health Dashboard:** **gratuito** para todos.
- **Trusted Advisor:** verificações **básicas gratuitas** (limites e algumas de segurança); o **conjunto completo** exige **Business, Enterprise On-Ramp ou Enterprise** (planos clássicos, os cobrados pela prova). Veja também: Domínio 2 e Domínio 4. Categorias: hoje o Trusted Advisor tem 6 (otimização de custos, desempenho, segurança, tolerância a falhas, limites de serviço e excelência operacional); o guia do exame CLF-C02 lista 5, sem excelência operacional.
- **Well-Architected Tool:** **sem custo adicional**.

## Segurança e responsabilidade compartilhada
A AWS entrega as ferramentas. Agir sobre os avisos e recomendações é **do cliente**: nenhuma delas corrige nada sozinha.

## O que o professor falou
- 🎓 **Aula 2:** destacou que o **Trusted Advisor** só **recomenda** (não executa) e deu o exemplo da máquina ligada há 3 meses sem uso (custo). Sobre o Health Dashboard e o Well-Architected Tool como ferramentas, o professor não detalhou nas aulas 1, 2 ou 4.

## Como a prova cobra
- "Alertada sobre eventos do serviço AWS, como degradação, que afetam **especificamente os recursos que ela usa**" → **Health Dashboard**. Trusted Advisor é o distrator (recomenda, não alerta eventos).
- "Inspeciona o ambiente e dá recomendações em custo, desempenho, segurança e tolerância a falhas" → **Trusted Advisor**. Health é o distrator.
- "Revisar uma carga de trabalho com as melhores práticas do Well-Architected e sugerir melhorias" → **Well-Architected Tool** (distratores: Config, Inspector, Artifact).
- Pegadinha: ⚠️ o Well-Architected **Framework** (os pilares, conceito) não é o mesmo que a Tool (ferramenta).

## Para explicar em voz alta (30 a 60 segundos)
"Cada um olha uma coisa diferente. O Health Dashboard avisa de eventos da AWS que afetam meus recursos, como uma manutenção ou queda. O Trusted Advisor olha a minha conta e recomenda melhorias em custo, segurança, desempenho, tolerância a falhas e limites. O Well-Architected Tool olha minha carga de trabalho inteira e compara com os pilares do framework. Os três só informam, nenhum corrige."

## Teste-se
**P:** Qual serviço avisa de eventos da AWS que afetam meus recursos?
**R:** AWS Health Dashboard.

**P:** Qual ferramenta recomenda melhorias de custo, segurança e desempenho na conta?
**R:** AWS Trusted Advisor.

**P:** Qual ferramenta revisa uma carga de trabalho com base nos pilares?
**R:** AWS Well-Architected Tool.

**P:** Como automatizar avisos do Health?
**R:** Pela API do AWS Health, com EventBridge.

**P:** O Health Dashboard tinha qual nome antigo?
**R:** Personal Health Dashboard (e Service Health Dashboard).
