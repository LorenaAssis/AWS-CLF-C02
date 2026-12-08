# Pilar Segurança (Security)

> Domínio 1 · Tarefa 1.2 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 3 questões do banco com "pilar Segurança" e em muitas do Domínio 2
> Busca: pilar Segurança, privilégio mínimo, rastreabilidade, base de identidade forte, proteger dados em trânsito e em repouso

## Em uma frase
O pilar Segurança trata de **proteger informações, sistemas e recursos** contra acesso não autorizado e ameaças, com identidade forte, rastreabilidade, proteção em todas as camadas e dados criptografados.

## Explicando como se fosse para um amigo
Pense no prédio de um banco: portaria com crachá (identidade), câmeras que gravam quem entrou (rastreabilidade), portas em vários andares (camadas), cofre com tranca (criptografia) e treinamento para o dia do assalto (preparar-se para eventos). Ninguém tem a chave de tudo: cada pessoa só entra onde precisa (privilégio mínimo).

O problema que resolve: dados vazados, acessos indevidos e ninguém saber quem mexeu em quê.

## Como funciona
Princípios de design:
- **Implementar uma base de identidade forte:** controle de acesso centralizado e **privilégio mínimo** (só as permissões necessárias).
- **Habilitar a rastreabilidade:** registrar, monitorar e auditar ações e mudanças em tempo real.
- **Aplicar segurança em todas as camadas:** rede, computação, aplicação, dados (defesa em profundidade).
- **Automatizar as práticas de segurança:** controles como código, correções automáticas.
- **Proteger os dados em trânsito e em repouso:** criptografia (TLS no tráfego, KMS no armazenamento), classificação dos dados.
- **Manter as pessoas longe dos dados:** reduzir acesso direto, usar automação.
- **Preparar-se para eventos de segurança:** plano de resposta a incidentes e simulações (game days).

Serviços ligados (detalhe no Domínio 2): **AWS IAM** e **IAM Identity Center (antigo AWS SSO)** (identidade e privilégio mínimo), **AWS CloudTrail** (rastreabilidade), **Amazon GuardDuty** (detecção de ameaças), **AWS KMS** (chaves de criptografia), **AWS WAF** e **AWS Shield** (proteção de aplicação e DDoS), **AWS Security Hub** (visão central), **AWS Config** (conformidade de configuração).

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "privilégio mínimo", "base de identidade forte" | Segurança |
| "rastreabilidade", "registrar quem acessou" | Segurança (CloudTrail) |
| "proteger dados em trânsito e em repouso", "criptografia" | Segurança |
| "segurança em todas as camadas" | Segurança |
| "preparar-se para eventos de segurança" | Segurança |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| Segurança x Excelência operacional | Segurança protege; operacional executa e melhora processos. |
| Segurança x Confiabilidade | Segurança: impedir acesso indevido. Confiabilidade: continuar no ar e se recuperar de falha. |
| Pilar Segurança x perspectiva Segurança (CAF) | Pilar = projeto da carga. Perspectiva = adoção pela organização. Veja também: CAF. |
| Pilar Segurança x responsabilidade compartilhada | O pilar é o que **fazer**; o modelo diz **de quem** é cada parte. |

## Preço e custo
O pilar é gratuito; os serviços de segurança cobram conforme o uso (GuardDuty pela análise de eventos, KMS por chaves e requisições, Shield Advanced por assinatura, WAF por regras e requisições) (detalhes de cada um no Domínio 2/4). IAM não tem custo adicional.

## Segurança e responsabilidade compartilhada
**AWS:** segurança **da** nuvem (hardware, instalações, rede global, hipervisor). **Cliente:** segurança **na** nuvem (IAM, privilégio mínimo, criptografia dos dados, regras de rede, patches do SO nas EC2, configuração correta). O pilar descreve boas práticas para a parte do cliente.

## O que o professor falou
🎓 **Aula 1:** objetivo: proteger dados, sistemas e recursos contra acesso não autorizado e ameaças. Princípios que ele listou: **rastreabilidade (CloudTrail)**, automatizar práticas de segurança, proteger dados **em trânsito e em repouso** e preparar-se (game days). Apelidou o CloudTrail de "X9" (ele dedura quem fez o quê) e disse que "não existe anônimo na nuvem". **Aula 2:** responsabilidade compartilhada e WAF estão entre os temas que ele disse que quase certamente caem.

## Como a prova cobra
- Princípio do pilar Segurança que recomenda conceder somente as permissões necessárias → **base de identidade forte com privilégio mínimo**.
- Princípios do pilar (escolha duas) → **habilitar a rastreabilidade** e **proteger os dados em trânsito e em repouso**.
- Equipe registra quem acessou cada recurso e criptografa dados armazenados e em rede → **Segurança**.
- Pegadinha: "garantir que nenhuma falha aconteça" e "manter permissões amplas para facilitar" são distratores.

## Para explicar em voz alta (30 a 60 segundos)
"O pilar Segurança é proteger meus dados e sistemas. Os princípios: ter uma identidade forte e dar só as permissões necessárias, o privilégio mínimo; registrar tudo que acontece, a rastreabilidade; proteger em todas as camadas; automatizar; criptografar os dados em trânsito e em repouso; e me preparar para incidentes. Na AWS isso passa por IAM, CloudTrail, KMS e GuardDuty. E lembrando: a AWS protege a nuvem, mas eu protego o que coloco nela."

## Teste-se
**P:** O que significa privilégio mínimo? / **R:** Dar a usuários e sistemas somente as permissões necessárias.
**P:** Qual princípio liga ao CloudTrail? / **R:** Habilitar a rastreabilidade.
**P:** Dados em trânsito e em repouso: o que fazer? / **R:** Protegê-los com criptografia.
**P:** Quem cuida dos patches de uma EC2: AWS ou cliente? / **R:** O cliente (segurança na nuvem).
**P:** Qual serviço detecta ameaças continuamente? / **R:** Amazon GuardDuty.
