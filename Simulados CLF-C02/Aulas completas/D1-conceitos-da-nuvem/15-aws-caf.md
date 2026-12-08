# AWS Cloud Adoption Framework (AWS CAF): 6 perspectivas, capacidades e fases

> Domínio 1 · Tarefa 1.3 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 27 questões do banco (a contagem do briefing era ~50; a busca por "CAF" e "Cloud Adoption Framework" achou 27 distintas)
> Busca: CAF, Cloud Adoption Framework, perspectiva, Negócios, Pessoas, Governança, Plataforma, Segurança, Operações, Envision, Align, Launch, Scale

## Em uma frase
O **AWS CAF** é um conjunto de boas práticas e orientações da AWS para ajudar uma **organização** a desenvolver e executar uma **estratégia eficaz de adoção da nuvem**, organizada em **6 perspectivas** que levam a resultados de negócio.

## Explicando como se fosse para um amigo
Pense numa empresa que vai se mudar para outro país. Não basta alugar a casa nova: é preciso alinhar o plano de negócio, treinar a equipe no idioma, definir regras e orçamento, montar a estrutura, proteger tudo e ter quem cuide do dia a dia. O CAF é esse roteiro de mudança, dividido por "olhares" (perspectivas), cada um com responsáveis diferentes.

O problema que resolve: empresa que "foi para a nuvem" sem estratégia, fatura cara no fim do mês, equipe sem preparo e volta para o data center (história real que um aluno contou ao professor).

## Como funciona
**Seis perspectivas** (as três primeiras são de negócio, as três últimas técnicas):

| Perspectiva | Foco | Capacidades típicas (exemplos) |
|---|---|---|
| **Negócios** (Business) | Alinhar a nuvem ao negócio, gerar valor e receita | Gestão de estratégia, de portfólio, de produto, de inovação; **monetização de dados**; insights de negócio |
| **Pessoas** (People) | Ponte entre tecnologia e negócios; cultura e habilidades | **Fluência na nuvem**, evolução da cultura, **desenho** e **alinhamento organizacional**, transformação da força de trabalho, liderança transformacional |
| **Governança** (Governance) | Gerir riscos, priorizar iniciativas e medir benefícios | **Gestão de riscos**, **gestão financeira na nuvem**, gerenciamento de programas e projetos, de portfólio de aplicativos, de benefícios, governança e curadoria de dados |
| **Plataforma** (Platform) | Construir e operar a plataforma técnica | Arquitetura de plataforma e de dados, **engenharia de dados**, **CI/CD**, desenvolvimento moderno de aplicações, provisionamento e orquestração |
| **Segurança** (Security) | Proteger dados e cargas de trabalho | Governança e garantia de segurança, **gestão de identidade e acesso**, **detecção de ameaças**, gestão de vulnerabilidades, **proteção de infraestrutura**, proteção de dados, **resposta a incidentes** |
| **Operações** (Operations) | Operar e monitorar para atingir o nível de serviço | Observabilidade, **gerenciamento de configuração e de patches**, gestão de incidentes, de mudanças e liberações, de desempenho e capacidade, disponibilidade e continuidade |

(Listas conforme a versão 3.0 do CAF, que segue como a mais recente: 6 perspectivas e 47 capacidades.)

**Quatro resultados de negócio** que a adoção busca: reduzir riscos de negócio, melhorar o desempenho ambiental, social e de governança (ESG), **crescer a receita** e **aumentar a eficiência operacional**. Eles não são perspectivas.

**Fases da jornada de transformação (4):** **Visualizar** (Envision: mostrar como a nuvem acelera resultados), **Alinhar** (Align: identificar lacunas de capacidade nas perspectivas e criar o plano), **Iniciar** (Launch: pilotos e primeiros resultados reais) e **Escalar** (Scale: expandir para o negócio todo).

**Ferramentas:** a AWS oferece avaliações (por exemplo, o AWS Cloud Readiness Assessment, que mede a prontidão nas 47 capacidades do CAF).

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "estratégia de adoção da nuvem", "melhores práticas para a adoção" | AWS CAF |
| "treinamento, mudança cultural, habilidades, fluência na nuvem" | Perspectiva **Pessoas** |
| "alinhar investimentos ao negócio, receita, monetização de dados" | Perspectiva **Negócios** |
| "gerenciar riscos, programas, finanças da nuvem" | Perspectiva **Governança** |
| "CI/CD, engenharia de dados, arquitetura de dados" | Perspectiva **Plataforma** |
| "detecção de ameaças, resposta a incidentes, proteção de infraestrutura" | Perspectiva **Segurança** |
| "gerenciamento de patches e de configuração, monitorar desempenho do serviço" | Perspectiva **Operações** |
| "identificar lacunas de capacidade" | Fase **Alinhar** |
| "demonstrar como a nuvem acelera resultados" | Fase **Visualizar** |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| CAF x Well-Architected | CAF: **adoção** pela organização (perspectivas, resultados). Well-Architected: **projeto de uma carga de trabalho** (pilares). |
| Perspectivas x pilares | Perspectiva Segurança e pilar Segurança existem nos dois, mas Negócios, Pessoas, Governança, Plataforma e Operações só existem no CAF. Sustentabilidade, Confiabilidade etc. **não** são perspectivas. |
| Governança x Negócios | Governança: riscos, projetos, benefícios e finanças. Negócios: valor, receita, produto e inovação. |
| Pessoas x Operações | Pessoas: cultura e habilidades. Operações: patches, configuração, monitoramento. |
| Resultados x perspectivas | Receita, risco, ESG e eficiência são **resultados**, não perspectivas. |
| CAF x 7 Rs | CAF é o plano de adoção; os 7 Rs são o destino de cada aplicação. Veja também: Estratégias de migração. |

## Preço e custo
O framework é gratuito, uma orientação. O custo está nos recursos e nos serviços de consultoria que a empresa contratar.

## Segurança e responsabilidade compartilhada
A perspectiva Segurança do CAF aborda governança de segurança e controles, mas a execução técnica segue o modelo de responsabilidade compartilhada: AWS cuida da segurança **da** nuvem; a organização, da segurança **na** nuvem.

## O que o professor falou
🎓 **Aula 1:** CAF é o conjunto de boas práticas para desenvolver e executar uma estratégia eficaz de adoção; palavra-chave: **estratégia eficaz de adoção**. Seis perspectivas: Negócios, Pessoas, Governança, Plataforma, Segurança e Operações. Para a prova: saber a perspectiva e o que a compõe. Contou a história do aluno cuja empresa saiu da AWS por custos altos e falta de conhecimento. **Aula 2:** colocou o CAF entre os temas com "quase 100% de chance" de cair, junto com WAF e responsabilidade compartilhada, e prometeu material com links de Well-Architected e CAF.

## Como a prova cobra
- Perspectiva que alinha investimentos ao negócio e gera valor e receita → **Negócios**.
- Equipes sem habilidades, treinamento e mudança cultural → **Pessoas**.
- Gerenciar riscos, priorizar iniciativas e medir benefícios → **Governança**.
- Gerenciamento de configuração e de patches → **Operações**; detecção de ameaças e resposta a incidentes → **Segurança**; CI/CD e engenharia de dados → **Plataforma**.
- Fase que identifica lacunas de capacidade → **Alinhar**; demonstrar valor → **Visualizar**.
- Pegadinha: o banco tem uma questão (1º Simulado) que marca "Eficiência de desempenho" como "perspectiva do CAF"; isso mistura pilar com perspectiva; a resposta tecnicamente correta nesse enunciado (Governança, Sustentabilidade, Confiabilidade, Eficiência de desempenho) é **Governança**, a única perspectiva do CAF. Outra cópia da mesma questão no banco já marca Governança.

## Para explicar em voz alta (30 a 60 segundos)
"O CAF é o guia da AWS para a empresa adotar a nuvem com estratégia. Ele tem seis perspectivas: Negócios, Pessoas, Governança, Plataforma, Segurança e Operações. As três primeiras olham o lado de negócio e as três últimas o lado técnico. Em cada uma há capacidades, por exemplo, fluência na nuvem em Pessoas e patches em Operações. E há quatro fases: visualizar, alinhar, iniciar e escalar. Não confunda com o Well-Architected, que desenha uma aplicação."

## Teste-se
**P:** Quais são as 6 perspectivas do CAF? / **R:** Negócios, Pessoas, Governança, Plataforma, Segurança e Operações.
**P:** Qual perspectiva trata de treinamento e cultura? / **R:** Pessoas.
**P:** Qual fase identifica lacunas de capacidade? / **R:** Alinhar.
**P:** Receita e ESG são perspectivas? / **R:** Não, são resultados de negócio.
**P:** CAF ou Well-Architected para "estratégia de adoção"? / **R:** CAF.
