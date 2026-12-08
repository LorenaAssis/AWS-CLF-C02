# AWS Trusted Advisor e AWS Health Dashboard (antigo Personal Health Dashboard)

> Domínio 2 · Tarefa 2.4 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 62 questões do banco (Trusted Advisor 57, Health Dashboard 16, com sobreposição)
> Busca: AWS Trusted Advisor, recomendações, AWS Health Dashboard, Personal Health Dashboard, eventos de serviço

## Em uma frase
O **Trusted Advisor** é o conselheiro que **só recomenda** melhorias na sua conta (custo, desempenho, segurança, tolerância a falhas, limites); o **Health Dashboard** avisa sobre **eventos e problemas dos serviços AWS que afetam você**.

## Explicando como se fosse para um amigo
**Trusted Advisor** é o consultor que passa pela empresa com uma prancheta e diz: "essa máquina está ligada há 3 meses sem uso, está custando; essa porta está aberta demais; esse banco não tem reserva". Ele **não age**, só bate no seu ombro. O **Health Dashboard** é o **aviso da concessionária de energia**: "haverá instabilidade na sua região nesta tarde", personalizado para os serviços que **você** usa.

## Como funciona
**AWS Trusted Advisor**
- Faz **verificações automáticas** na conta e gera **recomendações** em categorias:

| Categoria | Exemplo |
|---|---|
| **Otimização de custos** | Instância EC2 ociosa há meses |
| **Desempenho** | Tipo de instância pequeno demais |
| **Segurança** | **Porta 80 aberta** em security group, **chave de acesso do IAM sem rotação**, MFA no root ausente, bucket S3 público |
| **Tolerância a falhas** | Banco **RDS em apenas uma AZ** (recomenda Multi-AZ) |
| **Limites de serviço** | Perto do limite de instâncias EC2 (service quotas) |
| **Excelência operacional** | Categoria mais recente (o professor citou 6 categorias e hoje são mesmo 6) |

- Hoje o Trusted Advisor tem **6 categorias**: otimização de custos, desempenho, segurança, tolerância a falhas (a documentação atual chama de "resiliência"), limites de serviço (cotas) e excelência operacional. O **guia do exame CLF-C02 lista 5** (sem excelência operacional): custo, desempenho, segurança, tolerância a falhas e limites de serviço. Na prova, responda com as 5; se a questão trouxer a excelência operacional, ela existe na realidade atual.
- **Só recomenda**, não corrige sozinho e **não guarda histórico** de configuração.
- **O que você vê depende do plano de suporte:** **Basic e Developer** têm um conjunto **limitado** de verificações (principais de segurança e limites); **Business, Enterprise On-Ramp e Enterprise** têm **todas as verificações**, e acesso via API. (A AWS também lançou planos novos, hoje listados na página oficial: Basic, Business Support+, Enterprise Support e Unified Operations; a data de lançamento e a de descontinuação dos antigos não constam na página, mantidas como "não achei na página oficial". A prova atual cobra os clássicos.)
- Acessa-se pelo console do Trusted Advisor.

**AWS Health Dashboard** (nome antigo: **Personal Health Dashboard**)
- Mostra o **estado dos serviços da AWS** e, na visão **da sua conta**, **eventos que afetam os seus recursos** (degradação, manutenção programada, falhas), com orientação.
- Dá **alertas** e pode integrar com o **EventBridge** para automatizar ações.
- Também existe a visão **pública** do estado dos serviços por região.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "recomendações de melhores práticas em custo, desempenho, segurança, tolerância a falhas" | **Trusted Advisor** |
| "security group com acesso irrestrito", "chave de acesso não rotacionada" | **Trusted Advisor** |
| "verificações completas pelo menor custo" | **Trusted Advisor + plano Business** |
| "alerta sobre eventos AWS que afetam **seus** recursos", "degradação do serviço" | **AWS Health Dashboard** |
| "manutenção programada que afeta a conta" | **Health Dashboard** |
| "disponibilidade e operações dos serviços AWS" | **Health Dashboard** |

## Não confunda com
| Parece, mas não é | Diferença que decide |
|---|---|
| Trusted Advisor x Config | Config guarda histórico e avalia regras. Trusted Advisor só aconselha |
| Trusted Advisor x Inspector | Inspector: vulnerabilidades técnicas. Trusted Advisor: boas práticas gerais |
| Trusted Advisor x Security Hub | Security Hub: só segurança, com padrões e agregação |
| Trusted Advisor x Health Dashboard | Trusted Advisor: **melhorias na sua conta**. Health: **eventos da AWS** que afetam você |
| Trusted Advisor x Compute Optimizer | Compute Optimizer recomenda tamanho de recursos |
| Trusted Advisor x Cost Explorer | Cost Explorer analisa gastos passados e projeções |

## Preço e custo
O Trusted Advisor tem versão **gratuita limitada** (Basic e Developer) e **completa** nos planos **Business, Enterprise On-Ramp e Enterprise**. O **Health Dashboard** é **gratuito** para todos.

## Segurança e responsabilidade compartilhada
A AWS entrega as verificações e os avisos. O **cliente** lê as recomendações e **corrige** (fechar a porta, rotacionar a chave).

## O que o professor falou
🎓 **Aula 1, 2 e 4:** "o nosso conselheiro": **só recomenda, não faz nada sozinho** ("bate no seu ombro"). Aconselha em categorias, com exemplos: máquina parada há 3 meses (custo), T2 micro (desempenho), **porta 80 aberta** (segurança), **RDS single-AZ** (tolerância a falhas), limite de EC2 (limites) e **excelência operacional** ("a mais recente"). **O que mostra depende do plano de suporte**: planos mais caros, mais verificações; um aluno disse que **caíram perguntas** sobre isso. **Aula 4:** tabela de planos, **Trusted Advisor limitado no Basic e Developer, completo do Business em diante**; a pergunta "Trusted Advisor completo pelo menor custo" → **Business**. Questão (aula 2): chaves de acesso do IAM com mais de 365 dias sem rotação (a recomendação correta é rotacionar as chaves; o Trusted Advisor sinaliza chaves de acesso do IAM sem rotação há mais de 90 dias).

## Como a prova cobra
- "Ferramenta que inspeciona o ambiente e dá recomendações em custo, desempenho, segurança e tolerância a falhas" → **Trusted Advisor**. Distratores: Health Dashboard, Config, CloudTrail.
- "Compara a conta com práticas recomendadas, incluindo grupos de segurança com acesso irrestrito" → **Trusted Advisor**.
- "Alertas sobre eventos do serviço AWS, como degradação, que afetam recursos que ela utiliza" → **AWS Health Dashboard**.
- "Informar sobre a disponibilidade e as operações dos serviços AWS" → **Health Dashboard**.
- ⚠️ Pegadinha: no banco há uma questão com "monitorar grupos de segurança mal configurados" cujo gabarito marca **GuardDuty**; o conteúdo oficial aponta para o Trusted Advisor (verificação de security groups com acesso irrestrito). O próprio banco tem cópias da mesma questão (E12-65, E15-65) marcando Trusted Advisor; a resposta tecnicamente correta é Trusted Advisor, e o gabarito GuardDuty (E11-10) é erro do banco. Esse gabarito já foi corrigido no seu banco de questões.

## Para explicar em voz alta (30 a 60 segundos)
"O Trusted Advisor é o conselheiro da minha conta: varre e recomenda em custo, desempenho, segurança, tolerância a falhas e limites. Só aconselha, não faz nada sozinho. O que ele mostra depende do plano de suporte: básico e Developer têm poucas verificações, do Business em diante tem todas. Já o Health Dashboard, antigo Personal Health Dashboard, me avisa de problemas da própria AWS que afetam os recursos que eu uso."

## Teste-se
**P:** O Trusted Advisor corrige os problemas sozinho?
**R:** Não, só recomenda.

**P:** Qual plano libera todas as verificações pelo menor custo?
**R:** Business.

**P:** Cite exemplos de verificação de segurança.
**R:** Porta aberta em security group, chave de acesso sem rotação, MFA do root ausente.

**P:** Qual era o antigo nome do AWS Health Dashboard?
**R:** Personal Health Dashboard.

**P:** Eventos da AWS que afetam os meus recursos: qual serviço?
**R:** AWS Health Dashboard.
