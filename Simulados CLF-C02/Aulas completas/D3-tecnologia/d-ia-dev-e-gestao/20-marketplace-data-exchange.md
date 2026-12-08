# AWS Marketplace e AWS Data Exchange

> Domínio 3 · Tarefa 4.3 (parceiros e Marketplace) · Prioridade: ⭐⭐ (cai bastante) · Aparece em 20 questões (Marketplace) e 2 (Data Exchange) do banco
> Busca: AWS Marketplace, Data Exchange, software de terceiros, ISV, AMI, assinatura

## Em uma frase
O **AWS Marketplace** é a loja digital para encontrar e contratar software de terceiros; o **AWS Data Exchange** é a loja de **dados** de terceiros.

## Explicando como se fosse para um amigo
O Marketplace é uma **loja de aplicativos** (como a App Store), mas para empresas: antivírus, firewall, SIEM, banco de dados, sistemas de gestão, tudo de fornecedores diferentes. Você escolhe, contrata e **a cobrança vem na sua fatura da AWS**.

O Data Exchange é uma **biblioteca de dados** à venda: dados financeiros, meteorológicos, de saúde, de mercado. Você assina e recebe os dados direto no seu ambiente AWS, em vez de negociar contratos separados.

## Como funciona
**AWS Marketplace**
- **Catálogo digital** de software, serviços e dados de **ISVs** (fornecedores independentes de software).
- Formatos: **AMIs** (imagens de máquina), contêineres, SaaS, soluções e **produtos de segurança de terceiros**.
- **Cobrança consolidada** na fatura da AWS, com preços definidos pelo fornecedor e **provisionamento simplificado**.
- **Fornecedores** (vendedores) também usam o Marketplace para **entregar e compartilhar** seus produtos, como AMIs.
- Aproveita descontos e compromissos da conta `(conferir: não achei confirmação na doc oficial)` e ajuda em **gerenciamento de custos, governança e atribuição de direitos** (licenças ou permissões de uso), pontos citados no guia do exame.

**AWS Data Exchange**
- Serviço para **encontrar, assinar e usar conjuntos de dados** de terceiros na nuvem.
- Os dados chegam em buckets S3 ou por API, prontos para análises.
- Também permite ao **fornecedor** publicar dados e assinaturas.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "produto de segurança de terceiros", "SIEM de fornecedor independente" | AWS Marketplace |
| "adquirir software de terceiros para a carga de trabalho" | AWS Marketplace |
| "entregar e compartilhar AMIs personalizadas com clientes em potencial" | AWS Marketplace |
| "cobrança na mesma fatura da AWS" | AWS Marketplace |
| "assinar conjuntos de dados de terceiros" | AWS Data Exchange |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| Marketplace x serviços nativos (WAF, GuardDuty) | Nativos são da **AWS**. Marketplace é de **terceiros**. |
| Marketplace x APN | APN é a **rede de parceiros** (ISVs, integradores). Marketplace é a **loja**. |
| Marketplace x Service Catalog | Service Catalog é o catálogo **privado** da empresa. |
| Marketplace x License Manager | Marketplace **compra**. License Manager **controla** licenças. |
| Marketplace x Professional Services | Professional Services são consultores da **própria AWS**. |
| Data Exchange x Marketplace | Data Exchange vende **dados**. Marketplace, principalmente **software**. |

## Preço e custo
- Cada produto tem **preço próprio** definido pelo fornecedor (por hora, por mês, por uso ou anual). O uso da AWS (EC2 etc.) que roda o produto é cobrado à parte.
- Vantagem: tudo na **fatura da AWS**, **sem contratos e faturas separados**.
- Data Exchange: assinatura conforme o conjunto de dados.
- O lado de custo está no **Domínio 4**.

## Segurança e responsabilidade compartilhada
O **fornecedor** responde pelo produto. O **cliente** continua responsável por configurar, proteger e atualizar o que roda na sua conta, e por revisar o que está assinando. A AWS verifica fornecedores, mas não garante a adequação do produto ao seu caso.

## Como a prova cobra
- "Implantar uma solução **SIEM** de fornecedor independente na conta AWS. Onde encontrar e assinar?" → **AWS Marketplace**. Distratores: Artifact, Direct Connect.
- "Qual benefício de comprar software de segurança de terceiros pelo Marketplace?" → **cobrança pode aparecer na mesma fatura da AWS**.
- "Fornecedor quer entregar e compartilhar **AMIs** personalizadas a clientes em potencial" → **Marketplace**.
- "Contratar software de terceiros para a carga de trabalho" → **Marketplace**. ⚠️ License Manager, Organizations e CloudHSM aparecem como distratores.

## Para explicar em voz alta (30 a 60 segundos)
"O Marketplace é a loja de software de terceiros dentro da AWS. Preciso de um firewall ou SIEM de outro fornecedor? Procuro lá, assino e o valor vem na mesma fatura da AWS. O fornecedor também pode vender suas AMIs por lá. E o Data Exchange é parecido, mas vende dados em vez de programas. Não confundo com o Service Catalog, que é o catálogo privado da minha empresa."

## Teste-se
**P:** Onde encontrar software de segurança de terceiros e contratar?
**R:** AWS Marketplace.

**P:** Qual a vantagem da cobrança no Marketplace?
**R:** Aparece na mesma fatura da AWS.

**P:** O que o AWS Data Exchange oferece?
**R:** Conjuntos de dados de terceiros para assinar e usar.

**P:** Marketplace ou Service Catalog: qual é a loja pública de terceiros?
**R:** Marketplace.

**P:** Quem vende no Marketplace?
**R:** ISVs e outros fornecedores independentes.
