# Infraestrutura global da AWS: Região, Zona de Disponibilidade, Edge Location, Local Zones, Wavelength e Outposts

> Domínio 1 · Tarefa 1.1 (visão conceitual; serviços detalhados na Tarefa 3.2, Domínio 3) · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 77 questões do banco (Região em 56, AZ em 14, Outposts em 19)
> Busca: Região, Zona de Disponibilidade, AZ, Edge Location, ponto de presença, Local Zones, Wavelength, Outposts, CloudFront

## Em uma frase
A infraestrutura global é organizada em **Regiões** (áreas geográficas) formadas por **Zonas de Disponibilidade** (data centers isolados), com **pontos de presença** (edge locations) para entregar conteúdo perto do usuário e opções como **Local Zones, Wavelength e Outposts** para levar a AWS para mais perto ou para dentro do cliente.

## Explicando como se fosse para um amigo
Pense numa rede de farmácias. A **Região** é a cidade onde a rede atua (ex.: São Paulo). Cada **Zona de Disponibilidade** é uma loja dessa cidade, em bairros diferentes: se uma loja fica sem energia, as outras seguem abertas. O **ponto de presença** é a prateleirinha de produtos mais pedidos dentro de uma lojinha de conveniência perto da sua casa: não vende tudo, mas entrega rápido o que é popular. **Outposts** é a rede instalando uma mini-farmácia dentro da sua empresa.

## Como funciona
- **Região:** área geográfica com **várias AZs** (no mínimo três, segundo a AWS) e totalmente independente das outras Regiões. Dados **não saem** da Região sem você mandar: importante para conformidade e soberania de dados. Exemplo: São Paulo (sa-east-1), com 3 AZs.
- **Zona de Disponibilidade (AZ):** um ou mais data centers na Região, com energia, rede e refrigeração redundantes, separados por distância significativa, ligados por rede de baixa latência e alta velocidade. Serve para tolerância a falhas e alta disponibilidade.
- **Ponto de presença (edge location):** infraestrutura **fora das Regiões**, perto do usuário. Usada pelo Amazon CloudFront (cache de conteúdo), Amazon Route 53 e AWS Global Accelerator (ponto de entrada na rede da AWS).
- **AWS Local Zones:** extensão de uma Região para uma cidade grande, com serviços selecionados (computação, armazenamento) para **latência de milissegundos** a usuários e dados daquela área.
- **AWS Wavelength:** coloca serviços de computação **dentro da rede 5G das operadoras** para latência ultrabaixa em apps móveis.
- **AWS Outposts:** infraestrutura e serviços da AWS **no seu data center** (modelo híbrido), gerenciados pela AWS, para baixa latência local ou dados que precisam ficar no local.
- **Como escolher uma Região (4 fatores):** 1) **conformidade** e regras de dados, 2) **latência** (proximidade dos usuários), 3) **preço** (varia por Região), 4) **serviços disponíveis** (nem todo serviço está em toda Região).

| Item | O que é | Quando aparece |
|---|---|---|
| Região | Área geográfica com várias AZs | Escolher onde rodar |
| AZ | Data center(s) isolado(s) na Região | Alta disponibilidade |
| Edge location | Ponto de cache/entrada, fora da Região | CloudFront, menor latência |
| Local Zones | Extensão da Região numa cidade | Latência de milissegundos local |
| Wavelength | Computação na rede 5G | Apps móveis de latência mínima |
| Outposts | AWS dentro do seu data center | Híbrido, latência local |

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "data centers redundantes dentro da Região, rede de baixa latência" | Zona de Disponibilidade |
| "falha de um data center" | Várias AZs |
| "desastre natural em uma área geográfica" | Várias Regiões |
| "reduzir latência para usuários finais", "cache perto do usuário" | Edge location (CloudFront) |
| "conformidade, onde ficam os dados" | Escolha da Região |
| "executar serviços AWS no meu data center" | AWS Outposts |
| "latência de milissegundos em uma cidade específica" | AWS Local Zones |
| "rede 5G", "aplicativo móvel de latência ultrabaixa" | AWS Wavelength |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| Região x AZ | Região é a área geográfica; AZ é um local dentro dela. |
| AZ x edge location | AZ roda suas cargas (EC2, RDS); edge location só **entrega e armazena em cache**, e não faz parte da Região. |
| Várias AZs x várias Regiões | AZs: falha de data center. Regiões: desastre regional, latência global e conformidade. |
| Outposts x Local Zones | Outposts está **no seu** prédio; Local Zones são da AWS numa cidade. |
| Outposts x Direct Connect | Outposts leva a AWS até você; Direct Connect é um link de rede dedicado. |

## Preço e custo
Os preços variam por Região (a de São Paulo costuma ser mais cara que a da N. Virgínia, por impostos e custos locais). Transferência de dados entre Regiões e, em alguns casos, entre AZs é cobrada. Outposts tem modelo próprio de contratação (prazo de 3 anos, com pagamento todo adiantado, parcial ou sem adiantamento).

## Segurança e responsabilidade compartilhada
A AWS é responsável pela **infraestrutura global**: Regiões, AZs, edge locations, hardware e instalações físicas. O cliente escolhe a Região, define onde ficam os dados e arquiteta uso de várias AZs. Com Outposts, o hardware é da AWS, mas o ambiente físico (energia, refrigeração, rede, acesso) é do cliente.

## O que o professor falou
🎓 **Aula 1:** avisou que "isso vai cair no exame". Região = coleção de data centers numa localização geográfica, composta por AZs; AZ = um ou mais data centers separados por distância, independentes, com energia, rede e refrigeração redundantes, para isolar falhas e desastres. Contou o caso do 11 de setembro de 2001 (backup na outra torre) para justificar a distância. Ponto de presença = infraestrutura perto do usuário com cache, **não faz parte da Região** (ex.: ponto no Rio, mas a Região do Brasil é São Paulo com 3 AZs); exemplo do cache de filme estilo Netflix. Dica: na questão, veja se a resposta é **localização física** (Região) ou **serviço**. Questão ao vivo: "data centers discretos, energia e rede redundantes, dentro da Região" = **AZ**. Citou novas Regiões (Chile, Arábia Saudita, México) e que São Paulo custa mais por impostos.

## Como a prova cobra
- O que é uma AZ → um ou mais data centers separados, com energia, rede e conectividade redundantes dentro de uma Região.
- Principal fator para escolher a Região para reduzir latência → proximidade geográfica dos usuários.
- Edge locations (escolha duas) → CloudFront armazena conteúdo em cache nelas; Global Accelerator as usa como pontos de entrada.
- Executar serviços e APIs da AWS no próprio data center por latência local → **AWS Outposts**.
- Distrator: "Cada Região é uma única AZ" ou "edge location faz parte da Região".

## Para explicar em voz alta (30 a 60 segundos)
"A AWS é dividida em Regiões, que são áreas geográficas, como São Paulo. Cada Região tem várias Zonas de Disponibilidade, que são data centers separados com energia e rede próprias: se um cai, o outro segue. Fora das Regiões existem os pontos de presença, que guardam cópias do conteúdo perto do usuário para reduzir a latência. E tem opções especiais: Local Zones para latência em uma cidade, Wavelength dentro da rede 5G e Outposts para ter a AWS dentro do meu data center. Para escolher a Região olho conformidade, latência, preço e serviços disponíveis."

## Teste-se
**P:** Uma AZ pode pertencer a duas Regiões? / **R:** Não, cada AZ faz parte de uma única Região.
**P:** Quais os quatro fatores para escolher uma Região? / **R:** Conformidade, latência, preço e disponibilidade de serviços.
**P:** Edge location faz parte da Região? / **R:** Não, fica fora e serve para cache e entrada na rede global.
**P:** Que serviço coloca infraestrutura da AWS dentro do meu data center? / **R:** AWS Outposts.
**P:** Que opção leva computação à rede 5G das operadoras? / **R:** AWS Wavelength.
