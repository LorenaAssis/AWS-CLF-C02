# Modelos de implantação: nuvem pública, privada, híbrida, on-premises e multicloud

> Domínio 1 · Tarefa 1.1 · Prioridade: ⭐⭐ (cai bastante) · Aparece em 9 questões do banco (nuvem híbrida em 4; privada e multicloud não aparecem nominalmente)
> Busca: nuvem híbrida, nuvem pública, on-premises, híbrida, Outposts, Storage Gateway, Direct Connect

## Em uma frase
Modelo de implantação diz **onde a infraestrutura roda e de quem ela é**: toda na nuvem (pública), toda no seu prédio (on-premises ou nuvem privada), ou uma mistura conectada (híbrida).

## Explicando como se fosse para um amigo
Pense em onde você guarda e prepara sua comida:
- **Nuvem pública:** você come em restaurantes. Cozinha, fogão e limpeza são de terceiros, você paga pelo prato.
- **On-premises (nuvem privada):** você cozinha em casa. Tudo é seu: fogão, geladeira, conta de gás.
- **Híbrida:** você cozinha em casa o que é delicado e pede delivery para o resto, e os dois conversam.
- **Multicloud:** você usa mais de um restaurante (AWS e outro provedor).

O problema que isso resolve: nem toda empresa pode ou quer mover tudo de uma vez, por regra, custo ou prazo.

## Como funciona
- **Nuvem pública (Nuvem AWS):** todos os recursos rodam no provedor e são acessados pela internet. Sem hardware seu. É o foco do exame.
- **On-premises:** infraestrutura em data center próprio da empresa, comprada e operada por ela (CapEx).
- **Nuvem privada:** infraestrutura de nuvem dedicada a uma só organização, normalmente no próprio data center (ex.: virtualização com autosserviço). Na prova, tende a aparecer como "on-premises".
- **Nuvem híbrida:** parte on-premises e parte na nuvem, **conectadas** (por VPN ou AWS Direct Connect). Serviços que ajudam: AWS Outposts, AWS Storage Gateway, AWS Direct Connect.
- **Multicloud:** uso de mais de um provedor de nuvem pública ao mesmo tempo. A AWS não o promove como modelo próprio, mas ele existe no mundo real.
- Motivos comuns para híbrido: exigência regulatória (dados no local), latência local, aproveitar investimento já feito, migração gradual.

| Modelo | Onde roda | Quem paga o hardware |
|---|---|---|
| Nuvem pública | Data centers do provedor | Provedor (você paga pelo uso) |
| On-premises / privada | Seu data center | Você (CapEx) |
| Híbrida | Os dois, conectados | Cada parte, de quem é |
| Multicloud | Vários provedores públicos | Cada provedor |

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "parte no data center e parte na AWS, conectados" | nuvem híbrida |
| "prontuários locais por exigência regulatória, portal na AWS" | nuvem híbrida |
| "tudo na AWS, sem servidores próprios" | nuvem pública |
| "executar serviços e APIs da AWS no meu data center" | AWS Outposts (híbrido) |
| "armazenamento local com acesso à nuvem, com cache" | AWS Storage Gateway (híbrido) |
| "conexão dedicada entre o data center e a AWS" | AWS Direct Connect |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| Nuvem híbrida x Multi-Região | Híbrida mistura **local + nuvem**. Multi-Região usa várias **Regiões da AWS**, tudo na nuvem. |
| Nuvem híbrida x multicloud | Híbrida: on-premises + nuvem. Multicloud: dois ou mais provedores de nuvem. |
| Nuvem privada x nuvem pública | Privada é só de uma organização; pública é compartilhada em escala, com isolamento entre clientes. |
| Nuvem pública x "internet pública" | Nuvem pública não significa dados expostos: acesso é controlado por IAM, VPC e criptografia. |

## Preço e custo
Pública: custo variável pelo uso (OpEx). On-premises: custo fixo antecipado (CapEx) mais energia, espaço e equipe. Híbrida: soma dos dois, mais o custo de conexão (VPN, Direct Connect). Veja também: CapEx x OpEx, economia de escala e TCO.

## Segurança e responsabilidade compartilhada
Na nuvem pública, a AWS cuida da segurança **da** nuvem e o cliente da segurança **na** nuvem. Na parte on-premises do híbrido, a empresa cuida de **tudo**, inclusive do prédio e do hardware. Com Outposts, a AWS cuida do hardware e do serviço, e o cliente cuida do local físico (energia, refrigeração, rede, acesso ao espaço), segundo a documentação do Outposts.

## O que o professor falou
Não aparece nas aulas 1, 2 e 4 como tópico próprio.

## Como a prova cobra
- Parte da carga no data center e parte na AWS, conectados → **Nuvem híbrida**. Distrator: Multi-Região.
- Hospital mantém prontuários em servidores locais por regra e hospeda o portal de agendamento na AWS → **Nuvem híbrida**. Distrator: "100% nuvem pública".
- Executar serviços AWS e APIs no próprio data center por latência local → **AWS Outposts** (modelo híbrido).
- Pegadinha: Storage Gateway aparece como "serviço de armazenamento em nuvem híbrida".

## Para explicar em voz alta (30 a 60 segundos)
"Modelo de implantação é onde a minha infraestrutura mora. Na nuvem pública tudo roda no provedor, como a AWS, e eu pago pelo uso. On-premises é no meu próprio data center, com hardware meu. Híbrida é a mistura: parte aqui e parte na nuvem, conectadas, normalmente porque uma regra obriga a manter alguns dados no local, ou porque estou migrando aos poucos. Multicloud é usar mais de um provedor de nuvem. O que mais cai na prova é a híbrida."

## Teste-se
**P:** Parte da carga fica no data center e parte na AWS, conectadas. Qual o modelo? / **R:** Nuvem híbrida.
**P:** Que serviço executa infraestrutura AWS dentro do meu data center? / **R:** AWS Outposts.
**P:** Multicloud é o mesmo que híbrida? / **R:** Não. Multicloud usa vários provedores de nuvem; híbrida mistura local e nuvem.
**P:** Dê um motivo para manter parte dos dados on-premises. / **R:** Exigência regulatória, latência local ou investimento já feito.
