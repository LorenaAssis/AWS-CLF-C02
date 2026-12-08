# AWS CloudTrail

> Domínio 2 · Tarefa 2.2 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 35 questões do banco
> Busca: AWS CloudTrail, chamadas de API, quem fez, auditoria, trilha, registro de atividades

## Em uma frase
O AWS CloudTrail **registra as chamadas de API e as ações** feitas na sua conta (quem, o quê, quando, de onde), servindo para **auditoria, governança e conformidade**.

## Explicando como se fosse para um amigo
É a **câmera de segurança com livro de visitas** do prédio. Toda vez que alguém abre uma porta, muda uma configuração ou apaga alguma coisa, fica anotado: o nome, o horário, de que computador, por qual caminho. Se amanhã descobrirem que o bucket com os contracheques sumiu, você abre o livro e vê **quem foi**. O professor resume: "não existe anônimo na nuvem". Outra imagem dele: a **trilha na lama** que quem sobe o barranco deixa.

## Como funciona
- Na AWS, **tudo é chamada de API**: criar um EC2, apagar um bucket, entrar no console. O CloudTrail grava esses eventos.
- Cada evento mostra: **quem** (usuário, função ou serviço), **o que** (ação), **quando** (data e hora), **de onde** (endereço IP, navegador ou ferramenta), em qual recurso.
- **Histórico de eventos:** ativo por padrão em cada conta, com os eventos de **gerenciamento dos últimos 90 dias**, para consulta rápida.
- **Trilha (trail):** configuração que envia os eventos para um **bucket do Amazon S3** (guarda por tempo indeterminado) e opcionalmente para o **CloudWatch Logs**. Pode cobrir **todas as regiões** e **todas as contas** de uma organização.
- Tipos de evento: **de gerenciamento** (criar, alterar, excluir recursos), **de dados** (ex.: leitura e escrita de objetos S3, pagas à parte) e **Insights** (atividade incomum).
- Validação de integridade dos arquivos de log, para provar que não foram alterados.
- **Registra a ação, não mede desempenho e não avalia configuração.**
- Também alimenta o **GuardDuty** e o **Detective**.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "quem excluiu", "quem fez", "quando", "de qual IP" | **CloudTrail** |
| "chamadas de API", "auditar chamadas de API" | **CloudTrail** |
| "rastrear a atividade nas contas" | **CloudTrail** |
| "governança, conformidade, auditoria operacional e de risco" | **CloudTrail** |
| "histórico de ações dos usuários" | **CloudTrail** |
| "rastreabilidade" (pilar Segurança) | **CloudTrail** |

## Não confunda com
| Parece, mas não é | Diferença que decide |
|---|---|
| CloudTrail x CloudWatch | CloudTrail: **quem fez o quê** (auditoria). CloudWatch: **como está o desempenho** (métricas, alarmes) |
| CloudTrail x Config | CloudTrail: a **ação**. Config: o **estado/configuração** do recurso ao longo do tempo |
| CloudTrail x GuardDuty | CloudTrail apenas **registra**. GuardDuty **analisa** e alerta sobre ameaças |
| CloudTrail x VPC Flow Logs | CloudTrail: chamadas de API. Flow Logs: tráfego de rede das interfaces |
| CloudTrail x Artifact | Artifact: documentos de conformidade da AWS |

## Preço e custo
O **histórico de eventos de gerenciamento** é gratuito. Uma **trilha** com a primeira cópia de eventos de gerenciamento em cada região é **gratuita** (a primeira cópia dos eventos de gerenciamento entregue ao S3; cópias adicionais são cobradas). **Eventos de dados** e **Insights** são cobrados por volume. Há também o custo de armazenamento dos logs no S3.

## Segurança e responsabilidade compartilhada
A AWS opera o serviço. O **cliente** decide **criar trilhas**, protege o bucket com os logs (acesso restrito, criptografia, versionamento) e **analisa** os eventos. Ligar a auditoria é responsabilidade do cliente.

## O que o professor falou
🎓 **Aula 1 e 2:** "o X9, que vai dedurar". Registra as **chamadas de API** dentro da conta, desde o **login no console** (horário, origem, navegador). Exemplos dele: alguém apagou o bucket com os contracheques, ou uma EC2 importante em São Paulo foi excluída → "vá ao CloudTrail". Serve para **governança, conformidade, auditoria operacional e de risco**. **Macete:** CloudWatch = desempenho; **CloudTrail = quem fez o quê**; Config = como está a configuração. Questão: vários recursos excluídos ontem, qual serviço ajuda a descobrir **qual usuário** → **CloudTrail**. Pegadinha: cuidado para não confundir com CloudWatch.

## Como a prova cobra
- "Quem excluiu um security group, quando e de qual IP?" → **CloudTrail**. Distratores: CloudWatch Logs Insights, Config, Inspector.
- "Rastrear a atividade nas contas e saber quando uma chamada de API é feita" → **CloudTrail**.
- "Serviços de governança e conformidade que registram atividades e avaliam configurações (duas)" → **CloudTrail e Config**.
- ⚠️ Pegadinha: CloudWatch como resposta para "quem". Métrica não diz quem.

## Para explicar em voz alta (30 a 60 segundos)
"O CloudTrail é o livro de registro da minha conta. Toda ação na AWS é uma chamada de API, e ele anota quem fez, quando, de onde e em que recurso. Se alguém apagou um servidor ou um bucket, é lá que eu descubro. Eu crio uma trilha para guardar tudo em um bucket S3. Ele não mede desempenho, isso é o CloudWatch, e não avalia configuração, isso é o Config."

## Teste-se
**P:** Para descobrir quem apagou um recurso, qual serviço?
**R:** CloudTrail.

**P:** O que o CloudTrail registra?
**R:** Chamadas de API e ações na conta.

**P:** Onde se guardam os logs de uma trilha?
**R:** Em um bucket do Amazon S3.

**P:** CloudTrail mede a CPU das instâncias?
**R:** Não, isso é o CloudWatch.

**P:** Qual o apelido que o professor deu?
**R:** "O X9": ele dedura quem fez o quê.
