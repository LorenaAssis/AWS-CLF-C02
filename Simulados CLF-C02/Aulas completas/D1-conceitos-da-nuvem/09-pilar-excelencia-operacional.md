# Pilar Excelência operacional (Operational Excellence)

> Domínio 1 · Tarefa 1.2 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 18 questões do banco
> Busca: Excelência operacional, operações como código, mudanças pequenas reversíveis, CloudFormation, CloudWatch, Systems Manager

## Em uma frase
Excelência operacional é **executar, monitorar e melhorar continuamente** as operações para entregar valor ao negócio, com automação e aprendizado com as falhas.

## Explicando como se fosse para um amigo
Imagine uma cozinha de restaurante bem organizada: receitas escritas (operações como código), mudanças no cardápio feitas um prato por vez (pequenas e reversíveis), um quadro mostrando o que sai e o que sobra (monitoramento) e uma reunião depois de cada erro para ninguém repetir (aprender com falhas). Não é sobre cozinhar mais, é sobre **operar melhor, sempre**.

O problema que resolve: sistemas que dependem de heróis, de comandos manuais e de mudanças gigantes que quebram tudo e ninguém sabe voltar.

## Como funciona
Princípios de design (os que a prova cobra):
- **Executar operações como código:** definir infraestrutura e procedimentos em scripts versionados e automatizar. Reduz erro humano.
- **Fazer mudanças frequentes, pequenas e reversíveis:** se der problema, o estrago é pequeno e dá para voltar. É a frase favorita do professor.
- **Refinar os procedimentos operacionais com frequência:** revisar e melhorar rotinas, fazer simulações (game days).
- **Antecipar falhas:** testar de propósito o que pode quebrar (pre-mortem).
- **Aprender com todas as falhas operacionais:** registrar lições e compartilhar entre as equipes.

Serviços ligados: **AWS CloudFormation** (infraestrutura como código), **Amazon CloudWatch** (métricas, logs e alarmes), **AWS CloudTrail** (registro de chamadas de API), **AWS Config** (histórico e conformidade de configuração), **AWS Systems Manager** (operar e automatizar recursos), **AWS X-Ray** (rastrear requisições).

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "mudanças pequenas, frequentes e reversíveis" | Excelência operacional |
| "operações como código", "scripts versionados", "reduzir erro humano" | Excelência operacional |
| "melhorar continuamente processos para entregar valor" | Excelência operacional |
| "aprender com falhas operacionais" | Excelência operacional |
| "monitorar e medir a operação" | Excelência operacional (CloudWatch) |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| Excelência operacional x Confiabilidade | Operacional: **operar e melhorar** processos. Confiabilidade: **recuperar-se** de falha e manter o serviço. |
| Excelência operacional x Segurança | Operacional: executar e melhorar. Segurança: proteger. |
| Operações como código x Otimização de custos | Automatizar é do pilar operacional, mesmo que também reduza custo. |
| Excelência operacional x perspectiva Operações (CAF) | O pilar é de **arquitetura**; a perspectiva Operações do CAF é de **adoção**. Veja também: CAF. |

## Preço e custo
O pilar em si não tem custo. Os serviços de apoio cobram conforme o uso (CloudWatch por métricas, logs e alarmes; CloudFormation sem custo adicional pelo serviço, você paga pelos recursos criados). Para custo, veja Otimização de custos.

## Segurança e responsabilidade compartilhada
A AWS oferece as ferramentas de automação e monitoramento. Definir a operação, escrever o código de infraestrutura, configurar alarmes e responder aos eventos é do cliente.

## O que o professor falou
🎓 **Aula 1:** objetivo: entregar valor, operar, monitorar e melhorar continuamente. Princípios: **mudanças frequentes, pequenas e reversíveis** ("se der problema, reverte porque mudou pouco", o que ele mais gosta), antecipar falhas, aprender com as falhas e operações como código. Questões ao vivo: "melhorar continuamente processos para entregar valor comercial" = Excelência operacional; "princípio de Excelência operacional" = alterações frequentes, pequenas e reversíveis. Pegadinha dele: estabilidade, elasticidade e outras palavras não são pilares.

## Como a prova cobra
- Equipe automatiza implantações com scripts versionados para reduzir erro humano → **Excelência operacional**.
- Pilar que incentiva mudanças pequenas, frequentes e reversíveis e aprender com falhas → **Excelência operacional**.
- Princípio de design do pilar → alterações pequenas e reversíveis; distrator: "mudanças grandes e raras".
- Pegadinha: automatizar recuperação de falhas e testar a recuperação é **Confiabilidade**, não operacional.

## Para explicar em voz alta (30 a 60 segundos)
"Excelência operacional é operar bem e melhorar sempre. Os princípios são tratar operações como código, fazer mudanças pequenas e reversíveis para poder voltar se algo der errado, antecipar falhas e aprender com cada incidente. É diferente de confiabilidade: aqui o foco é o processo de operar e melhorar; na confiabilidade é o sistema continuar de pé e se recuperar. Serviços que ajudam: CloudFormation, CloudWatch e Systems Manager."

## Teste-se
**P:** Qual princípio fala de mudanças pequenas? / **R:** Fazer mudanças frequentes, pequenas e reversíveis.
**P:** Scripts versionados que reduzem erro humano são de qual pilar? / **R:** Excelência operacional (operações como código).
**P:** Que serviço permite infraestrutura como código? / **R:** AWS CloudFormation.
**P:** Testar a recuperação é deste pilar? / **R:** Não, é Confiabilidade.
**P:** Cite um princípio relacionado a falhas. / **R:** Antecipar falhas e aprender com as falhas operacionais.
