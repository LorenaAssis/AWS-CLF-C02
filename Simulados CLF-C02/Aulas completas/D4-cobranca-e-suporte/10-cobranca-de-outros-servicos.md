# Cobrança de outros serviços que a prova cita: Lambda, RDS, DynamoDB, CloudFront e NAT Gateway

> Domínio 4 · Tarefa 4.1 · Prioridade: ⭐⭐ (cai bastante) · Aparece em cerca de 10 questões do banco (NAT Gateway) e poucas diretas de cobrança dos demais
> Busca: AWS Lambda, Amazon RDS, Amazon DynamoDB, Amazon CloudFront, NAT Gateway, cobrança por requisição, Multi-AZ

## Em uma frase
Cada serviço tem uma unidade de cobrança própria (execução, hora de instância, requisição, GB transferido ou GB processado); saber o modelo importa mais do que saber valores.

## Explicando como se fosse para um amigo
Como uma cidade com tarifas diferentes: **táxi cobra por corrida** (Lambda), **aluguel cobra por mês** (RDS), **pedágio cobra por passagem** (DynamoDB, requisições), **entrega cobra por quilo transportado** (CloudFront) e **guichê de saída cobra por hora aberto mais por pacote** (NAT Gateway). Em todos, você paga pelo que consome, mas a unidade muda.

## Como funciona
| Serviço | Como cobra |
|---|---|
| **AWS Lambda** | Por **número de requisições** + **duração** da execução (tempo x memória, em GB-segundo). Tem **sempre gratuito** mensal (1 milhão de requisições, segundo o professor). Sem custo se ninguém executa. |
| **Amazon RDS** | Por **hora de instância** (tipo e motor), **armazenamento** provisionado (GB/mês), **backups** acima do tamanho do banco, **transferência de saída**. **Multi-AZ** custa mais (réplica standby). Permite **Reserved Instances**. Licença incluída ou BYOL em motores comerciais. |
| **Amazon DynamoDB** | Modo **sob demanda** (paga por leitura e escrita realizadas) ou **provisionado** (paga pela capacidade reservada de leitura/escrita), mais **armazenamento** por GB. Cobra também recursos extras (backups, réplicas globais). |
| **Amazon CloudFront** | Por **dados transferidos para os usuários** (saída) e por **requisições HTTP/HTTPS**. **Origem para o CloudFront** (ex.: do S3) é gratuita. Há franquia mensal gratuita (o plano Free do CloudFront na página de preços atual inclui 1 milhão de requisições e 100 GB de transferência por mês). |
| **NAT Gateway** | Por **hora de existência** + por **GB processado**, mais a transferência de saída. Gera custo mesmo sem muito uso. |

Outros pontos:
- Serviços gerenciados cobram pela conveniência, mas poupam o trabalho operacional.
- Serviços sem custo próprio (você paga só os recursos): **VPC**, **IAM**, **Auto Scaling**, **CloudFormation**, **Organizations**.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "paga por execução e tempo de execução", "sem servidor" | Lambda |
| "sub-rede privada baixa atualizações da internet" | NAT Gateway (cobra por hora e por GB) |
| "paga por leitura e escrita", "sob demanda ou provisionado" | DynamoDB |
| "custo por hora da instância de banco", "Multi-AZ" | RDS |
| "entrega de conteúdo, custo por dados transferidos" | CloudFront |

## Não confunda com
| Termo | Diferença que decide |
|---|---|
| Lambda x EC2 | Lambda cobra por execução; EC2 cobra enquanto liga |
| RDS x DynamoDB | RDS por instância/hora; DynamoDB por capacidade ou requisição |
| NAT Gateway x Internet Gateway | O Internet Gateway não tem custo próprio; o NAT Gateway cobra por hora e por GB |
| CloudFront x S3 direto | CloudFront pode reduzir a saída do S3, mas cobra a própria saída |

## Preço e custo
- **Lambda:** ideal para uso esporádico; para carga constante pesada, pode compensar outro modelo. Compute Savings Plans cobre Lambda.
- **RDS:** reduza com Reserved Instances (carga estável) e dimensione a instância certa. Multi-AZ dobra a estrutura, mas dá alta disponibilidade.
- **DynamoDB:** sob demanda para carga imprevisível, provisionado com auto scaling para previsível.
- **CloudFront:** costuma baixar custo de saída e latência para conteúdo estático.
- **NAT Gateway:** em arquitetura com muito tráfego de saída, é item de custo notável; avalie VPC Endpoints para S3/DynamoDB.
- Não decore valores; decore a unidade (veja também: Cobrança de armazenamento e transferência de dados).

## O que o professor falou
🎓 **Aula 4:** citou o **Lambda** como exemplo de sempre gratuito (1 milhão de requisições por mês). Sobre a cobrança dos demais, ele não falou; nas Aulas 1 e 2 apareceram só como serviços (**CloudFront** como CDN; **NAT Gateway** entre os serviços IaaS).

## Como a prova cobra
- **Instância em sub-rede privada precisa baixar atualizações sem aceitar conexões de fora** → NAT Gateway (o tema aparece em 10 questões; a cobrança é um detalhe a mais).
- **Sempre gratuito de requisições mensais** → exemplo clássico: Lambda.
- **Cobrança de saída do S3 pela internet** → pode ser reduzida com CloudFront (cenário).
- ⚠️ Pegadinha: dizer que o Lambda cobra por servidor ligado (cobra por execução) ou que o RDS não tem custo de instância.

## Para explicar em voz alta (30 a 60 segundos)
"Cada serviço tem sua unidade. O Lambda cobra por requisição e tempo de execução, e se ninguém usa, eu não pago. O RDS cobra por hora de instância mais armazenamento, e pode ser reservado. O DynamoDB cobra por leitura e escrita, ou por capacidade provisionada. O CloudFront cobra pelos dados entregues, e o NAT Gateway cobra por hora e por GB processado."

## Teste-se
**P:** Como o Lambda cobra?
**R:** Por requisições e duração da execução.

**P:** Quais as duas formas de capacidade do DynamoDB?
**R:** Sob demanda e provisionada.

**P:** O NAT Gateway cobra por quê?
**R:** Por hora e por GB processado.

**P:** RDS pode usar Reserved Instances?
**R:** Sim, para carga estável.
