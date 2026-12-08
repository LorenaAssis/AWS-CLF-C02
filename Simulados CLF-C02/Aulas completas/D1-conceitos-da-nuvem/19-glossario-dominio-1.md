# Glossário do Domínio 1: termos de prova e pegadinhas de vocabulário

> Domínio 1 · Tarefas 1.1 a 1.4 · Prioridade: ⭐⭐⭐ (revisão final do domínio)
> Busca: glossário, vocabulário, termos do domínio 1

## Como usar
Leia a tabela em voz alta e tente explicar cada termo com suas palavras. Quando duas linhas parecerem iguais, a coluna "Pegadinha" mostra o que decide a questão. Os detalhes estão nos tópicos indicados.

## Glossário

| Termo | Significa | Pegadinha | Tópico |
|---|---|---|---|
| Computação em nuvem | Entrega sob demanda de recursos de TI via internet, com pagamento pelo uso, sem gerenciamento ativo do usuário | "Sob demanda, via internet" é a definição; "comprar hardware" não | 01 |
| IaaS / PaaS / SaaS | Você gerencia o SO / só a aplicação / nada, só usa | Banco na EC2 é IaaS; no RDS é PaaS | 01 |
| Nuvem pública / privada | Recursos no provedor / dedicados a uma organização | "Pública" não é "exposta à internet" | 02 |
| On-premises | Infraestrutura própria, no seu data center | É CapEx | 02, 04 |
| Nuvem híbrida | Local + nuvem, conectados | Não é Multi-Região nem multicloud | 02 |
| Multicloud | Vários provedores de nuvem | Não é híbrida | 02 |
| CapEx | Despesa de capital: gasto antecipado em ativos | Típico do on-premises | 04 |
| OpEx / despesa variável | Gasto conforme o uso, sem investimento inicial | Não significa "sempre mais barato" | 04 |
| Economias de escala | Preço menor por causa do volume de milhares de clientes | Não é a forma de pagar; é o **preço** | 04 |
| TCO | Custo total de propriedade: direto e indireto ao longo do tempo | Não é só o preço do servidor | 04 |
| Elasticidade | Crescer **e encolher** conforme a demanda | Escalabilidade só promete crescer | 05 |
| Escalabilidade | Capacidade de crescer (vertical ou horizontal) | Vertical: máquina maior; horizontal: mais máquinas | 05 |
| Agilidade | Obter e descartar recursos em minutos | Não é "mais rápido de processar" | 05 |
| Parar de adivinhar a capacidade | Ajustar recursos à demanda real | Vantagem nº 3 e princípio de Confiabilidade | 03, 05 |
| Alta disponibilidade | Continua no ar com mínima parada | Fala de falha, não de demanda | 06 |
| Tolerância a falhas | Segue operando mesmo com falha de componente | Quase sinônimo de HA na prova | 06 |
| Resiliência | Resistir e se recuperar de falhas | Ligada ao pilar Confiabilidade | 06 |
| Durabilidade | Probabilidade de não perder dados (S3: 11 noves) | Diferente de disponibilidade | 06 |
| Disponibilidade | Percentual de tempo em que o serviço responde (os "noves") | Mais noves, mais caro | 06 |
| Ponto único de falha | Componente cuja queda derruba tudo | Combata com Multi-AZ | 06 |
| Região | Área geográfica com várias AZs | Escolha por conformidade, latência, preço e serviços | 07 |
| Zona de Disponibilidade (AZ) | Um ou mais data centers isolados dentro da Região | Várias AZs: falha de data center; várias Regiões: desastre regional | 07 |
| Edge location / ponto de presença | Ponto de cache e entrada, fora da Região | Usado por CloudFront e Global Accelerator | 07 |
| Local Zones / Wavelength / Outposts | Extensão numa cidade / dentro do 5G / AWS no seu data center | Outposts está **no seu** prédio | 07 |
| Well-Architected Framework | Boas práticas em 6 pilares para projetar uma carga | Estabilidade e elasticidade **não** são pilares | 08 |
| Well-Architected Tool | Ferramenta que revisa sua carga contra o framework | Trusted Advisor verifica a **conta** | 08 |
| Excelência operacional | Operar, monitorar e melhorar; mudanças pequenas e reversíveis | Não é "recuperar de falha" | 09 |
| Segurança (pilar) | Identidade forte, rastreabilidade, proteção em trânsito e em repouso | O pilar é o que fazer; responsabilidade compartilhada é de quem | 10 |
| Confiabilidade | Funcionar de forma consistente e recuperar-se sozinho | Testar recuperação é daqui | 11 |
| Eficiência de performance | Recurso certo, serverless, experimentar, global em minutos | Foco em desempenho, não em preço | 12 |
| Otimização de custos | Modelo de consumo, medir, atribuir gastos | Foco em dinheiro | 13 |
| Sustentabilidade | Reduzir o impacto ambiental, maximizar a utilização | Energia e carbono; foco ambiental | 14 |
| AWS CAF | Guia de adoção da nuvem: 6 perspectivas | Não é Well-Architected | 15 |
| Perspectivas do CAF | Negócios, Pessoas, Governança, Plataforma, Segurança, Operações | Receita, risco, ESG e eficiência são **resultados** | 15 |
| Fases do CAF | Visualizar, Alinhar, Iniciar, Escalar | "Alinhar" identifica lacunas de capacidade | 15 |
| 7 Rs | Retire, Retain, Rehost, Relocate, Repurchase, Replatform, Refactor | Rehost = lift and shift; Repurchase = trocar por SaaS | 16 |
| Lift and shift | Mover sem alterar (Rehost) | Replatform faz pequeno ajuste | 16 |
| Migration Hub | Acompanha o progresso das migrações | Não migra nada | 17 |
| Application Discovery Service | Inventário técnico do ambiente local | Evaluator estima custos | 17 |
| Migration Evaluator | Business case a partir do consumo atual | Pricing Calculator estima carga nova | 17, 18 |
| Application Migration Service (MGN) | Replica servidores para EC2 (rehost) | DMS é para bancos | 17 |
| DMS / SCT | Move dados do banco / converte o schema | Trocar motor exige SCT + DMS | 17 |
| DataSync | Transferência online de arquivos | Snow é físico | 17 |
| Snow Family | Dispositivos físicos para transportar dados | Snowmobile: exabytes (encerrado em março de 2024) | 17 |
| Transfer Family | SFTP, FTPS, FTP, AS2 para S3 ou EFS | Não é DataSync | 17 |
| BYOL / licença incluída | Traga a sua licença / pague a licença no preço | Exige direito de uso na nuvem | 18 |
| Rightsizing | Ajustar o tamanho do recurso ao uso | Auto Scaling muda a quantidade | 18 |

## Palavras-armadilha (se aparecerem na opção, desconfie)
| Palavra | Por quê |
|---|---|
| "eliminar", "nunca mais", "garantir 100%" | A nuvem reduz, não zera: equipe, segurança e falhas continuam |
| "manual", "grandes mudanças raras", "fortemente acoplado" | Contraria os princípios do Well-Architected |
| "estabilidade", "elasticidade", "agilidade" como pilar | Não são pilares |
| "Eficiência de desempenho" como perspectiva do CAF | Pilar, não perspectiva |
| "custo fixo garantido" | É on-premises, não nuvem |

## Teste-se
**P:** Qual a diferença entre alta disponibilidade e elasticidade? / **R:** Alta disponibilidade resiste a falhas; elasticidade acompanha a demanda.
**P:** Qual a diferença entre disponibilidade e durabilidade? / **R:** Disponibilidade é estar acessível agora; durabilidade é não perder o dado.
**P:** Qual a diferença entre CAF e Well-Architected? / **R:** CAF guia a adoção (perspectivas); Well-Architected projeta a carga (pilares).
**P:** Qual serviço move bancos de dados e qual converte o schema? / **R:** DMS move; SCT converte.
**P:** Qual R é o lift and shift? / **R:** Rehost.
