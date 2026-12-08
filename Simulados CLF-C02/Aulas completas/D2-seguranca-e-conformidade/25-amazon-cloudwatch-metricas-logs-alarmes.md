# Amazon CloudWatch sob o olhar da segurança e operação (métricas, logs, alarmes)

> Domínio 2 · Tarefa 2.2 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 34 questões do banco
> Busca: Amazon CloudWatch, métricas, logs, alarmes, dashboard, observabilidade, CloudWatch Logs

## Em uma frase
O Amazon CloudWatch é o serviço de **observabilidade** da AWS: **coleta métricas e logs**, mostra em painéis e **dispara alarmes** (e ações) quando algo passa do limite.

## Explicando como se fosse para um amigo
É o **painel do carro**: velocímetro, temperatura, nível de combustível e a luz de alerta. Ele não diz quem dirigiu (isso é o CloudTrail) nem se o carro está "como o fabricante pediu" (isso é o Config). Ele mostra **como o carro está agora**: se a temperatura passou do limite, acende a luz e, se você programou, até desliga o motor ou chama o guincho.

## Como funciona
Três verbos do professor: **coleta, monitora e atua**.

**1. Coleta**
- **Métricas:** números ao longo do tempo. Exemplos: **CPU do EC2**, rede, leitura/gravação do **EBS**, tamanho e número de objetos do **S3**, duração e erros do **Lambda**.
- **Logs:** textos das aplicações e serviços (**CloudWatch Logs**).
- **Eventos:** mudanças e agendamentos (hoje na linha do **Amazon EventBridge**).
- Métrica padrão a cada **5 minutos**; com **monitoramento detalhado**, a cada **1 minuto** (tem custo).
- **Não coleta memória (RAM) nem uso de disco do SO por padrão**: exige o **agente do CloudWatch**, que também leva dados de servidores **on-premises**.

**2. Monitora**
- **Painéis (dashboards)** personalizados, para ver tudo em um lugar.

**3. Atua: alarmes**
- Você define um **limite** (ex.: CPU acima de 80%). Quando passa, o alarme muda de estado e executa uma ação: **notificar pelo Amazon SNS** (e-mail, SMS) ou acionar o **Auto Scaling** (aumentar ou diminuir instâncias).
- Estados do alarme: **OK**, **Em alarme** e **Dados insuficientes** (métrica nova que ainda está coletando).

**Olhar de segurança e operação:**
- Alarmes sobre **picos anormais** (CPU, tráfego, falhas de login) ajudam a perceber problemas.
- **Os logs do CloudTrail** podem ser enviados ao CloudWatch Logs para criar alarmes de eventos específicos (ex.: login do root).
- É serviço **regional**.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "utilização de CPU", "métricas", "desempenho" | **CloudWatch** |
| "alarme", "notificar quando passar do limite" | **CloudWatch + SNS** |
| "dashboard", "painel" | **CloudWatch** |
| "coletar logs de aplicações" | **CloudWatch Logs** |
| "observabilidade", "monitorar recursos e aplicações" | **CloudWatch** |
| "acionar Auto Scaling por carga" | **Alarme do CloudWatch** |

## Não confunda com
| Parece, mas não é | Diferença que decide |
|---|---|
| CloudWatch x CloudTrail | CloudWatch: **desempenho** e saúde. CloudTrail: **quem fez o quê** |
| CloudWatch x Config | CloudWatch: números do momento. Config: **configuração** dos recursos |
| CloudWatch x Trusted Advisor | Trusted Advisor só **recomenda**. CloudWatch mede e alarma |
| CloudWatch x GuardDuty | CloudWatch não detecta ameaças. GuardDuty sim |
| CloudWatch x VPC Flow Logs | Flow Logs: tráfego de rede (pode ser enviado ao CloudWatch Logs) |

## Preço e custo
Há **nível gratuito** com métricas básicas e uma quantidade de alarmes, painéis e logs (os valores exatos não caem na prova). Cobra por **métricas personalizadas**, **monitoramento detalhado**, **alarmes**, **painéis** e **ingestão/armazenamento de logs**.

## Segurança e responsabilidade compartilhada
A AWS opera o serviço. O **cliente** decide o que monitorar, quais **alarmes** criar, quem recebe o alerta e **instala o agente** nas máquinas para métricas além do padrão.

## O que o professor falou
🎓 **Aula 1 e 2:** "serviço de observabilidade: **coleta, monitora e atua**." Coleta métricas, logs e eventos de recursos, aplicações e servidores, **na nuvem e no on-premises** (com agente). Métrica padrão a cada **5 minutos** (pode ir a 1 minuto, com taxa). **Não monitora RAM** por padrão. Alarmes têm estados **OK, alarme e dados insuficientes**, e acionam **SNS** ou **Auto Scaling**. Macete: **CloudWatch = desempenho**. Questão: monitorar a **utilização de CPU** das instâncias EC2 → CloudWatch.

## Como a prova cobra
- "Monitorar métricas, coletar logs e criar alarmes" → **CloudWatch**. Distratores: CloudFormation, Organizations, Route 53.
- "Monitorar a utilização de CPU das instâncias" → **CloudWatch**.
- "Quem excluiu o recurso?" → **CloudTrail**, com **CloudWatch Logs Insights** como distrator.
- ⚠️ Pegadinha: "memória RAM" como métrica nativa do EC2. Não é: exige o agente.

## Para explicar em voz alta (30 a 60 segundos)
"O CloudWatch é o painel de controle da minha infraestrutura. Ele coleta métricas, como a CPU do EC2, e logs, mostra tudo em dashboards e atua por alarmes: se a CPU passa de 80%, ele avisa por SNS ou aciona o Auto Scaling. Ele cuida do desempenho. Quem fez a mudança é o CloudTrail; como está a configuração é o Config."

## Teste-se
**P:** Quais os três verbos do CloudWatch?
**R:** Coleta, monitora e atua.

**P:** Qual o intervalo padrão das métricas?
**R:** 5 minutos (1 minuto no monitoramento detalhado).

**P:** O CloudWatch mede RAM por padrão?
**R:** Não, precisa do agente.

**P:** Quais os estados de um alarme?
**R:** OK, Em alarme, Dados insuficientes.

**P:** Que serviço o alarme usa para notificar?
**R:** Amazon SNS.
