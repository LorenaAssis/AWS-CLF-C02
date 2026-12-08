# Checklist de segurança: 15 boas práticas que a prova adora

> Domínio 2 · Tarefas 2.1 a 2.4 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em dezenas de questões do banco (revisão de todo o Domínio 2)
> Busca: boas práticas de segurança, menor privilégio, MFA, rotação de chaves, criptografia, CloudTrail, usuário-raiz

## Em uma frase
Quinze regras simples que resolvem a maior parte das questões de segurança do CLF-C02: na dúvida, a alternativa **mais segura, mais restrita e mais automática** costuma ser a certa.

## Explicando como se fosse para um amigo
É a **lista de conferência antes de sair de casa**: trancou a porta? Desligou o gás? Deixou a chave embaixo do tapete? A prova pergunta de várias formas se você fez essa lista. Quem lembra dos 15 itens abaixo erra pouquíssimo no Domínio 2.

## Como funciona
Cada item vem com a **razão** (para você explicar, não só decorar):

| # | Boa prática | Por quê |
|---|---|---|
| 1 | **Entenda a responsabilidade compartilhada** | AWS: segurança DA nuvem. Você: segurança NA nuvem (dados, acesso, rede) |
| 2 | **Proteja o usuário-raiz com MFA, não crie chaves de acesso para ele e não o use no dia a dia** | Poder total e irrestrito; só para tarefas exclusivas (fechar conta, mudar plano de suporte) |
| 3 | **Crie um usuário administrador do IAM** para o trabalho diário | Se ele cair, o root ainda recupera |
| 4 | **Ative MFA** para root e usuários privilegiados | Senha roubada sozinha não basta |
| 5 | **Menor privilégio** | Só a permissão necessária (S3 Read Only, não Full Access) |
| 6 | **Use grupos** para dar permissões | Uma política no grupo, vários usuários; fácil de revogar |
| 7 | **Use funções (roles) em vez de chaves fixas** para EC2, aplicações e acesso entre contas | Credencial temporária limita o estrago |
| 8 | **Não compartilhe credenciais** e **não coloque chaves no código** | Cada pessoa tem sua identidade, para rastrear |
| 9 | **Rotacione chaves de acesso e senhas**; política de senha forte | Chave antiga é risco (Trusted Advisor e relatório de credenciais apontam) |
| 10 | **Criptografe em repouso (KMS) e em trânsito (TLS/HTTPS)** | Dado roubado ou interceptado fica ilegível |
| 11 | **Guarde segredos no Secrets Manager** com rotação | Senha de banco fora do código |
| 12 | **Habilite o registro: CloudTrail** (ações) **e Config** (configuração) | Rastreabilidade: "não existe anônimo na nuvem" |
| 13 | **Proteja a borda: security groups e NACLs restritos, WAF, Shield** | Só abra o necessário (nunca 0.0.0.0/0 sem motivo) |
| 14 | **Detecte e monitore: GuardDuty, Inspector, Macie, Security Hub, alarmes no CloudWatch** | Descobrir cedo reduz o dano |
| 15 | **Revise periodicamente** permissões, chaves e acessos externos (Access Analyzer, Trusted Advisor, relatório de credenciais) | Permissão esquecida vira brecha |

**Como a prova pensa:** quando há duas alternativas plausíveis, escolha a que **reduz o acesso**, **usa credencial temporária**, **automatiza** ou **registra** a atividade.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "prática recomendada", "melhor prática de segurança" | **MFA, menor privilégio, funções, rotação** |
| "conta nova, primeira medida" | **MFA no root + admin IAM** |
| "acesso sem armazenar chaves" | **Função IAM** |
| "só consultar" | **Política de somente leitura** |
| "rastrear quem fez" | **CloudTrail** |
| "dados protegidos" | **KMS (repouso) e TLS (trânsito)** |
| "senha do banco" | **Secrets Manager** |

## Não confunda com
| Parece boa prática, mas não é | Por que é erro |
|---|---|
| Usar o root para tarefas diárias | Poder demais |
| Compartilhar uma conta IAM entre a equipe | Sem rastreabilidade |
| Chaves de acesso no código | Vazam no repositório |
| Dar AdministratorAccess "por praticidade" | Viola menor privilégio |
| Desativar o MFA "para facilitar" | Abre a porta |
| Confiar só na AWS: "ela cuida de tudo" | Dados e acessos são do cliente |
| Rotação só quando houver incidente | Rotação é periódica |

## Preço e custo
A maioria das boas práticas é gratuita (IAM, MFA virtual, grupos, funções, relatório de credenciais). Os serviços de detecção e criptografia cobram por uso, mas o custo é pequeno perto do dano evitado.

## Segurança e responsabilidade compartilhada
Todas as 15 práticas são **do cliente** (segurança NA nuvem). A AWS fornece as ferramentas; **ligar e configurar** é escolha sua.

## O que o professor falou
🎓 **Aula 2:** as dicas dele que viram este checklist: "responsabilidade compartilhada cai com certeza", **"menor privilégio, MFA e não usar o root são as respostas seguras"**, **grupos não se aninham**, **usuário = credencial permanente, função = temporária**, CloudTrail é "o X9", **Config regional**, **Organizations global**, e **Trusted Advisor só recomenda**. Ele citou o princípio de **tolerância a falhas** (Multi-AZ no RDS) e o alerta de **porta 80 aberta** como exemplos práticos.

## Como a prova cobra
- "Quais são práticas recomendadas de segurança do IAM? (duas)" → **MFA para usuários privilegiados** e **revisar periodicamente as permissões**. Distratores: chaves no código, usuário compartilhado, root diário.
- "Prática recomendada para o usuário-raiz" → **habilitar o MFA e usar só nas tarefas que exigem**.
- "Qual ação aumenta a segurança na AWS?" → **alternar chaves de acesso periodicamente**.
- "Aplicação no EC2 acessa S3 sem chaves no código" → **função do IAM**.
- ⚠️ Pegadinha: alternativas com palavras absolutas ("sempre", "totalmente", "somente a AWS"). Em segurança compartilhada, quase nunca estão certas.

## Para explicar em voz alta (30 a 60 segundos)
"Para segurança na AWS eu penso em cinco blocos. Identidade: MFA, root guardado, menor privilégio, funções em vez de chaves e rotação. Dados: criptografia em repouso e em trânsito, segredos no Secrets Manager. Rede: security groups restritos, WAF e Shield. Visibilidade: CloudTrail, Config, GuardDuty e alarmes. E revisão constante. E sempre lembrando: a AWS cuida da nuvem, eu cuido do que está nela."

## Teste-se
**P:** Qual a primeira medida em uma conta nova?
**R:** MFA no root e criar um usuário administrador.

**P:** Para uma aplicação no EC2 acessar o S3 sem chaves fixas?
**R:** Função (role) do IAM.

**P:** Que serviço registra quem fez cada ação?
**R:** CloudTrail.

**P:** Que prática reduz o estrago se uma credencial vazar?
**R:** Menor privilégio e credenciais temporárias.

**P:** A AWS garante sozinha a segurança dos meus dados?
**R:** Não, a segurança dos dados e do acesso é do cliente.
