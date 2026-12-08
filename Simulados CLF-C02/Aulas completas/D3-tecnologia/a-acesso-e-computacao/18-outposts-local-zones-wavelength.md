# AWS Outposts, Local Zones e Wavelength: computação perto do usuário ou no local

> Domínio 3 · Tarefa 3.3 (e 3.2, infraestrutura global) · Prioridade: ⭐⭐ (cai bastante) · Aparece em ~19 questões do banco que citam Outposts, ~6 Wavelength
> Busca: AWS Outposts, Local Zones, Zonas Locais, AWS Wavelength, híbrido, baixa latência, 5G, data center local

## Em uma frase
São três formas de levar a computação da AWS **para mais perto de quem usa**: o **Outposts** vai para o **seu data center**, as **Local Zones** para **grandes cidades** e o **Wavelength** para dentro das **redes 5G** das operadoras.

## Explicando como se fosse para um amigo
A AWS é uma **grande fábrica** em uma Região. Quando o cliente está longe ou precisa de resposta em milissegundos, você abre **filiais**:
- **Outposts**: a AWS **instala uma mini filial dentro da sua empresa**, com os mesmos equipamentos e ferramentas. É como ter uma **agência do banco dentro do seu prédio**.
- **Local Zones**: filial em um **bairro estratégico** de uma metrópole, perto de muita gente (cinema, estúdio, jogos).
- **Wavelength**: filial **dentro da torre da operadora de celular**, para aplicativos móveis 5G com latência mínima.

O problema que resolve: algumas cargas **não podem ou não devem ficar longe**: exigem latência baixíssima, processamento local ou os dados precisam ficar no país ou no prédio.

## Como funciona
| Serviço | Onde fica | O que é | Para quê |
|---|---|---|---|
| **AWS Outposts** | **no seu data center** ou ambiente de colocation | infraestrutura AWS (racks ou servidores) **instalada e mantida pela AWS**, com **os mesmos serviços, APIs e ferramentas** | **híbrido**; baixa latência local; **residência de dados**; processar perto de máquinas e sistemas locais |
| **AWS Local Zones** | em **grandes áreas metropolitanas**, longe da Região | extensão da Região com **computação, armazenamento e banco** perto de usuários | **latência de milissegundos** para aplicações sensíveis (mídia, jogos, edição, financeiro) |
| **AWS Wavelength** | **dentro de redes 5G** de operadoras | zonas de computação **embutidas na rede 5G** | aplicativos de **ultra baixa latência para dispositivos móveis** (jogos, realidade aumentada, vídeo ao vivo) |

- **Outposts** cria o modelo de implantação **híbrido** (parte na AWS, parte no prédio). A AWS **entrega, instala, opera e atualiza**; o cliente fornece **espaço, energia e rede**.
- Local Zones e Wavelength são **extensões** da infraestrutura global ligadas a uma Região "mãe".
- Todos usam as **mesmas APIs e ferramentas** da AWS.
- Veja também: Regiões, AZs e pontos de presença (tarefa 3.2) em outro tópico.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "executar serviços e APIs da AWS **no próprio data center**", "arquitetura híbrida", "colocation" | AWS Outposts |
| "infraestrutura AWS no local por baixa latência ou residência de dados" | AWS Outposts |
| "deployment híbrido" | AWS Outposts |
| "aplicação perto de grandes centros urbanos, latência de milissegundos" | AWS Local Zones |
| "5G", "redes de operadora", "dispositivos móveis", "latência ultrabaixa" | AWS Wavelength |
| "usuários na Ásia, aplicação na América do Sul" | outra **Região** mais próxima |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| Outposts x Snow Family | Outposts: AWS **permanente** no seu local (híbrido). Snow: **transportar dados** ou computação em campo |
| Outposts x Direct Connect | Direct Connect é um **link de rede**. Outposts é **hardware AWS** no seu prédio |
| Outposts x Local Zones | Outposts: **no seu** prédio. Local Zones: **em uma cidade**, infraestrutura da AWS |
| Local Zones x Wavelength | Local Zones: perto de **cidades**. Wavelength: **dentro de redes 5G** |
| Local Zones x CloudFront / pontos de presença | CloudFront (borda) entrega **conteúdo em cache**. Local Zones **executam aplicações** (EC2, EBS) |
| Local Zones x Região/AZ | Local Zone **não é Região nem AZ completa**; para alta disponibilidade e desastre use **várias Regiões** |
| Outposts x Região | Região: onde a AWS opera. Outposts: **extensão** da Região no cliente |

## Preço e custo
- **Outposts**: contratação por **capacidade/configuração escolhida**, em prazo, com a AWS cuidando do hardware. Os racks têm prazo de 3 anos, com pagamento All, Partial ou No Upfront, e o preço inclui entrega, instalação e manutenção.
- **Local Zones e Wavelength**: pagam-se os **recursos** usados (EC2, EBS etc.) com preços próprios da zona.
- Sem valores a decorar.

## Segurança e responsabilidade compartilhada
No **Outposts**, a AWS cuida do hardware e do serviço, mas a **segurança física do local** (acesso ao prédio e à sala) é do **cliente**, porque o equipamento está em suas instalações. SO, aplicações, rede e dados continuam sendo do cliente, como em qualquer serviço de computação.

## O que o professor falou
Não foi citado nas aulas 1, 2 e 4.

## Como a prova cobra
- Serviço de **arquitetura híbrida** que estende infraestrutura, serviços, APIs e ferramentas da AWS para data centers e colocation → **AWS Outposts** (distratores: Snowmobile, Local Zones, Fargate).
- Executar **serviços e APIs da AWS no próprio data center** por baixa latência local → **Outposts** (distratores: Snowball, Direct Connect, Lightsail).
- **Modelo de implantação** que usa Outposts → **híbrido** (não on-premises, serverless nem cloud-native).
- Processamento semanal de 5 horas → **EC2**; Wavelength é distrator.
- Alta disponibilidade em desastre natural → **várias Regiões**, não Local Zones nem pontos de presença.
- Pegadinha: ⚠️ Wavelength e Fargate aparecem como "serviços que usam pontos de presença globais" (errados): as respostas são CloudFront e Global Accelerator.

## Para explicar em voz alta (30 a 60 segundos)
"Quando eu preciso da AWS mais perto, tenho três opções. O Outposts coloca infraestrutura da AWS dentro do meu data center, com as mesmas APIs; é o modelo híbrido. As Local Zones colocam recursos da AWS em grandes cidades, para ter latência de milissegundos. E o Wavelength coloca computação dentro da rede 5G das operadoras, para apps móveis de latência mínima. Se a pergunta é resiliência a desastre, não é nenhum desses: é usar várias Regiões."

## Teste-se
**P:** Qual serviço instala hardware da AWS no data center do cliente?
**R:** AWS Outposts.

**P:** Que modelo de implantação o Outposts representa?
**R:** Híbrido.

**P:** Qual serviço leva computação para dentro de redes 5G?
**R:** AWS Wavelength.

**P:** Em que as Local Zones ajudam?
**R:** Em latência de milissegundos para usuários em grandes áreas metropolitanas.

**P:** Para tolerar um desastre natural, uso Local Zones?
**R:** Não, uso várias Regiões.
