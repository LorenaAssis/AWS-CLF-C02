# AWS Trusted Advisor no domínio de custos e suporte

> Domínio 4 · Tarefa 4.3 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 57 questões do banco
> Busca: AWS Trusted Advisor, Trusted Advisor, verificações, otimização de custos, limites de serviço, AWS Health Dashboard, Personal Health Dashboard

## Em uma frase
O Trusted Advisor inspeciona a sua conta e **recomenda** melhorias em custo, desempenho, segurança, tolerância a falhas, limites de serviço e excelência operacional, e quantas verificações você vê depende do plano de suporte.

## Explicando como se fosse para um amigo
É o **consultor que dá uma volta pela casa** e diz: "essa lâmpada ficou acesa três meses no cômodo que ninguém usa, essa porta está sem tranca, esse fusível está no limite". Ele **só aponta**, não conserta nada sozinho. E, como todo consultor, os melhores relatórios são para quem paga mais: no plano Basic você vê o resumo, no Business e acima você vê o relatório completo.

## Como funciona
**Categorias** (hoje são 6, como o professor citou; o guia oficial do exame CLF-C02 lista 5, sem a de excelência operacional, e a prova espera essas 5):
1. **Otimização de custos**: instâncias ociosas ou subutilizadas, IPs elásticos sem uso, volumes EBS desanexados, oportunidades de Reserved Instances.
2. **Desempenho**: ex.: instância T2 micro sobrecarregada.
3. **Segurança**: portas abertas em grupos de segurança, MFA do usuário-raiz, buckets S3 abertos, chaves IAM sem rotação.
4. **Tolerância a falhas** (ou resiliência): ex.: RDS em Single-AZ.
5. **Limites de serviço** (service quotas): perto do limite de instâncias EC2.
6. **Excelência operacional** (a mais recente).

**O que cada plano libera**
| Plano | Trusted Advisor |
|---|---|
| **Basic** | Verificações **essenciais**: todas as de limites de serviço e algumas de segurança e de tolerância a falhas (limitado; sem atualização automática) |
| **Developer** | Mesmo conjunto essencial (limitado) |
| **Business** | **Todas as verificações** de todas as categorias, com acesso por API e alertas |
| **Enterprise On-Ramp** | Completo |
| **Enterprise** | Completo (com recursos extras, como acompanhamento do TAM) |

- Funciona por conta; em organizações, há a **visão organizacional** (relatórios agregados), que exige que a conta de gerenciamento tenha Business ou superior; as verificações de cada conta-membro continuam dependendo do plano dela.
- Pode gerar **alertas por e-mail** e integrar com EventBridge/CloudWatch nos planos completos.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "inspeciona o ambiente e recomenda melhores práticas em custo, desempenho, segurança, tolerância a falhas" | Trusted Advisor |
| "verificações completas pelo menor custo" | Business Support |
| "recursos subutilizados ou ociosos" | Trusted Advisor (otimização de custos) |
| "perto do limite de serviço" | Trusted Advisor (limites) |
| "evento da AWS que afeta meus recursos" | AWS Health Dashboard (antes Personal Health Dashboard), não o Trusted Advisor |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| Trusted Advisor x Health Dashboard | TA fala **da sua configuração** (boas práticas); o Health fala de **eventos da AWS** que afetam seus recursos |
| Trusted Advisor x Compute Optimizer | Compute Optimizer foca em dimensionamento por ML; TA é um checklist amplo |
| Trusted Advisor x Cost Explorer | TA aponta recursos desperdiçados; Explorer mostra gasto em gráficos |
| Trusted Advisor x Inspector | Inspector procura vulnerabilidades em EC2/ECR/Lambda; TA verifica configurações da conta |

## Preço e custo
- O Trusted Advisor completo está **incluído nos planos Business, Enterprise On-Ramp e Enterprise** (sem custo adicional além do plano). **Basic e Developer** só têm o conjunto limitado.
- Ele **ajuda a cortar custo**: indica instâncias paradas, volumes soltos, IPs sem uso e oportunidades de reservas.
- Para a prova de custo: "TA completo pelo menor custo" = **Business**.

## Segurança e responsabilidade compartilhada
O cliente decide o que fazer com as recomendações; o TA só aponta (por exemplo, a porta aberta é responsabilidade do cliente corrigir).

## O que o professor falou
🎓 **Aula 1:** "o conselheiro": **só sugere**, não faz nada sozinho (ex.: EC2 ligada há 2 meses; porta 80 aberta). 🎓 **Aula 2:** aconselha em **6 características** (custos, desempenho, segurança, tolerância a falhas, limites de serviço, excelência operacional) e **depende do plano de suporte**: planos mais caros dão **mais verificações**; alunos disseram que caiu pergunta sobre esse quadro. 🎓 **Aula 4:** **Trusted Advisor completo = a partir do Business**. Questão da live: TA completo pelo **menor custo** → **Business**.

## Como a prova cobra
- **Ferramenta que inspeciona o ambiente e dá recomendações em custo, desempenho, segurança e tolerância a falhas** → Trusted Advisor (Simulado 2).
- **Alertada sobre degradação de serviço que afeta meus recursos** → AWS Health Dashboard (Simulado 2), distrator: Trusted Advisor.
- **Verificações completas** → Business ou acima.
- ⚠️ Pegadinha: achar que o TA completo vem no Basic ou Developer; ou que o TA altera sozinho os recursos.

## Para explicar em voz alta (30 a 60 segundos)
"O Trusted Advisor é o conselheiro da minha conta: olha custo, desempenho, segurança, tolerância a falhas, limites e excelência operacional, e recomenda melhorias, sem mudar nada sozinho. O que eu vejo depende do suporte: no Basic e Developer, só algumas verificações; do Business para cima, todas. E se o assunto é um evento da própria AWS que me afeta, aí é o Health Dashboard."

## Teste-se
**P:** O Trusted Advisor corrige os problemas sozinho?
**R:** Não, só recomenda.

**P:** A partir de qual plano o TA é completo?
**R:** Business.

**P:** Quais as categorias do TA?
**R:** Custos, desempenho, segurança, tolerância a falhas, limites de serviço e excelência operacional.

**P:** Quem avisa de eventos da AWS que me afetam?
**R:** AWS Health Dashboard (antes, Personal Health Dashboard).
