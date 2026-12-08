# CloudWatch x CloudTrail x Config (quem faz o quê)

> Domínio 2 · Tarefa 2.2 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em cerca de 80 questões do banco (CloudWatch, CloudTrail e Config somados, valor aproximado)
> Busca: CloudWatch, CloudTrail, AWS Config, quem excluiu, desempenho, configuração, auditoria

## Em uma frase
**CloudWatch** mostra **como está o desempenho**, **CloudTrail** mostra **quem fez o quê** e **Config** mostra **como está (e estava) a configuração**.

## Explicando como se fosse para um amigo
Imagine que o servidor é um carro numa empresa. O **CloudWatch** é o **painel do carro**: velocidade, temperatura, combustível, luz de alerta. O **CloudTrail** é a **câmera da garagem** com o livro de registro: quem pegou o carro, quando, e por onde saiu. O **Config** é a **ficha de vistoria**: o carro devia ter pneu X, tanque cheio, ar-condicionado ligado; alguém mexeu? O professor gosta de dizer: CloudTrail é "o X9" e Config é "o checklist".

## Como funciona
| | **Amazon CloudWatch** | **AWS CloudTrail** | **AWS Config** |
|---|---|---|---|
| Pergunta | "Está lento? Está alto?" | "**Quem** fez? **Quando**? De onde?" | "Está **no padrão**? Como **mudou**?" |
| Foco | **Desempenho** e saúde | **Auditoria** de ações (chamadas de API) | **Configuração** e conformidade |
| O que guarda | Métricas, logs, eventos | Eventos de API | Estado/histórico de configuração |
| Ação | **Alarmes**, Auto Scaling, SNS | Registra (não reage sozinho) | Avalia regras e pode **remediar** |
| Exemplo | CPU do EC2 em 95% | Usuário X excluiu a instância às 14h | Security group passou a ter a porta 80 aberta |
| Escopo | Regional | Regional (trilha pode cobrir todas as regiões) | **Regional** |

**Cenário único, três olhares:** alguém abriu a porta 80 de um security group, e a aplicação ficou lenta.
- **CloudTrail:** "o usuário Pedro fez isso às 10h12, do IP tal".
- **Config:** "o security group estava com a porta 22 e passou a ter 22 e 80. Está fora do padrão".
- **CloudWatch:** "o tráfego de rede e a CPU subiram depois disso" e o alarme avisou.

**Trabalham juntos:** os logs do CloudTrail podem ir ao CloudWatch Logs (alarme em evento específico), e o Config usa o histórico para conformidade.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "CPU", "métricas", "alarme", "dashboard", "logs de aplicação" | **CloudWatch** |
| "quem", "quando", "excluiu", "chamada de API", "de qual IP" | **CloudTrail** |
| "alteração de configuração", "fora do padrão", "regras de conformidade" | **Config** |
| "histórico de como o recurso era" | **Config** |
| "auditoria de ações dos usuários" | **CloudTrail** |
| "notificar quando passar do limite" | **CloudWatch** |

## Não confunda com
| Dupla | Diferença que decide |
|---|---|
| CloudWatch x CloudTrail | Desempenho x ação de usuário |
| CloudTrail x Config | **Ação** (quem) x **estado** (como ficou) |
| CloudWatch x Config | Número do momento x configuração do recurso |
| Os três x Trusted Advisor | Trusted Advisor **só recomenda**, não registra nada |
| Os três x GuardDuty | GuardDuty **detecta ameaças** lendo esses logs |
| Os três x Artifact | Artifact: documentos de conformidade **da AWS** |

## Preço e custo
Nenhum dos três é "de graça integral": cada um tem nível gratuito ou parte gratuita (CloudWatch métricas básicas; CloudTrail histórico de 90 dias) e cobra o excedente. Mais detalhes em cada tópico.

## Segurança e responsabilidade compartilhada
A AWS opera os serviços. O **cliente** decide **ativar** (trilhas, Config, alarmes), **definir regras** e **analisar** o que eles registram.

## O que o professor falou
🎓 **Aula 1 e 2:** "memorize assim: **CloudWatch = desempenho; CloudTrail = quem fez o quê; Config = como está a configuração**." Na Aula 1 disse sobre a página de monitoramento: "quase todos vão cair" (CloudWatch, Trusted Advisor, CloudFormation, Config, CloudTrail). **Config é regional; Organizations é global.** Perguntas do chat: CloudWatch × CloudTrail → um é **desempenho**, o outro **auditoria**. Questões: CPU → CloudWatch; registrar e avaliar alterações de configuração → Config; quem excluiu os recursos → CloudTrail.

## Como a prova cobra
- "Monitorar CPU" → CloudWatch. "Quem excluiu um security group e de qual IP" → CloudTrail. "Avaliar conformidade das configurações com histórico" → Config.
- "Quais ajudam em governança, registrando atividades e avaliando configurações (duas)" → **CloudTrail e Config**.
- "Tarefas de conformidade em auditoria (duas)" → **Artifact e Config**.
- ⚠️ Pegadinha: CloudWatch Logs Insights como resposta para "quem". Quem é do CloudTrail.

## Para explicar em voz alta (30 a 60 segundos)
"Eu separo assim. O CloudWatch é o painel do carro: mostra desempenho e dispara alarme. O CloudTrail é a câmera: registra quem fez o quê, quando e de onde. O Config é o checklist: mostra como está a configuração e se saiu do padrão. Se a pergunta é 'está lento', CloudWatch. Se é 'quem fez', CloudTrail. Se é 'o que mudou na configuração', Config."

## Teste-se
**P:** Quem excluiu a instância? Qual serviço?
**R:** CloudTrail.

**P:** CPU alta? Qual serviço?
**R:** CloudWatch.

**P:** O security group mudou de configuração, como era antes?
**R:** Config.

**P:** Qual deles é regional de forma explícita na fala do professor?
**R:** O Config.

**P:** Qual deles dispara alarmes?
**R:** CloudWatch.
