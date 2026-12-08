# Amazon Inspector

> Domínio 2 · Tarefa 2.4 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 41 questões do banco
> Busca: Amazon Inspector, vulnerabilidades, CVE, varredura de software, avaliação de segurança

## Em uma frase
O Amazon Inspector **varre automaticamente** instâncias EC2, imagens de contêiner e funções Lambda em busca de **vulnerabilidades de software** e exposição de rede indevida.

## Explicando como se fosse para um amigo
É o **inspetor da prefeitura** que vistoria o prédio procurando defeitos: fiação velha, extintor vencido, porta de incêndio travada. Ele não fica vigiando quem entra (isso é o GuardDuty). Ele checa **as máquinas por dentro**: "esse servidor está com uma versão do sistema que tem uma falha conhecida, vá corrigir". Resultado: uma lista priorizada do que consertar antes que alguém aproveite a brecha.

## Como funciona
- **Gerenciamento de vulnerabilidades contínuo e automático.** Ao ativar, ele descobre os recursos e varre sem você agendar.
- **O que ele examina:**
  - **Instâncias Amazon EC2** (pacotes de software do SO e aplicações, e acessibilidade de rede).
  - **Imagens de contêiner** no **Amazon ECR**.
  - **Funções AWS Lambda** (código e dependências).
- **Vulnerabilidades e Exposições Comuns (CVE):** compara o que está instalado com a base de falhas conhecidas.
- Gera **achados** com **pontuação de risco** (score) para priorizar.
- **Reescaneia** automaticamente quando um novo pacote é instalado ou uma nova CVE é publicada.
- Para EC2, usa o **agente do AWS Systems Manager (SSM Agent)** na varredura baseada em agente (a instância precisa ser gerenciada pelo SSM). No modo híbrido, instâncias sem o SSM Agent podem ser varridas sem agente, via snapshots do EBS.
- Envia achados ao **AWS Security Hub** e ao **Amazon EventBridge**.
- Verifica **falhas conhecidas**, não "invasões em andamento".

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "vulnerabilidades de software", "CVE" | **Amazon Inspector** |
| "verificar continuamente instâncias EC2 em busca de vulnerabilidades" | **Inspector** |
| "varredura de imagens de contêiner", "funções Lambda" | **Inspector** |
| "avaliar vulnerabilidades das aplicações" | **Inspector** |
| "exposição de rede não intencional" | **Inspector** |
| "gerenciamento automatizado de vulnerabilidades" | **Inspector** |

## Não confunda com
| Parece, mas não é | Diferença que decide |
|---|---|
| Inspector x GuardDuty | Inspector: **falha** no software (preventivo). GuardDuty: **ameaça em andamento** (detectivo) |
| Inspector x Macie | Inspector: máquinas e código. Macie: **dados sensíveis no S3** |
| Inspector x Config | Config: configuração dos recursos e histórico. Inspector: falhas de software |
| Inspector x Trusted Advisor | Trusted Advisor: recomendações gerais (porta aberta, custo). Inspector: vulnerabilidade técnica |
| Inspector x Security Hub | Security Hub só **agrega** o que o Inspector acha |
| Inspector x WAF | WAF bloqueia requisições; Inspector acha as falhas |

## Preço e custo
Cobra por **recurso verificado** (instância, imagem, função) por mês, com **período de teste gratuito de 15 dias** para contas novas. Sem valores de dólar aqui.

## Segurança e responsabilidade compartilhada
Os **achados do Inspector** apontam falhas no que **o cliente** gerencia (SO convidado, aplicações, dependências). Corrigir (aplicar patch) é do **cliente**. A AWS opera o serviço de varredura.

## O que o professor falou
O professor não tratou o Inspector pelo nome nas Aulas 1, 2 e 4. Na **Aula 2** reforçou que patches do SO convidado são do cliente, que é exatamente o que o Inspector ajuda a descobrir.

## Como a prova cobra
- "Verificar automaticamente vulnerabilidades de software em instâncias EC2 e imagens de contêiner" → **Amazon Inspector**. Distratores: GuardDuty, Macie, Security Hub.
- "Processo automatizado para verificar continuamente instâncias EC2 em busca de vulnerabilidades" → **Inspector**. Atenção: no banco há uma questão desse tipo com **gabarito errado (Cognito)**, que deve ser tratada como erro do banco: o Cognito é serviço de autenticação de usuários de aplicações, e a resposta tecnicamente correta é o Inspector. Esse gabarito já foi corrigido no seu banco de questões.
- "Avaliar vulnerabilidades de aplicações e identificar implantações fora das melhores práticas" → **Inspector** (o banco traz essa questão com as opções Trusted Advisor, Inspector, Config e GuardDuty, e uma cópia marca Trusted Advisor; a resposta tecnicamente correta é o Inspector, que avalia exposição, vulnerabilidades e desvios das melhores práticas).
- ⚠️ Pegadinha: marcar GuardDuty. O Inspector acha a **fechadura quebrada**; o GuardDuty vê o **ladrão agindo**.

## Para explicar em voz alta (30 a 60 segundos)
"O Inspector é o inspetor de vulnerabilidades. Ele varre sozinho minhas instâncias EC2, imagens de contêiner e funções Lambda em busca de falhas de software conhecidas, as CVEs, e dá uma nota de risco para eu priorizar. Roda de novo quando surge uma falha nova. Ele não vê ataque acontecendo, quem faz isso é o GuardDuty."

## Teste-se
**P:** O que o Inspector verifica?
**R:** Vulnerabilidades de software em EC2, imagens de contêiner e Lambda.

**P:** O que é CVE?
**R:** Vulnerabilidade ou exposição comum, publicada e catalogada.

**P:** Inspector ou GuardDuty para encontrar um pacote desatualizado com falha conhecida?
**R:** Inspector.

**P:** Quem corrige a vulnerabilidade achada?
**R:** O cliente.

**P:** O Inspector reescaneia sozinho?
**R:** Sim, quando há novos pacotes ou novas CVEs.
