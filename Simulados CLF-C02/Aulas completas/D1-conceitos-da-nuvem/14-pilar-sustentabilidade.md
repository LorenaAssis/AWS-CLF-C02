# Pilar Sustentabilidade (Sustainability)

> Domínio 1 · Tarefa 1.2 · Prioridade: ⭐⭐ (cai bastante) · Aparece em 14 questões do banco
> Busca: Sustentabilidade, pegada de carbono, impacto ambiental, maximizar a utilização, serviços gerenciados, Customer Carbon Footprint Tool

## Em uma frase
Sustentabilidade é **reduzir o impacto ambiental** da execução da carga de trabalho na nuvem, principalmente o consumo de energia e de recursos.

## Explicando como se fosse para um amigo
Pense em carona solidária. Cinco pessoas indo ao mesmo lugar em um carro cheio gastam muito menos combustível do que cinco carros quase vazios. Na nuvem, "carro cheio" é **usar bem os recursos**: servidores bem aproveitados, nada ligado à toa, ambiente de teste desligado à noite. Como a AWS divide os servidores entre milhares de clientes, ela costuma usar a infraestrutura de forma mais eficiente do que um data center só seu.

O problema que resolve: máquinas ociosas gastando energia sem gerar valor e decisões de arquitetura que ignoram o impacto ambiental.

## Como funciona
Princípios de design:
- **Entender o seu impacto:** medir o impacto da carga de trabalho e estabelecer uma linha de base.
- **Estabelecer metas de sustentabilidade:** metas de redução por unidade de trabalho entregue.
- **Maximizar a utilização:** usar bem cada recurso, para reduzir desperdício de energia (a resposta certa no banco).
- **Antecipar e adotar ofertas mais eficientes:** novos tipos de instância, hardware e software que fazem mais com menos energia.
- **Usar serviços gerenciados:** a AWS compartilha a infraestrutura entre muitos clientes, reduzindo o impacto.
- **Reduzir o impacto a jusante:** diminuir a energia e os recursos que seus clientes precisam para usar o serviço.

Na prática: dimensionar corretamente, desligar ambientes fora do horário, usar Auto Scaling, escolher processadores eficientes (**AWS Graviton**, processadores da própria AWS, mais eficientes em energia), usar ciclo de vida no S3 e consultar a **Customer Carbon Footprint Tool** (ferramenta de pegada de carbono da AWS; hoje faz parte do console AWS Sustainability, que amplia a ferramenta original).

É o **pilar mais novo**: foi adicionado depois dos outros cinco.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "impacto ambiental", "pegada de carbono" | Sustentabilidade |
| "reduzir o consumo de energia" | Sustentabilidade |
| "metas de sustentabilidade" | Sustentabilidade |
| "maximizar a utilização dos recursos" | Sustentabilidade |
| "usar serviços gerenciados para compartilhar infraestrutura" | Sustentabilidade |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| Sustentabilidade x Otimização de custos | Sustentabilidade: **meio ambiente**. Custos: **dinheiro**. Ambos reduzem desperdício, mas o foco decide. |
| Sustentabilidade x Eficiência de performance | Performance: recurso certo para desempenho. Sustentabilidade: energia e impacto. |
| Sustentabilidade x TCO (energia) | Energia no TCO é custo de operar on-premises; aqui é impacto ambiental. |

## Preço e custo
O pilar não tem custo. Reduzir o desperdício costuma reduzir também a conta, mas o objetivo aqui é ambiental. A Customer Carbon Footprint Tool é gratuita no console (conferir: a página oficial não traz preço; não achei cobrança).

## Segurança e responsabilidade compartilhada
Há uma divisão própria: a AWS é responsável pela **sustentabilidade da nuvem** (energia renovável, eficiência de data centers e hardware); o cliente é responsável pela **sustentabilidade na nuvem**, ou seja, pela forma como projeta e usa os recursos.

## O que o professor falou
🎓 **Aula 1:** objetivo: reduzir o impacto ambiental da carga de trabalho. Ele disse que é o pilar mais recente (de uns dois anos antes da aula). Princípios: usar **serviços gerenciados**, **estabelecer metas** de sustentabilidade e entender o impacto da arquitetura. A lista oficial atual inclui também maximizar a utilização e adotar hardware mais eficiente.

## Como a prova cobra
- Princípio de design do pilar → **maximizar a utilização dos recursos para reduzir o desperdício de energia**.
- Usar instâncias mais eficientes e desligar ambientes de teste fora do horário para reduzir energia → **Sustentabilidade**.
- Reduzir a pegada de carbono medindo consumo e definindo metas → **Sustentabilidade**.
- Pegadinha: otimização de custos também desliga o que não é usado; só que o enunciado fala em dinheiro. Se falar "energia" ou "ambiental", é Sustentabilidade.

## Para explicar em voz alta (30 a 60 segundos)
"Sustentabilidade é o pilar do impacto ambiental. A ideia é usar os recursos da forma mais eficiente possível para gastar menos energia: manter os servidores bem aproveitados, desligar o que não uso, adotar tecnologias mais eficientes e usar serviços gerenciados, onde a infraestrutura é compartilhada. É o pilar mais novo e a diferença para custos é o foco: custos é dinheiro, sustentabilidade é meio ambiente."

## Teste-se
**P:** Qual é o foco do pilar Sustentabilidade? / **R:** Reduzir o impacto ambiental da carga de trabalho.
**P:** Que princípio fala de reduzir desperdício de energia? / **R:** Maximizar a utilização dos recursos.
**P:** Por que serviços gerenciados ajudam? / **R:** A infraestrutura é compartilhada entre muitos clientes, então é mais bem aproveitada.
**P:** Como distinguir Sustentabilidade de Otimização de custos? / **R:** Pelo foco: energia e meio ambiente versus dinheiro.
**P:** É o pilar mais antigo ou o mais novo? / **R:** O mais novo.
