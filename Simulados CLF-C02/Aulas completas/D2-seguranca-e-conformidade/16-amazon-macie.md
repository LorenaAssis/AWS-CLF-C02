# Amazon Macie

> Domínio 2 · Tarefa 2.4 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 23 questões do banco
> Busca: Amazon Macie, dados sensíveis, PII, informações pessoais, classificação de dados, S3

## Em uma frase
O Amazon Macie usa aprendizado de máquina para **descobrir, classificar e proteger dados sensíveis** (como informações pessoais) guardados no **Amazon S3**.

## Explicando como se fosse para um amigo
Imagine um arquivo morto enorme com milhares de caixas misturadas. Alguém precisa descobrir em quais há **CPF, cartão de crédito, prontuário médico**. O Macie é o **arquivista inteligente** que abre as caixas, lê, etiqueta o que é sensível e avisa: "essa caixa tem dados pessoais e está **aberta ao público**". Você descobre o risco antes do vazamento.

## Como funciona
- Atua sobre o **Amazon S3**: faz **inventário dos buckets** e identifica os que são públicos, compartilhados ou sem criptografia.
- **Descoberta de dados sensíveis:** usa aprendizado de máquina e correspondência de padrões para achar **PII** (dados pessoais identificáveis), dados financeiros, credenciais.
- **Classifica** e gera **achados (findings)**, entregues ao **Security Hub** e ao **Amazon EventBridge** para alertas e automação.
- Ajuda em **privacidade e conformidade** (LGPD, GDPR, HIPAA).
- Serviço **regional** e com suporte a várias contas via Organizations.
- **Não corrige sozinho**: avisa e classifica. A ação é do cliente.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "dados sensíveis", "informações pessoais (PII)" no S3 | **Amazon Macie** |
| "descobrir e proteger dados confidenciais em buckets" | **Macie** |
| "classificar dados automaticamente com machine learning" | **Macie** |
| "bucket público com dados pessoais" | **Macie** |
| "números de cartão, CPF armazenados em S3" | **Macie** |

## Não confunda com
| Parece, mas não é | Diferença que decide |
|---|---|
| Macie x GuardDuty | Macie: **o conteúdo** dos dados. GuardDuty: **comportamento** suspeito na conta |
| Macie x Inspector | Inspector: vulnerabilidade de software. Macie: dado sensível no S3 |
| Macie x KMS | KMS gerencia as chaves de criptografia. Macie acha o dado sensível |
| Macie x Access Analyzer | Access Analyzer: quem de fora tem acesso. Macie: o que há **dentro** dos arquivos |
| Macie x Config | Config: configuração do bucket. Macie: conteúdo |
| Macie x Audit Manager | Audit Manager coleta evidências de conformidade |

## Preço e custo
Cobra pelo **inventário de buckets monitorados** e pelo **volume de dados processados** na descoberta de dados sensíveis (e, na descoberta automatizada, pelo número de objetos monitorados). Tem teste gratuito de 30 dias.

## Segurança e responsabilidade compartilhada
A AWS opera o serviço. O **cliente** decide ativar, quais buckets inspecionar e **age** nos achados (restringir acesso, criptografar, remover). Classificar e proteger os dados é do cliente.

## O que o professor falou
O professor não tratou o Macie nas Aulas 1, 2 e 4. Na **Aula 2** reforçou apenas que os **dados** são sempre do cliente.

## Como a prova cobra
- "Descobrir e proteger dados sensíveis, como informações pessoais, em buckets do S3" → **Macie**. Distratores: Inspector, GuardDuty, Shield.
- "Descobrir e proteger dados confidenciais em buckets do S3" → **Macie**. Distratores: Detective, GuardDuty, **IAM Access Analyzer**.
- Aparece como distrator em questões de Config, Shield e Firewall Manager.
- ⚠️ Pegadinha: Macie só trata de **dados no S3**. Se o enunciado fala de ameaça em instância, não é Macie.

## Para explicar em voz alta (30 a 60 segundos)
"O Macie olha o conteúdo dos meus buckets do S3 e usa aprendizado de máquina para achar dado sensível, como CPF, cartão e dados pessoais. Ele classifica e me avisa se está público. É o serviço de 'descobrir onde estão meus dados confidenciais'. Quem detecta comportamento suspeito é o GuardDuty, quem acha falha em software é o Inspector."

## Teste-se
**P:** Em qual serviço de armazenamento o Macie atua?
**R:** Amazon S3.

**P:** O que ele descobre?
**R:** Dados sensíveis, como informações pessoais (PII).

**P:** Macie ou GuardDuty para achar CPF em arquivos?
**R:** Macie.

**P:** Ele corrige o bucket público sozinho?
**R:** Não, avisa e classifica.

**P:** Que tecnologia ele usa?
**R:** Aprendizado de máquina.
