# AWS Snow Family (Snowcone, Snowball, Snowball Edge, Snowmobile) e transferência offline

> Domínio 3 · Tarefa 3.6 (também 1.3) · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 20 questões do banco
> Busca: AWS Snow Family, Snowcone, Snowball, Snowball Edge, Snowmobile, transferência offline, dispositivo físico, petabytes

## Em uma frase
A família Snow são **dispositivos físicos** que a AWS envia ao cliente para **levar grandes volumes de dados** à nuvem (ou processar dados no local) quando a **internet é lenta, cara ou inexistente**.

## Explicando como se fosse para um amigo
Mudar 50 TB pela internet é como **mudar de casa carregando tudo a pé**: pode levar semanas. A AWS manda um **caminhão de mudança**: você enche de dados, ele volta pelo correio para a AWS, que descarrega direto no S3. Para volumes menores, é uma caixa; para volumes gigantes, um caminhão de verdade.

O problema que resolve: **migrar muito dado sem depender de banda** e coletar/processar dados em locais **sem internet** (navios, minas, campo).

## Como funciona
1. Você **pede** o dispositivo no console.
2. A AWS **envia** (é rastreável, tem etiqueta eletrônica e é **criptografado** e resistente a violação).
3. Você **copia** os dados para ele, localmente.
4. **Devolve** o dispositivo; a AWS **importa os dados para o S3** (ou exporta do S3 para você).

| Dispositivo | Tamanho / capacidade | Característica |
|---|---|---|
| **AWS Snowcone** | O menor; **8 TB** (HDD) ou **14 TB** (SSD) `(conferir: não achei na doc oficial; relatos de terceiros dizem que o Snowcone foi descontinuado em 12/11/2024)` | Portátil, resistente; computação leve na borda; também pode enviar dados **online** via DataSync |
| **AWS Snowball Edge Storage Optimized** | Dezenas de TB (cerca de 80 TB utilizáveis na prova clássica; a documentação atual lista o modelo Storage Optimized de 210 TB utilizáveis) | Migração de dados e armazenamento local; tem computação básica |
| **AWS Snowball Edge Compute Optimized** | Menos armazenamento, **mais CPU** (e GPU opcional) | **Processar dados na borda** (machine learning, vídeo) sem internet |
| **AWS Snowmobile** | **Até 100 PB** por caminhão | Contêiner de 45 pés em um **caminhão**; para **petabytes a exabytes** |

- Regra prática: até alguns **TB**, Snowcone; **dezenas a centenas de TB**, Snowball Edge; **petabytes**, Snowmobile.
- "Edge" significa que o dispositivo também **processa** dados (EC2 e Lambda na borda), útil em locais remotos.
- A família Snow traz **também exportação**: do S3 para o cliente.
- ⚠️ Aviso do professor: o **Snowmobile foi descontinuado** (confirmado: a lista oficial de serviços encerrados traz o Snowmobile com fim em 14/03/2024. O Snowball Edge está fechado para novos clientes e a AWS encerra o suporte aos dispositivos Snowball em 31/12/2026 nas Regiões comerciais; a AWS indica DataSync, Data Transfer Terminal e Outposts. O CLF-C02 ainda cobra os nomes, e em questão de petabytes sem internet a resposta esperada continua sendo Snowmobile).

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "dezenas de terabytes", "internet lenta ou instável" | Snowball Edge |
| "**petabytes**", "**sem usar a internet**", "50 / 75 PB" | Snowmobile |
| "locais remotos sem conectividade", "navios", "coletar e processar dados no mar" | Snowball Edge / Snow Family |
| "processar dados no local e depois mover para a AWS" | Snowball Edge (Compute Optimized) |
| "dispositivo pequeno e portátil" | Snowcone |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| **AWS DataSync** | Transferência **online** pela rede (rápida, agendada). Snow é **offline**, físico. |
| **Direct Connect / VPN** | Conexão de rede para uso contínuo; Snow é para o volume pontual enorme. |
| **Transfer Acceleration** | Acelera uploads via internet; não funciona sem boa conectividade. |
| **AWS Outposts** | Leva infraestrutura AWS para o data center, permanente. Snow é temporário. |
| **Storage Gateway** | Ponte contínua híbrida. |

## Preço e custo
- Paga-se **por trabalho (job)** de uso do dispositivo, **dias extras** além do período incluído e **frete**. A **transferência de dados do dispositivo para o S3 é gratuita** (cai em questão). Armazenar no S3 depois é cobrado normalmente.
- Mais barato que pagar semanas de banda dedicada quando o volume é enorme.

## Segurança e responsabilidade compartilhada
- **AWS**: dispositivo **criptografado (KMS)**, resistente à violação, cadeia de custódia, limpeza do dispositivo após o uso.
- **Cliente**: proteger as **chaves de desbloqueio**, o ambiente onde conecta o dispositivo e quem tem acesso físico a ele.

## O que o professor falou
- 🎓 **Aula 1**: a categoria de armazenamento "alta probabilidade" inclui S3, EBS, Glacier e a **família Snow: Snowcone, Snowball e Snowmobile**. Disse que o **Snowmobile foi descontinuado** e que o Snowmobile "pode cair".

## Como a prova cobra
- Dezenas de TB, escritório com internet lenta e instável, para o S3 → **Snowball Edge** (distratores: CloudFront, Global Accelerator, Route 53).
- **50 ou 75 PB**, sem usar a internet, mais econômico → **Snowmobile** (distratores: Snowball Edge, DataSync, Direct Connect). Aparece em 3 a 4 simulados do banco.
- Navios ou pesquisadores sem internet: coletar e processar no local → **Snowball Edge / Snow Family**.
- Atividade gratuita com Snowball Edge → **transferência de dados do dispositivo para o S3**.

## Para explicar em voz alta (30 a 60 segundos)
"A família Snow é para quando a internet não dá conta. A AWS me manda um dispositivo físico, eu copio os dados nele, devolvo, e eles vão direto para o S3. O Snowcone é pequeno, o Snowball Edge guarda dezenas de terabytes e ainda processa dados no local, e o Snowmobile é um caminhão para petabytes. Se o enunciado fala volume enorme ou local sem conexão, é Snow. Se a rede é boa, é DataSync."

## Teste-se
**P:** Qual dispositivo para dezenas de TB com internet lenta?
**R:** AWS Snowball Edge.

**P:** E para dezenas de petabytes sem usar a internet?
**R:** AWS Snowmobile.

**P:** Snowball Edge só armazena?
**R:** Não, também processa dados na borda (Compute Optimized).

**P:** Cobra-se pela transferência dos dados do dispositivo para o S3?
**R:** Não, essa transferência é gratuita (cobra-se o uso do dispositivo e o frete).

**P:** Snow x DataSync?
**R:** Snow é offline (físico); DataSync é online, pela rede.
