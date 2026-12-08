# Amazon Lightsail

> Domínio 3 · Tarefa 3.3 · Prioridade: ⭐⭐ (cai bastante) · Aparece em ~9 questões do banco
> Busca: Lightsail, servidor privado virtual, VPS, preço previsível, instâncias pré-configuradas, WordPress

## Em uma frase
O Amazon Lightsail oferece **servidores virtuais, bancos, armazenamento e rede simplificados**, com **preço mensal previsível**, para projetos pequenos e para quem está começando na AWS.

## Explicando como se fosse para um amigo
Se o EC2 é uma **loja de ferramentas profissional** (milhares de opções, é preciso saber o que quer), o Lightsail é o **kit de bricolagem pronto**: uma caixa com tudo o que você precisa para montar um site, com instruções simples e um preço de pacote fechado. Ótimo para quem não é especialista.

O problema que resolve: uma pessoa ou pequena empresa quer colocar um site, um blog ou um app no ar **sem decidir 30 configurações** e sem se assustar com a fatura no fim do mês. No Lightsail você escolhe um plano com um valor mensal fixo que já inclui processador, memória, disco SSD e uma quantidade de transferência de dados.

## Como funciona
- **Instâncias** de servidor privado virtual (VPS) **pré-configuradas** com **blueprints**: sistema operacional puro ou **aplicações prontas** como **WordPress**, LAMP, Node.js, Django, Magento `(conferir: não achei confirmação na doc oficial)`.
- **Planos com preço fixo mensal** (CPU, RAM, SSD e franquia de transferência de dados incluídas).
- Itens integrados e simples de usar: **IP estático**, **DNS**, **firewall** por instância, **balanceador de carga**, **bancos de dados gerenciados**, **armazenamento em bloco**, **contêineres** e **CDN**.
- Interface própria, **mais simples que a do Console do EC2**, com poucos cliques.
- Pode **se conectar à VPC** da sua conta (peering) para conversar com outros serviços da AWS `(conferir: não achei confirmação na doc oficial)`.
- Quando o projeto cresce, dá para migrar para EC2 e outros serviços (por exemplo, exportando um snapshot) `(conferir: não achei confirmação na doc oficial)`.
- Público típico: desenvolvedores iniciantes, pequenas empresas, sites simples, ambientes de teste.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "site simples", "blog", "WordPress", "aplicativo pequeno" | Lightsail |
| "servidor virtual, banco de dados e IP estático, a custo previsível" | Lightsail |
| "desenvolvedor com pouca experiência em AWS" + lançar rápido e barato | Lightsail |
| "instâncias pré-configuradas", "pilhas de aplicativos" | Lightsail |
| "preço mensal fixo e previsível" | Lightsail |
| "controle total e personalização" | EC2 |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| Lightsail x EC2 | Lightsail: **simples, preço fixo, poucas opções**. EC2: **flexível, completo, preço por uso**, mais configuração |
| Lightsail x Elastic Beanstalk | Beanstalk: aplicações web **que escalam**, com acesso aos recursos. Lightsail: **sites e apps pequenos**, tudo empacotado |
| Lightsail x App Runner | App Runner: executa **contêineres/código web** totalmente gerenciado. Lightsail: **servidor virtual simples** |
| Lightsail x Lambda | Lambda é serverless por evento. Lightsail é um servidor sempre ligado |
| Lightsail x Outposts / Batch | Outposts leva a AWS ao seu data center; Batch roda lotes. Aparecem como distratores |

## Preço e custo
**Planos com valor mensal fixo e previsível** (ou por hora, limitado ao teto mensal `(conferir: a página de preços não menciona esse teto)`), que incluem CPU, memória, SSD e **franquia de transferência**. Gastos extras só se você ultrapassar a franquia ou adicionar serviços fora do pacote. Vantagem: sem surpresa na fatura. Valores em dólar: **não decorar**; consulte a tabela atual.

## Segurança e responsabilidade compartilhada
A AWS cuida do hardware e da infraestrutura. O **cliente** cuida do sistema operacional, das aplicações e dos plugins (por exemplo o WordPress), das atualizações, das regras de **firewall** e dos backups. Como no EC2, **instância é IaaS** em termos de responsabilidade, mesmo que simples.

## O que o professor falou
Não foi citado nas aulas 1, 2 e 4.

## Como a prova cobra
- Desenvolvedor com pouca experiência quer **site simples** com servidor virtual, banco e **IP estático**, a **custo previsível** → **Lightsail** (distratores: Batch, Outposts, Redshift).
- "Pilhas de aplicativos" com **instâncias pré-configuradas** → **Lightsail** (distratores: Athena, EC2, Outposts).
- Pegadinha: ⚠️ "AWS Lightsail" aparece como distrator em perguntas sobre **CloudShell** e **governança**; lembre que Lightsail é **servidor simplificado**, não terminal nem auditoria.
- Serviços de **governança** são CloudTrail e Config; **Lightsail não**.

## Para explicar em voz alta (30 a 60 segundos)
"O Lightsail é a forma mais simples de ter um servidor na AWS. Em vez de escolher várias configurações como no EC2, eu pego um plano pronto com preço mensal fixo, que já inclui CPU, memória, disco e transferência. Posso subir um WordPress em poucos cliques, com IP estático, DNS e banco. É perfeito para site pequeno e para quem está começando. Se o projeto crescer e eu precisar de mais controle, migro para EC2."

## Teste-se
**P:** Qual a principal vantagem do Lightsail?
**R:** Simplicidade e preço mensal previsível.

**P:** Para que tipo de projeto o Lightsail é indicado?
**R:** Sites, blogs e aplicativos pequenos, para iniciantes.

**P:** Lightsail tem opção de IP estático e banco de dados?
**R:** Sim, ambos fazem parte do pacote simplificado.

**P:** Quando preferir EC2 a Lightsail?
**R:** Quando precisa de controle total, flexibilidade e recursos avançados.

**P:** Lightsail é serverless?
**R:** Não, é um servidor virtual sempre ligado.
