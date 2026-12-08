# Revisão Domínio 4: Cobrança, preços e suporte (slides do professor)

## Roteiro da aula

1. Nível gratuito da AWS (testes gratuitos, créditos iniciais, sempre gratuito)
2. Planos de suporte da AWS (quadro comparativo e dicas de exame)
3. AWS Budgets
4. AWS Cost Explorer (e dicas de exame)
5. AWS Pricing Calculator
6. Questões: Enterprise Support, Shield Advanced, Pricing Calculator, Trusted Advisor, Cost Explorer, planos de suporte, rightsizing, TAM, Budgets
7. Amazon EC2: opções de compra (sob demanda, reservada, Savings Plans, host e instância dedicada, Spot) e dicas de exame
8. Questões de EC2 (Spot, Host Dedicado, lote, carga de 3 anos)
9. Amazon S3: definição, benefícios, nomenclatura, uso do bucket, URL, objetos e dicas de exame
10. Classes de armazenamento do S3, política de ciclo de vida e cenário das notas fiscais
11. Questões de S3 (inventário, Intelligent-Tiering, One Zone-IA, Glacier Instant Retrieval)

## Assuntos principais

1. **Nível gratuito:** três tipos. Testes gratuitos (curto prazo, começam ao ativar o serviço), créditos iniciais (até US$ 200 por 6 a 12 meses para novos clientes, substituem o modelo antigo de 12 meses gratuitos) e sempre gratuito (não expira).
2. **Planos de suporte:** Basic (grátis), Developer (experimentação), Business (produção), Enterprise On-Ramp (essencial) e Enterprise (missão crítica). Quadro novo de dez/2025: Business Support+, Enterprise e Unified Operations; os antigos (Developer, Business clássico, On-Ramp) saem em 1º/01/2027.
3. **Dicas de suporte:** case técnico não existe no Basic; Trusted Advisor completo só em Business, On-Ramp e Enterprise; resposta em 15 minutos só no Enterprise; Concierge só nos Enterprise; TAM só no Enterprise (no On-Ramp indicam um parceiro).
4. **AWS Budgets:** orçamentos personalizados para custo e uso, com alerta por e-mail ou SNS quando o real ou o previsto passa do limite.
5. **AWS Cost Explorer:** visualizar, entender e gerenciar custos e uso ao longo do tempo (histórico e projeção); no exemplo, custo mensal por tipo de instância EC2.
6. **AWS Pricing Calculator:** estima custo antes de usar. Adicionar o serviço, configurar o uso, obter a estimativa por serviço, grupo ou total.
7. **EC2 sob demanda:** paga por hora ou segundo, sem compromisso nem adiantamento. Caro no longo prazo; para curto prazo, testes e picos imprevisíveis.
8. **EC2 reservada e Savings Plans:** até 72% de desconto, 1 ou 3 anos. Reservada compromete a instância (NURI, PURI, AURI); Savings Plans compromete gasto por hora. Produção estável, 24x7, bom para banco de dados.
9. **Host Dedicado x Instância Dedicada:** hardware exclusivo para conformidade. Host dá visibilidade de soquetes, núcleos e IDs e permite vincular licenças (Windows Server, SQL Server, SUSE); reservado, até 70% de desconto.
10. **Instâncias Spot:** até 90% de desconto usando capacidade ociosa; podem ser interrompidas (terminate, stop, hibernate). Para cargas tolerantes a falhas, lote, análise de dados e imagens; nunca para trabalho crítico ou banco de dados.
11. **Amazon S3:** armazenamento de objetos, 11 noves de durabilidade. Bucket (nome único global) = armazenamento, prefixo = subpasta, objeto = arquivo (até 50 TB; acima de 5 GB, multipart upload). Memorizar a ordem da URL.
12. **Classes de armazenamento e ciclo de vida:** Standard, Intelligent-Tiering, Standard-IA, One Zone-IA, Express One Zone, Glacier Instant Retrieval, Glacier Flexible Retrieval e Deep Archive. A política de ciclo de vida migra os dados sozinha e reduz o custo. Cenário: notas fiscais com guarda de 5 anos (Standard, 30 dias Standard-IA, 90 dias Glacier Flexible, 180 dias Deep Archive, exclusão após 5 anos).

Quadro de planos mostrado (versão anterior): Developer US$ 29/mês, Business US$ 100/mês, On-Ramp US$ 5.500/mês, Enterprise US$ 15.000/mês, ou % do uso. SLA: Developer 24 h úteis, Business 1 h (produção), On-Ramp 30 min, Enterprise 15 min (sistema crítico inativo). Quadro novo (dez/2025): Business Support+ a partir de US$ 29, Enterprise US$ 5.000, Unified Operations US$ 50.000; SLA crítico de 30 min, 15 min e 5 min.

Quadro das classes S3 mostrado: ciclo de vida mínimo zero (Standard, Intelligent-Tiering), 30 dias (Standard-IA, One Zone-IA), 90 dias (Glacier Instant e Flexible), 180 dias (Deep Archive). One Zone-IA e Express One Zone ficam em 1 zona; as demais em 3 ou mais. Recuperação imediata, exceto Glacier Flexible (minutos a horas) e Deep Archive (até 12 horas).

## Serviços citados

- AWS Support (planos Basic, Developer, Business, Enterprise On-Ramp, Enterprise)
- AWS Trusted Advisor
- AWS Budgets
- AWS Cost Explorer
- AWS Pricing Calculator
- AWS Cost and Usage Report
- AWS Cost Allocation Tags
- AWS Organizations
- AWS Shield Standard
- AWS Shield Advanced
- AWS WAF
- AWS Compute Optimizer
- AWS Application Migration Service
- AWS Well-Architected Tool
- Amazon CloudWatch
- Amazon SNS
- Amazon EC2
- Savings Plans
- Amazon S3
- Amazon S3 Intelligent-Tiering
- Amazon S3 Standard-IA
- Amazon S3 One Zone-IA
- Amazon S3 Express One Zone
- Amazon S3 Glacier Instant Retrieval
- Amazon S3 Glacier Flexible Retrieval
- Amazon S3 Glacier Deep Archive
- Amazon S3 Outposts
- Amazon S3 Analytics

## Macetes e dicas de prova

- Case de suporte técnico NÃO existe no plano Basic.
- Trusted Advisor completo: Business, Enterprise On-Ramp e Enterprise.
- Resposta em até 15 minutos: só Enterprise. Concierge: só planos Enterprise.
- TAM: só Enterprise (no On-Ramp indicam um parceiro).
- Cost EXplorer = visualizar e entender custos; Budgets = orçamento personalizado e alerta.
- Pricing Calculator = estimar custo ANTES de usar.
- Sob demanda: testes, picos e homologação. Reservada e Savings Plans: produção. Spot: computação extra.
- Spot = capacidade OCIOSA da AWS, até 90% de desconto, pode ser interrompida.
- Reservada e Savings Plans: até 72%. Host Dedicado reservado: até 70%.
- Licença por soquete, núcleo ou VM: Host Dedicado.
- S3: armazenamento = buckets, subpastas = prefixos, arquivos = objetos.
- S3 tem 11 noves de durabilidade; objeto até 50 TB; acima de 5 GB use multipart upload.
- Memorize a URL do S3: ID global, serviço, região, domínio, prefixo e objeto.
- Padrão de acesso desconhecido: S3 Intelligent-Tiering.
- Acesso raro e dado regenerável: S3 One Zone-IA.

## Questões dos slides

Nos slides, cada questão aparece duas vezes; na segunda, as alternativas erradas ficam em vermelho e a certa sobra em destaque. Por isso as respostas estavam nos slides.

1. **Business Support avaliando Enterprise Support: qual benefício adicional?** A) Trusted Advisor completo; B) Suporte por telefone, e-mail e chat 24x7; C) TAM designado; D) Revisão consultiva e orientação de arquitetura. **Resposta: C) TAM designado.** O TAM só vem no Enterprise; as demais já existem no Business.
2. **Business Support precisa do AWS DDoS Response Team (DRT).** A) Shield Standard; B) Enterprise Support; C) WAF; D) Shield Advanced. **Resposta: D) AWS Shield Advanced.** O acesso ao DRT é benefício do Shield Advanced.
3. **TCO mensal previsto de EC2 e armazenamento na fase de planejamento da migração.** A) Pricing Calculator; B) Compute Optimizer; C) Trusted Advisor; D) Application Migration Service. **Resposta: A) AWS Pricing Calculator.** Estima o custo antes de usar.
4. **Plano com Trusted Advisor completo pelo MENOR custo.** A) Developer; B) Business; C) Enterprise On-Ramp; D) Enterprise. **Resposta: B) Business.** É o mais barato com verificações completas.
5. **Padrões históricos de gasto e projeção de custos futuros.** A) Cost and Usage Report; B) Budgets; C) CloudWatch; D) Cost Explorer. **Resposta: D) Cost Explorer.** Visualiza custo e uso ao longo do tempo.
6. **Carga de produção: plano de suporte de MENOR custo.** A) Developer; B) Business; C) Enterprise On-Ramp; D) Enterprise. **Resposta: B) Business.** É o plano indicado para produção; o Developer é para experimentação.
7. **Recomendações de redimensionamento de EC2 sem custo adicional.** A) Well-Architected Tool; B) CloudWatch; C) Cost Explorer; D) S3 analytics. **Resposta: C) AWS Cost Explorer.** Traz recomendações de rightsizing sem custo extra.
8. **Planos com TAM (escolha duas).** A) Basic; B) Developer; C) Business; D) Enterprise On-Ramp; E) Enterprise. **Resposta: D) Enterprise On-Ramp e E) Enterprise.** TAM é benefício dos planos Enterprise (no On-Ramp, um pool de TAMs, conforme a documentação oficial; o slide do professor diz que o On-Ramp indica um parceiro, mas ele foi a opção marcada como correta).
9. **Alertas quando limites de gastos personalizados são excedidos.** A) Budgets; B) Cost Explorer; C) Cost Allocation Tags; D) Organizations. **Resposta: A) AWS Budgets.** Orçamento personalizado com alerta por e-mail ou SNS.
10. **EC2 com capacidade ociosa, cargas sem estado, otimizar custo.** A) Spot; B) Dedicadas; C) Reservadas; D) Sob Demanda. **Resposta: A) Instâncias Spot.** Carga sem estado tolera interrupção e a Spot é a mais barata.
11. **Licenças por soquete, núcleo ou VM para Windows Server.** A) Spot; B) Dedicadas; C) Hosts Dedicados; D) Reservadas. **Resposta: C) Hosts Dedicados.** Visibilidade de soquetes e núcleos e vínculo de licenças.
12. **Cargas em lote curtas, que toleram interrupção: opção MAIS econômica.** A) Spot; B) Dedicadas; C) Reservadas; D) Sob Demanda. **Resposta: A) Instâncias Spot.** Lote e tolerante a falhas é o caso típico da Spot.
13. **Carga com estado no EC2 por três anos: modelo MAIS econômico.** A) Spot; B) Dedicadas; C) Reservadas; D) Sob Demanda. **Resposta: C) Instâncias Reservadas.** Uso estável por 3 anos, desconto de até 72%.
14. **Rastrear tags, buckets e prefixos de objetos S3.** A) Relatório de inventário S3; B) Ciclo de vida S3; C) Versionamento S3; D) ACLs S3. **Resposta: A) Relatório de inventário S3.** Lista objetos com metadados, tags e prefixos.
15. **Classe S3 MAIS econômica para padrões de acesso desconhecidos.** A) Intelligent-Tiering; B) One Zone-IA; C) Standard-IA; D) Standard. **Resposta: A) S3 Intelligent-Tiering.** Move os dados automaticamente conforme o acesso.
16. **Dados raros e regeneráveis: classe S3 mais econômica.** A) Intelligent-Tiering; B) Standard-IA; C) One Zone-IA; D) Standard. **Resposta: C) S3 One Zone-IA.** Uma única zona, mais barata, aceitável para dado regenerável.
17. **Dados acessados pelos auditores só duas vezes por ano: classe de MENOR custo.** A) S3 Outposts; B) Glacier Instant Retrieval; C) Standard; D) Intelligent-Tiering. **Resposta: B) S3 Glacier Instant Retrieval.** Feita para dado raro com acesso imediato.
