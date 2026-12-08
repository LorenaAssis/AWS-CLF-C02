# S3: segurança (acesso público, bucket policy, ACL, URL pré-assinada, criptografia, Object Lock)

> Domínio 3 · Tarefa 3.6 (e 2.4) · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 9 questões do banco
> Busca: bucket policy, política de bucket, ACL, Block Public Access, URL pré-assinada, presigned URL, SSE-S3, SSE-KMS, Object Lock, MFA Delete

## Em uma frase
No S3 tudo começa **bloqueado**; o cliente libera o acesso com políticas, protege os dados com criptografia e pode torná-los imutáveis com Object Lock.

## Explicando como se fosse para um amigo
Seu bucket é um cofre. Ao criar, a porta vem **trancada para todo mundo**. Você escolhe quem recebe chave (políticas e IAM), pode dar uma **senha de visitante que vale por 1 hora** (URL pré-assinada), guarda o conteúdo dentro de **caixas lacradas** (criptografia) e, para documentos de auditoria, usa uma fita que impede qualquer um, até você, de rasgar o papel por um tempo (Object Lock).

## Como funciona
| Recurso | O que faz |
|---|---|
| **S3 Block Public Access** | Trava de segurança, por bucket ou por conta, que **impede acesso público** mesmo que alguém configure errado uma política ou ACL. Vem **ativado** em buckets novos. |
| **IAM (políticas de usuário/função)** | Dá permissão a **identidades** da conta (ex.: "S3 Read Only"). |
| **Bucket policy** (política de bucket) | Política de recurso (JSON) **no bucket**: permite ou nega acesso a contas, usuários, IPs, ou só HTTPS. Boa para **acesso entre contas** e regras amplas. |
| **ACL** (lista de controle de acesso) | Mecanismo **antigo**, por objeto ou bucket. A AWS recomenda **desativar** (ACLs desabilitadas, "Bucket owner enforced") e usar políticas. |
| **URL pré-assinada** (presigned URL) | Link **temporário** que dá acesso a um objeto privado a quem não tem credencial. Você define a **validade**. |
| **Criptografia em repouso** | **SSE-S3** (chaves gerenciadas pelo S3, padrão e automática em objetos novos), **SSE-KMS** (chaves no AWS KMS, com trilha de auditoria e controle), **SSE-C** (chave fornecida pelo cliente). Também **criptografia no cliente** (client-side). |
| **Criptografia em trânsito** | HTTPS/TLS. ⚠️ TLS/SSL protegem o trânsito, não o repouso. |
| **S3 Object Lock** | Modelo **WORM** (grava uma vez, lê várias): impede apagar ou sobrescrever por um período (modo **Governance** ou **Compliance**) ou indefinidamente (**Legal Hold**). Exige versionamento. |
| **MFA Delete** | Exige MFA para apagar versões ou desativar versionamento. |
| **Access Analyzer for S3** | Mostra quais buckets têm acesso público ou compartilhado. |

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "criptografar objetos em repouso, chaves controladas por ela no KMS" | SSE-KMS |
| "SSE" ou "criptografia do lado do servidor" | SSE-S3 ou SSE-KMS |
| "acesso temporário a um objeto privado" | URL pré-assinada |
| "impedir acesso público a qualquer custo" | Block Public Access |
| "WORM", "não pode ser apagado por X anos", retenção legal | S3 Object Lock |
| "revisar buckets com ACLs e políticas de bucket" | Access Analyzer for S3 |
| "dados de classificação, PII no S3" | Amazon Macie (tópico de segurança, D2) |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| **Bucket policy** x **IAM policy** | A de bucket fica **no recurso**; a de IAM fica **na identidade**. |
| **Criptografia em repouso** x **em trânsito** | Repouso: SSE, KMS, EBS criptografado. Trânsito: HTTPS, TLS, VPN. |
| **Versionamento** x **Object Lock** | Versionamento guarda versões (ainda dá para apagar); Object Lock **impede** a exclusão por um período. |
| **SSE-S3** x **SSE-KMS** | S3 cuida da chave x você controla a chave no KMS, com auditoria. |

## Preço e custo
- Block Public Access, bucket policy, ACL e SSE-S3: **sem custo extra**.
- SSE-KMS: cobra o uso do **KMS** (chaves e requisições).
- Object Lock: sem taxa própria, mas o armazenamento das versões retidas é cobrado.

## Segurança e responsabilidade compartilhada
- **AWS**: segurança **da** nuvem (infraestrutura física, rede, hardware do S3).
- **Cliente**: segurança **na** nuvem: política de bucket, ACL, bloqueio de acesso público, escolha de criptografia, classificação dos dados, versionamento.
- Pegadinha de enunciado: "criptografar os dados armazenados nos buckets" é do **cliente**.

## O que o professor falou
- 🎓 **Aula 4**: ao criar um bucket, **tudo é bloqueado por padrão**; dá para configurar permissões e usar **URL pré-assinada** (define por quanto tempo vale). Ele ficou em dúvida na questão de "rastrear tags, buckets e prefixos" e chutou ACL; a resposta tecnicamente correta é o S3 Storage Lens, que dá visibilidade de uso e atividade por conta, Região, bucket e prefixo; ACL só controla acesso.
- 🎓 **Aula 2**: política de bucket e ciclo de vida são tarefa **do cliente**. Também usou "analista só lê objetos no S3 → **menor privilégio** → S3 Read Only".
- 🎓 **Aula 1**: o Glacier "tem criptografia".

## Como a prova cobra
- Criptografar objetos em repouso com chaves no KMS → **SSE-KMS** (distratores: versionamento, ACL privada, MFA Delete).
- "Quais tipos de criptografia protegem objetos em repouso no S3? (duas)" → **SSE-S3 e SSE-KMS** (distratores: SSL, TLS, TDE).
- Exemplos de criptografia em repouso (duas) → **volumes EBS criptografados** e **objetos S3 com SSE** (distratores: HTTPS, VPN, TLS).
- Revisar todos os buckets com ACLs e políticas no console → **Access Analyzer for S3** (distrator: Storage Lens).

## Para explicar em voz alta (30 a 60 segundos)
"No S3 o bucket nasce fechado. Eu libero o acesso por política de bucket ou IAM, e uso o bloqueio de acesso público como trava extra. Para dar um link temporário a alguém de fora, uso uma URL pré-assinada. Os dados ficam criptografados em repouso com SSE-S3 ou SSE-KMS, e em trânsito com HTTPS. Se preciso garantir que ninguém apague por um tempo, uso Object Lock. A AWS cuida da infraestrutura; essas configurações são minhas."

## Teste-se
**P:** O que é uma URL pré-assinada?
**R:** Link temporário que dá acesso a um objeto privado, com prazo definido por quem gerou.

**P:** Qual a diferença entre SSE-S3 e SSE-KMS?
**R:** No SSE-S3 o S3 gerencia as chaves; no SSE-KMS as chaves ficam no KMS, com auditoria e mais controle.

**P:** O que é o S3 Object Lock?
**R:** Modelo WORM que impede apagar ou sobrescrever objetos por um período definido.

**P:** O S3 Block Public Access serve para quê?
**R:** Bloquear qualquer acesso público, mesmo que uma política ou ACL permita.

**P:** Quem é responsável por criptografar os dados no bucket?
**R:** O cliente (segurança na nuvem).
