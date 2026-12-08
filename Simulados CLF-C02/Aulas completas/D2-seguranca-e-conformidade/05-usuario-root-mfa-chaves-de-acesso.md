# Usuário root, MFA, chaves de acesso e boas práticas de credenciais

> Domínio 2 · Tarefa 2.3 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 36 questões do banco
> Busca: usuário-raiz, usuário root, MFA, autenticação multifator, chave de acesso, access key, rotação de chaves

## Em uma frase
O usuário root é o dono todo-poderoso da conta (nasce com ela); ele deve ter **MFA**, guardado a sete chaves e usado só nas poucas tarefas que exigem root, enquanto o trabalho diário vai para usuários IAM e funções.

## Explicando como se fosse para um amigo
O root é a chave-mestra do prédio, que abre até o cofre e permite vender o imóvel. Você não anda com ela pendurada no pescoço: guarda num cofre, com trava dupla (MFA), e usa só em emergência ou para coisas que nenhuma outra chave faz. No dia a dia você usa uma chave de administrador comum. Se roubarem a comum, você ainda tem a mestra para recuperar. Se roubarem a mestra, é uma bela dor de cabeça.

## Como funciona
**Usuário root**
- Criado **junto com a conta**, acessa com **e-mail e senha** do cadastro.
- Tem acesso **irrestrito** a tudo, e **não dá para limitar por política do IAM** (só por SCP, nas contas membros de uma organização).
- Boas práticas: **ativar MFA**, **não criar chaves de acesso para o root**, **não compartilhar**, **não usar no dia a dia**, criar um usuário administrador.

**Tarefas que só o root faz** (as que mais caem):
- **Fechar a conta AWS.**
- Alterar ou cancelar o **plano de suporte** (o material de estudo e a prova clássica citam isto como tarefa do root; na documentação atual da AWS essa tarefa não consta mais na lista oficial de tarefas exclusivas do root, mas na prova responda root).
- Alterar configurações da conta: e-mail do root, senha do root e chaves de acesso do root (em conta avulsa, fora do Organizations).
- **Ativar o acesso de usuários IAM às informações de Billing** (cobrança).
- Restaurar permissões de um administrador IAM que perdeu acesso (quando o único administrador IAM revogou as próprias permissões).
- Reabrir uma conta fechada (conta avulsa) e outras tarefas pontuais da lista oficial: cadastrar-se no AWS GovCloud (US), registrar-se como vendedor no Marketplace de Instâncias Reservadas do EC2, configurar MFA Delete em bucket S3, editar ou excluir política de bucket S3 (ou de fila SQS) que nega acesso a todos, e recuperar chave do KMS que ficou ingerenciável via Suporte.
- Observação atual: com o AWS Organizations, a conta de gerenciamento fecha contas-membro e altera nome, contato e e-mail delas sem usar o root da conta-membro; e o acesso root centralizado permite remover as credenciais root das contas-membro.

**Não precisam de root:** criar usuário IAM, iniciar instância EC2, criar bucket S3, criar política ou grupo.

**MFA (autenticação multifator)**
- Segunda camada: algo que você **sabe** (senha) + algo que você **tem** (celular, token) ou **é** (biometria).
- Métodos aceitos: **aplicativo autenticador virtual** (Google Authenticator, Microsoft Authenticator), **chaves de segurança FIDO** (passkeys) e **tokens de hardware**. Pergunta de segurança, segunda senha fixa e chave SSH **não** são MFA.
- Vale para o root e para usuários IAM.

**Chaves de acesso (access keys)**
- Par **ID da chave + chave secreta**, usado por **CLI, SDK e API** (acesso programático). Credencial **permanente**.
- Boas práticas: **rotacionar** periodicamente, **nunca embutir no código**, **desativar o que não usa**, preferir **funções do IAM** (credenciais temporárias). Quem lembra do vazamento no GitHub sabe o motivo.

**Outras boas práticas:** política de senha forte, menor privilégio, revisar permissões, usar grupos, monitorar com CloudTrail.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "fechar a conta", "alterar plano de suporte" | **Só o root** |
| "camada extra de proteção no login" | **MFA** |
| "primeira medida ao criar a conta" | **MFA no root + criar usuário admin** |
| "aplicação precisa de acesso sem chave no código" | **Função IAM** |
| "chaves de acesso há mais de 365 dias" | **Rotacionar** (Trusted Advisor aponta isso) |
| "compartilhar a senha do root" | **Errado, sempre** |

## Não confunda com
| Parece, mas não é | Diferença que decide |
|---|---|
| Root x administrador IAM | O admin IAM faz quase tudo, mas não as tarefas exclusivas do root |
| MFA x política de senha | Senha forte não substitui o segundo fator |
| Chave de acesso x senha | Senha: console. Chave de acesso: CLI e API |
| Chave de acesso x par de chaves do EC2 | O par de chaves do EC2 (SSH) é outro assunto: entrar na instância |
| MFA x senha longa | Senha longa continua sendo 1 fator |

## Preço e custo
MFA e IAM não têm custo. Dispositivos de hardware são comprados à parte (se você optar por eles).

## Segurança e responsabilidade compartilhada
**Do cliente:** ligar o MFA, proteger o root, rotacionar chaves. "Implementar MFA para usuários IAM" é resposta clássica de responsabilidade do cliente.

## O que o professor falou
🎓 **Aula 2:** "Não compartilhe o root e não use nem no dia a dia." Recomenda criar um **usuário administrador** e usar esse. Raciocínio dele: se invadirem o admin, você entra pelo root e recupera; se invadirem o root, "vai ficar com uma bela dor de cabeça". Disse que já foi questão do exame dele. Sobre **MFA**: "segundo fator de proteção (app autenticador, digital)", e o Microsoft Authenticator serve. Questão: boa prática de segurança do IAM → **ativar o MFA no login**. Também resolveu a de chaves de acesso não rotacionadas há mais de 365 dias (Trusted Advisor).

## Como a prova cobra
- "Qual tarefa só o usuário-raiz pode fazer?" → **fechar a conta**. Distratores: criar usuário IAM, iniciar EC2, criar bucket.
- "Duas tarefas que exigem root" → **fechar a conta** e **ativar acesso de usuários IAM ao Billing**.
- "Prática recomendada para o root" → **habilitar MFA e usar só nas tarefas que exigem**.
- "Método de MFA compatível" → **aplicativo autenticador virtual**. Pergunta de segurança não vale.
- ⚠️ Pegadinha: "criar chaves de acesso para o root e compartilhar com a equipe". Duplamente errado.

## Para explicar em voz alta (30 a 60 segundos)
"Ao criar a conta, nasce o usuário root, que tem poder total. Eu ligo o MFA nele, não crio chave de acesso, não compartilho e só uso em tarefas que exigem root, como fechar a conta ou mudar o plano de suporte. No dia a dia uso um usuário administrador do IAM. Para programas, prefiro funções, e se usar chaves de acesso, rotaciono e nunca coloco no código."

## Teste-se
**P:** Cite duas tarefas exclusivas do root.
**R:** Fechar a conta e alterar o plano de suporte (ou ativar acesso IAM ao Billing).

**P:** Criar usuário IAM exige root?
**R:** Não.

**P:** Qual é um método de MFA aceito?
**R:** App autenticador virtual, chave FIDO ou token de hardware.

**P:** Primeira medida de segurança em uma conta nova?
**R:** MFA no root e criar um usuário administrador para o dia a dia.

**P:** O que fazer com chaves de acesso antigas?
**R:** Rotacionar e, se possível, trocar por funções.
