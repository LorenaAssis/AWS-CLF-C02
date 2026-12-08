# Políticas do IAM: JSON, menor privilégio e política baseada em identidade x em recurso

> Domínio 2 · Tarefa 2.3 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 11 questões do banco
> Busca: política do IAM, JSON, menor privilégio, Allow, Deny, S3 Read Only, política gerenciada, política inline

## Em uma frase
Uma política do IAM é um documento **JSON** que diz quem pode (ou não) fazer quais ações em quais recursos, e a regra de ouro é dar **só o necessário** (menor privilégio).

## Explicando como se fosse para um amigo
Imagine o regulamento do condomínio escrito em um papel: "o morador do 201 PODE usar a piscina, NÃO PODE entrar na casa de máquinas". A política é esse papel. Você cola o papel no crachá de alguém (ou do grupo) e a portaria passa a obedecer.

O menor privilégio é o bom senso do síndico: o porteiro não precisa da chave do cofre. Se o crachá dele for roubado, o prejuízo é pequeno.

## Como funciona
Uma política é um JSON com **declarações (statements)**. Os campos que a prova cita:

| Campo | Significa | Exemplo |
|---|---|---|
| **Effect** | `Allow` (permite) ou `Deny` (nega) | `"Effect": "Allow"` |
| **Action** | A ação liberada ou barrada | `"s3:GetObject"` (ler objeto) |
| **Resource** | Onde a ação vale | Um bucket ou objeto, identificado por ARN |
| **Principal** | **Quem** recebe a permissão. Aparece só em políticas **baseadas em recurso** | Uma conta, usuário ou função |
| **Condition** | Regra extra (opcional): horário, IP de origem, MFA ativo | "só se MFA estiver ligado" |

Regras de avaliação:
- Tudo começa **negado por padrão**.
- Um **Allow** libera.
- Um **Deny explícito sempre vence** qualquer Allow.

**Tipos de política:**

| Tipo | Onde fica | Uso |
|---|---|---|
| **Baseada em identidade** | Anexada a usuário, grupo ou função | "Esta pessoa pode fazer X" |
| **Baseada em recurso** | Anexada ao recurso (ex.: política de bucket do S3) | "Este recurso aceita acesso de Y". Tem `Principal` |
| **SCP** (Organizations) | Em conta ou OU | Limite máximo de permissão. Veja também: AWS Organizations |

**Gerenciada x inline:**
- **Gerenciada pela AWS:** pronta e mantida pela AWS (ex.: `AmazonS3ReadOnlyAccess`, `AmazonS3FullAccess`, `AdministratorAccess`).
- **Gerenciada pelo cliente:** você escreve e reutiliza em vários lugares.
- **Inline:** embutida em uma única identidade (menos reutilizável).

**Menor privilégio:** conceder apenas as permissões para a tarefa. Revise de tempos em tempos e remova o que não é usado. Para isso ajudam o IAM Access Analyzer e o relatório de credenciais (veja o tópico 31).

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "formato das políticas", "documento" | **JSON** |
| "somente consultar/ler objetos no S3" | **AmazonS3ReadOnlyAccess** (menor privilégio) |
| "apenas as permissões necessárias" | **Princípio do menor privilégio** |
| "negar", "bloquear explicitamente" | **Deny** (vence o Allow) |
| "permissão anexada ao bucket" | **Política baseada em recurso** |
| "limitar o que as contas da empresa podem fazer" | **SCP** do Organizations |

## Não confunda com
| Parece, mas não é | Diferença que decide |
|---|---|
| Política de identidade x de recurso | Identidade: "o que esta pessoa pode". Recurso: "quem pode usar este recurso" (tem Principal) |
| Política do IAM x SCP | A política concede permissão. A SCP só **limita** o máximo possível, não concede nada sozinha |
| Allow x Deny | Deny explícito sempre vence |
| Política x função | Política é o documento de permissões. Função é uma identidade que usa políticas |
| Menor privilégio x acesso de administrador | Administrador dá poder demais para tarefa pequena |

## Preço e custo
Sem custo, como todo o IAM.

## Segurança e responsabilidade compartilhada
Escrever, revisar e manter as políticas é **do cliente**. Políticas amplas demais (`"Action": "*"`, `"Resource": "*"`) são a causa clássica de incidentes.

## O que o professor falou
🎓 **Aula 2:** políticas são "documentos em formato JSON" com **Effect** (Allow/Deny), **Action** e **Resource**. Exemplo dele: a ação de ver um budget com Allow, e ao trocar para Deny o acesso é negado. Sobre menor privilégio: Bruno (infra) tem acesso total ao EC2, João (desenvolvimento) ao S3; nenhum deve ter acesso ao serviço do outro, pois se roubarem a senha o estrago é limitado. Questão que ele fez: analista que só lê objetos no S3 → **S3 Read Only**, e não Full Access.

## Como a prova cobra
- "Em que formato são escritas as políticas do IAM?" → **JSON** (distratores: CSV, PowerShell).
- "O que significa menor privilégio?" → **conceder só as permissões necessárias para a tarefa**. Distratores: admin para todos, usuário compartilhado, root no dia a dia.
- "Analista só precisa ler no S3" → **AmazonS3ReadOnlyAccess**. Distratores: Full Access, AdministratorAccess, root.
- "Qual ação aumenta a segurança?" → **alternar chaves de acesso periodicamente**.
- ⚠️ Pegadinha: escolher a política "mais fácil" (administrador) em vez da mínima.

## Para explicar em voz alta (30 a 60 segundos)
"Política do IAM é um documento JSON que diz o efeito, que é permitir ou negar, a ação e o recurso. Anexo a um usuário, grupo ou função. O princípio do menor privilégio manda dar só o que a pessoa precisa: se ela só lê arquivos no S3, ganha a política de leitura, não a de administrador. E se houver um Deny explícito, ele sempre ganha de qualquer Allow."

## Teste-se
**P:** Quais os três campos principais de uma política segundo o professor?
**R:** Effect, Action e Resource.

**P:** Allow e Deny entram em conflito. Quem vence?
**R:** O Deny explícito.

**P:** Qual campo aparece só em política baseada em recurso?
**R:** Principal.

**P:** Analista só lê no S3. Qual política?
**R:** AmazonS3ReadOnlyAccess.

**P:** Qual a diferença entre política de identidade e de recurso?
**R:** Identidade vai na pessoa/grupo/função; recurso vai no recurso (ex.: bucket) e diz quem pode usá-lo.
