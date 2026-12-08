# AWS Config

> Domínio 2 · Tarefa 2.2 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 41 questões do banco
> Busca: AWS Config, configuração de recursos, regras de conformidade, histórico de configuração, desvio de configuração

## Em uma frase
O AWS Config **registra e avalia a configuração** dos seus recursos ao longo do tempo e **avisa quando algo foge do padrão** definido.

## Explicando como se fosse para um amigo
Pense em um **checklist de inspeção** da empresa: "todo computador do Financeiro deve ter 8 GB, Linux e só a porta 22 aberta". O Config tira uma **foto da configuração** de cada recurso, compara com o checklist e, se alguém mudou (colocou Windows, abriu as portas 80 e 443, aumentou o disco), **marca como fora do padrão** e guarda o histórico de como era antes. Ele não impede a mudança; ele **registra e acusa**.

## Como funciona
- **Registra** continuamente a configuração dos recursos (EC2, S3, security groups, IAM etc.) e **guarda o histórico** de mudanças (linha do tempo por recurso).
- **Avalia com regras (Config Rules):** regras prontas (gerenciadas) ou personalizadas, como "buckets não podem ser públicos" ou "volumes EBS precisam estar criptografados". O resultado é **conforme** ou **não conforme**.
- **Correção automática (remediação):** pode acionar uma ação (via **Systems Manager Automation**) para corrigir o recurso fora do padrão.
- **Integrações:** avisa via **Amazon SNS** e/ou **EventBridge**; guarda o histórico e os snapshots em um bucket do **Amazon S3**.
- **Visão multi-conta** com agregadores (Organizations).
- **É regional:** precisa ser ativado em cada região em que você tem recursos (o professor destacou isso).
- Serve para **conformidade, auditoria e investigação** de "como era e como ficou".
- **Responde ao "como está/estava"**; quem fez a alteração é do CloudTrail.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "registrar e avaliar alterações de configuração" | **AWS Config** |
| "histórico de configuração dos recursos" | **Config** |
| "verificar conformidade das configurações com regras" | **Config** |
| "fora do padrão", "desvio de configuração" | **Config** |
| "rastrear, registrar e auditar alterações de configuração" | **Config** |
| "bucket ficou público ao longo dos meses" | **Config** |

## Não confunda com
| Parece, mas não é | Diferença que decide |
|---|---|
| Config x CloudTrail | Config: **estado/configuração**. CloudTrail: **quem fez a chamada** |
| Config x CloudWatch | Config: configuração. CloudWatch: desempenho |
| Config x Trusted Advisor | Trusted Advisor só **recomenda**, sem histórico por recurso |
| Config x Inspector | Inspector: vulnerabilidades de software. Config: configuração dos recursos |
| Config x Artifact | Artifact: documentos de conformidade **da AWS**. Config: avalia **os seus** recursos |
| Config x Audit Manager | Audit Manager coleta evidências para auditoria (usa dados do Config e do CloudTrail) |

## Preço e custo
Cobra por **item de configuração registrado** e por **avaliação de regra**, mais o armazenamento no S3. **Não é gratuito** (na prova aparece "Config" entre as alternativas que cobram, em contraste com o Organizations).

## Segurança e responsabilidade compartilhada
A AWS opera o serviço. O **cliente** ativa o Config, **escolhe e escreve as regras**, define o padrão e corrige o que estiver fora dele.

## O que o professor falou
🎓 **Aula 1 e 2:** "também é de auditoria, mas **específico para configuração de recursos**": avaliação, registro e acompanhamento. Exemplo (setor de logística): uma EC2 **T2 micro, 8 GB, Linux, porta 22**; alguém mudou para **T3 micro, 50 GB, Windows, portas 80 e 443** e passou a baixar filmes. O Config registra e avalia isso. "**Nunca duvidem do usuário**": permissão mal aplicada é a origem. Analogia dele: **checklist** (um padrão por setor) comparado com a configuração real. Trabalha com **SNS** e guarda histórico no **S3**. **É regional** (o Organizations é global). Questão: requisito de conformidade de **registrar e avaliar alterações de configuração** → **Config**.

## Como a prova cobra
- "Monitorar continuamente se os recursos estão em conformidade com regras de configuração e manter histórico de alterações" → **Config**. Distratores: Artifact, Macie, Shield.
- "Rastrear, registrar e auditar alterações de configuração" → **Config**.
- "Serviços que ajudam a demonstrar conformidade (duas)" → **Artifact e Config**.
- "Governança e conformidade, registrando atividades e avaliando configurações (duas)" → **CloudTrail e Config**.
- ⚠️ Pegadinha: "qual serviço **não** tem custo adicional?" → Organizations; Config e CloudWatch cobram.

## Para explicar em voz alta (30 a 60 segundos)
"O Config é o checklist da minha conta. Ele registra a configuração de cada recurso, guarda o histórico e compara com regras que eu defini. Se alguém abriu uma porta que não devia ou deixou um bucket público, ele marca como não conforme e pode avisar por SNS ou até corrigir sozinho. Ele não diz quem fez, isso é do CloudTrail. É regional."

## Teste-se
**P:** O que o Config responde?
**R:** Como está (e como estava) a configuração dos recursos, e se está dentro do padrão.

**P:** O Config é regional ou global?
**R:** Regional.

**P:** Ele diz quem fez a alteração?
**R:** Não, isso é o CloudTrail.

**P:** O que são Config Rules?
**R:** Regras que avaliam se os recursos estão em conformidade.

**P:** Onde ele guarda o histórico?
**R:** Em um bucket do Amazon S3.
