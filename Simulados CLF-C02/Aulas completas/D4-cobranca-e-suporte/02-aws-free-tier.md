# AWS Free Tier (nível gratuito): teste gratuito, créditos iniciais e sempre gratuito

> Domínio 4 · Tarefa 4.1 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 5 questões do banco
> Busca: nível gratuito, Free Tier, sempre gratuito, teste gratuito, créditos, 12 meses gratuitos

## Em uma frase
O AWS Free Tier é o conjunto de ofertas gratuitas para experimentar a AWS, dividido em três tipos: teste gratuito, créditos iniciais (antes, 12 meses grátis) e sempre gratuito.

## Explicando como se fosse para um amigo
É como o supermercado: tem a **degustação** (você prova por um tempo limitado), o **vale-compras de boas-vindas** (ganha um valor para gastar nos primeiros meses) e a **água grátis no balcão** (sempre tem, mas só um copo por cliente por mês). Ninguém te cobra enquanto fica dentro do limite. Passou do limite, entra o preço normal.

O problema que resolve: aprender e testar na AWS sem medo de uma fatura surpresa.

## Como funciona
| Tipo | Como funciona | Exemplo |
|---|---|---|
| **Teste gratuito** (free trial) | Curto prazo, em geral 30 ou 60 dias. O relógio começa **na ativação daquele serviço**, não na criação da conta | Experimentar um serviço específico por 30 dias |
| **Créditos iniciais** (modelo novo) | Só para **clientes novos**: **US$ 100** ao criar a conta e **mais até US$ 100** ao cumprir atividades (total até **US$ 200**). No **plano gratuito** (Free account plan) a conta vale por até **6 meses** ou até acabarem os créditos, o que vier primeiro, sem cobrança até você migrar para o **plano pago** | Substituiu o antigo pacote "12 meses gratuitos" |
| **Sempre gratuito** (always free) | **Não expira**, vale para novos e antigos clientes, **dentro de um limite mensal** | 1 milhão de requisições por mês no AWS Lambda |

- O modelo antigo, **12 meses gratuitos** a partir da criação da conta, ainda aparece em questões e materiais. Se o enunciado falar "12 meses", pense nesse tipo. A página oficial atual do Free Tier não menciona mais os 12 meses: descreve só os créditos, os testes de curto prazo e o sempre gratuito (mais de 30 serviços).
- Ultrapassou o limite ou acabou o prazo: **cobrança normal pay-as-you-go**, sem bloqueio automático (é o que a prova espera). No plano gratuito novo, o excedente é coberto pelos créditos e não há cobrança; ao fim dos 6 meses ou dos créditos o plano gratuito termina, a menos que você migre para o plano pago.
- Dá para acompanhar o uso e alertas do nível gratuito no console de cobrança (veja também: AWS Cost Explorer e AWS Budgets, para alertar antes de estourar).
- O nível gratuito é **por conta**; no Organizations, o benefício vale para a organização e não para cada conta (conferir: a doc do Free Tier não fala de Organizations, não achei a regra).

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "limite mensal que não expira" | Sempre gratuito |
| "30 ou 60 dias a partir da ativação" | Teste gratuito |
| "cliente novo", "créditos", "até US$ 200" | Créditos iniciais |
| "12 meses a partir da criação da conta" | Modelo antigo de 12 meses gratuitos |
| "o que acontece quando passa do limite" | Cobrança normal pelo excedente |

## Não confunda com
| Termo | Diferença que decide |
|---|---|
| Sempre gratuito x teste gratuito | Sempre gratuito não expira e tem limite mensal; teste tem prazo contado da ativação |
| Free Tier x Savings Plans/RI | Free Tier é para aprender de graça; os outros são desconto por compromisso |
| Free Tier x Pricing Calculator | A calculadora estima custo; o Free Tier é o que você não paga |

## Preço e custo
- O recurso é gratuito **enquanto dentro do limite** (horas, GB, requisições por mês).
- **Excedente é cobrado** a preço padrão. Por isso vale configurar um orçamento com alerta (AWS Budgets) antes de testar.
- Um erro clássico: deixar instância ou banco ligados achando que "é grátis" depois de acabar o prazo.

## O que o professor falou
🎓 **Aula 4:** abriu o domínio 4 com este tema. Os três tipos: **teste gratuito**, **créditos iniciais** (clientes novos, até US$ 200, substituiu o pacote de 12 meses; o professor disse "6 a 12 meses", mas hoje o plano gratuito é de até 6 meses) e **sempre gratuito** (limite mensal, vale para novos e antigos). **Dica de ouro dele:** "limite mensal que não expira = sempre gratuito; prazo contando da ativação do serviço = teste gratuito."

## Como a prova cobra
- **O que acontece se o período do nível gratuito expira ou o uso passa do limite?** → cobram-se as taxas padrão pagas por uso, pelo que exceder (Simulado 04). Distratores: "a conta é suspensa", "a AWS dá mais 30 dias".
- **Batch que tolera interrupção, menor custo** traz "Nível gratuito" como distrator (Simulado 1): o nível gratuito é limitado, não é modelo de compra para produção.
- ⚠️ Pegadinha: marcar Free Tier como resposta para "menor custo em produção".

## Para explicar em voz alta (30 a 60 segundos)
"O Free Tier tem três sabores. O teste gratuito dura dias e começa quando eu ativo o serviço. Os créditos iniciais são um valor de boas-vindas para cliente novo. E o sempre gratuito não vence, mas tem limite por mês, como um milhão de requisições no Lambda. Passou do limite, eu pago o preço normal, então vale colocar um alerta no Budgets."

## Teste-se
**P:** Qual tipo de Free Tier não expira?
**R:** O sempre gratuito, dentro do limite mensal.

**P:** Quando começa a contar um teste gratuito?
**R:** Na ativação daquele serviço.

**P:** Quem recebe os créditos iniciais?
**R:** Só clientes novos, até US$ 200 (US$ 100 + até US$ 100 por atividades); o plano gratuito dura até 6 meses.

**P:** O que acontece quando o uso passa do limite gratuito?
**R:** Cobrança normal pelo excedente, sem bloqueio.
