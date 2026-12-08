# TAM, Concierge, Infrastructure Event Management e Professional Services: quem faz o quê

> Domínio 4 · Tarefa 4.3 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 10 questões do banco (TAM/planos), 2 (Concierge), 1 (IEM), 3 (Professional Services)
> Busca: Technical Account Manager, TAM, Concierge Support, Infrastructure Event Management, IEM, AWS Professional Services, Solutions Architects

## Em uma frase
TAM, Concierge e IEM são **benefícios dos planos de suporte mais altos**, enquanto o Professional Services é uma **consultoria paga à parte** da própria AWS.

## Explicando como se fosse para um amigo
Imagine o seu cartão premium. O **TAM** é o **gerente pessoal** que conhece a sua conta e sugere melhorias. O **Concierge** é o **atendente para assuntos administrativos**: fatura, plano, conta. O **IEM** é a **equipe de plantão** que prepara o terreno antes do dia de grande evento (Black Friday). O **Professional Services** é o **escritório de engenharia contratado** para fazer a obra (a migração), e isso se contrata separado.

## Como funciona
| Recurso | O que faz | Quem tem |
|---|---|---|
| **TAM** (Technical Account Manager, gerente técnico de contas) | Orientação **proativa** de arquitetura, monitoramento e otimização; ponte com a AWS | **Enterprise On-Ramp** (grupo de TAMs) e **Enterprise** (TAM designado). **Business não tem** |
| **Concierge Support** | Equipe para **questões administrativas e financeiras da conta** (cobrança, otimização de uso, planos) | Enterprise On-Ramp e Enterprise |
| **Infrastructure Event Management (IEM)** | Apoio para **planejar e executar eventos de pico** (lançamento, campanha): avaliação de prontidão, previsão de capacidade, acompanhamento em tempo real | Incluído no Enterprise; no On-Ramp, uma por ano sem custo (AWS Countdown); no Business, mediante pagamento. Na linha nova, o IEM aparece no Unified Operations |
| **AWS Professional Services** | **Consultoria global de especialistas** da AWS que ajuda em projetos de adoção e migração para a nuvem, com foco em resultados | **Não faz parte** dos planos; contratação à parte |
| **AWS Solutions Architects** | Arquitetos que ajudam a revisar a carga com boas práticas (Well-Architected) | Vêm com a relação com a AWS e planos mais altos (conferir alcance: não achei a regra por plano na doc) |
| **AWS Partner Network (APN)** | **Parceiros externos** (consultorias, integradores, ISVs) | Terceiros, não é a AWS |

Em uma linha: **plano de suporte** = ajuda contínua; **Professional Services** = projeto contratado; **APN** = empresa parceira (terceiro).

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "gerente técnico de contas", "monitoramento e otimização proativa" | TAM |
| "acesso a concierge de suporte", "questões de cobrança e administrativas" | Concierge (Enterprise) |
| "avaliar a prontidão para lançamento de produto com tráfego alto" | Infrastructure Event Management |
| "grupo global de especialistas da AWS para migração" | AWS Professional Services |
| "ajudar a revisar a carga com boas práticas" | Solutions Architects |
| "consultor terceirizado certificado" | APN |

## Não confunda com
| Termo | Diferença que decide |
|---|---|
| Professional Services x APN | ProServ é a **própria AWS**; APN são **parceiros** |
| TAM x Concierge | TAM é técnico e proativo; Concierge cuida de conta e cobrança |
| Concierge x Suporte Basic de cobrança | O Basic atende dúvidas de conta e cobrança; o Concierge é atendimento dedicado de alto nível |
| IEM x Trusted Advisor | IEM prepara um evento específico; TA dá recomendações contínuas |

## Preço e custo
- TAM, Concierge e IEM estão **embutidos** na mensalidade dos planos Enterprise On-Ramp e Enterprise.
- IEM em outros planos: cobrança adicional no Business; no On-Ramp, uma por ano sem custo e as extras pagas.
- **Professional Services:** contratação por projeto, valor à parte.
- Ver o custo do plano ajuda a decidir: precisa de TAM? Então On-Ramp (mais barato) ou Enterprise.

## O que o professor falou
🎓 **Aula 4:** **Concierge** (equipe para questões administrativas e financeiras da conta) e **TAM** (gerente técnico de contas) **só nos dois mais caros** (On-Ramp e Enterprise). Business → Enterprise: o benefício **adicional** é o **TAM**. Questão da live: planos com TAM (duas) → **Enterprise e Enterprise On-Ramp**. Ele descreveu o TAM do On-Ramp como "um parceiro indicado, meio terceirizado" (a AWS fala em um grupo, ou "pool", de TAMs). O IEM e o Professional Services não foram detalhados.

## Como a prova cobra
- **Plano que oferece TAM designado e revisões de arquitetura** → Enterprise (Simulado 3).
- **Nível com acesso a concierge** → Enterprise (3º Simulado).
- **Empresa com Enterprise lança produto popular em 2 meses e espera pico: avaliar prontidão** → Infrastructure Event Management (Simulado 04).
- **Grupo global de especialistas da AWS para migração** → AWS Professional Services (Simulado 4 e 2º Simulado). Distratores: APN, Solutions Architects, IQ.
- **Lançamento crítico: planejamento estratégico + IEM + suporte em tempo real** → Enterprise Support (Simulado 08).
- ⚠️ Pegadinha: marcar APN quando é "da própria AWS".

## Para explicar em voz alta (30 a 60 segundos)
"O TAM é o gerente técnico que acompanha a minha conta, e só vem no Enterprise e no On-Ramp. O Concierge cuida de assuntos de conta e cobrança nesses mesmos planos. O IEM me ajuda a me preparar para um evento de grande pico. E o Professional Services é a consultoria da própria AWS que eu contrato à parte para migrar, diferente dos parceiros da APN, que são terceiros."

## Teste-se
**P:** Quais planos têm TAM?
**R:** Enterprise On-Ramp e Enterprise.

**P:** O Business tem TAM?
**R:** Não.

**P:** Quem ajuda a preparar um lançamento com pico de tráfego?
**R:** Infrastructure Event Management.

**P:** Professional Services é parte dos planos de suporte?
**R:** Não, é contratação à parte, e é da própria AWS.
