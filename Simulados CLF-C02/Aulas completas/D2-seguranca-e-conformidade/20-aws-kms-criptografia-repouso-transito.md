# AWS KMS e criptografia de dados em repouso e em trânsito

> Domínio 2 · Tarefa 2.2 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 42 questões do banco
> Busca: AWS KMS, Key Management Service, criptografia, em repouso, em trânsito, SSE-KMS, TLS, HTTPS, chave gerenciada pelo cliente

## Em uma frase
O AWS Key Management Service (AWS KMS) cria e controla as **chaves de criptografia** que protegem seus dados **em repouso** (gravados), enquanto o **TLS/HTTPS** protege os dados **em trânsito** (viajando).

## Explicando como se fosse para um amigo
Imagine mandar documentos importantes numa caixa trancada. **Em trânsito** é o carro-forte levando a caixa de um lugar a outro: a estrada é o risco, então a caixa viaja protegida (TLS, o "cadeado" do HTTPS). **Em repouso** é a caixa guardada no cofre do arquivo: se alguém roubar o cofre, não consegue abrir. O **KMS** é o chaveiro que fabrica as chaves, guarda, controla quem pode usá-las e anota cada uso.

## Como funciona
**Dois momentos para proteger os dados:**

| | **Em repouso** (at rest) | **Em trânsito** (in transit) |
|---|---|---|
| Quando | Dado **armazenado** (disco, bucket, banco) | Dado **trafegando** na rede |
| Como proteger | Criptografia com chaves (**KMS**) | **TLS/HTTPS**, VPN |
| Exemplos | Volumes **EBS** criptografados, objetos **S3 com SSE**, bancos **RDS** | HTTPS no site, certificado TLS no balanceador, VPN entre empresa e VPC |

**AWS KMS:**
- Serviço **gerenciado** para criar, armazenar e controlar **chaves de criptografia** (chaves do KMS).
- **Integra-se** com S3, EBS, RDS, DynamoDB, Lambda e muitos outros, só marcando a opção de criptografia.
- Tipos de chave:
  - **Chave gerenciada pelo cliente:** você define a política da chave, quem usa, quem administra, a rotação. Maior controle.
  - **Chave gerenciada pela AWS:** criada pelo serviço em seu nome (aparece na conta, mas o controle é limitado).
  - **Chave de propriedade da AWS:** do próprio serviço, invisível para você.
- **Auditoria:** cada uso da chave é registrado no **AWS CloudTrail**.
- **Controle de acesso:** política da chave e **IAM**. Quem não tem permissão na chave não lê o dado.
- **Criptografia do lado do servidor (SSE)** e **do lado do cliente**: no S3, por exemplo, **SSE-S3**, **SSE-KMS** e **SSE-C**.
- Chaves de criptografia **não** são o mesmo que **chaves de acesso do IAM** nem **pares de chaves do EC2**.
- Para HSM dedicado, veja também: AWS CloudHSM. Para certificados TLS: AWS Certificate Manager.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "criar e gerenciar chaves de criptografia" | **AWS KMS** |
| "criptografar objetos do S3 em repouso com chaves controladas por ela" | **SSE-KMS** |
| "controlar quem administra e usa as chaves" | **Chave gerenciada pelo cliente** |
| "dados trafegando entre navegador e site" | **HTTPS/TLS** (em trânsito) |
| "volumes EBS criptografados", "objetos S3 com SSE" | **Em repouso** |
| "trilha de auditoria do uso de chaves" | **KMS + CloudTrail** |

## Não confunda com
| Parece, mas não é | Diferença que decide |
|---|---|
| KMS x Secrets Manager | KMS: chaves de criptografia. Secrets Manager: guarda segredos (senha de banco) e rotaciona |
| KMS x CloudHSM | KMS é gerenciado e compartilhado (multi-inquilino). CloudHSM é HSM **dedicado**, controle exclusivo |
| KMS x ACM | KMS: chaves de dados. ACM: **certificados TLS** |
| Chave KMS x chave de acesso IAM | Uma criptografa dados; a outra autentica chamadas CLI/API |
| Em repouso x em trânsito | Gravado/armazenado x viajando na rede |
| KMS x IAM | IAM controla quem acessa; KMS embaralha o dado |

## Preço e custo
Cobra por **chave gerenciada pelo cliente** por mês e por **requisições** de uso (hoje US$ 1 por chave por mês, mais as requisições). As chaves gerenciadas pela AWS não têm cobrança mensal de chave (as requisições feitas com elas ainda são cobradas). Criptografar em si usa o serviço integrado (S3, EBS) e pode ter pequeno custo extra.

## Segurança e responsabilidade compartilhada
Responsabilidade clássica do cliente: **decidir se os dados serão criptografados** e **gerenciar as opções de criptografia** (incluindo a criptografia do lado do cliente e os dados em trânsito). A AWS mantém a infraestrutura do KMS e as ferramentas, mas **ligar e escolher** é do cliente.

## O que o professor falou
🎓 **Aula 2:** no quadro de responsabilidade compartilhada, **criptografia dos dados (lado cliente e servidor)** está do lado **do cliente (azul)**. Na **Aula 1** ele ligou segurança a proteger "em trânsito e em repouso" (pilar Segurança do Well-Architected). Não detalhou o KMS.

## Como a prova cobra
- "Qual serviço cria e gerencia chaves criptográficas e integra a S3, EBS e RDS?" → **AWS KMS**. Distratores: Certificate Manager, Secrets Manager, Artifact.
- "Objetos do S3 criptografados em repouso, com chaves controladas por ela" → **SSE-KMS**. Distratores: versionamento, ACL, MFA Delete.
- "Exemplos de criptografia em repouso (duas)" → **EBS criptografado** e **S3 com SSE**. Distratores: HTTPS, VPN, certificado TLS (são **em trânsito**).
- "Protege dados em trânsito entre navegador e site" → **HTTPS com TLS**.
- "Controlar quem administra e usa as chaves" → **chave gerenciada pelo cliente**.
- ⚠️ Pegadinha: confundir "chave de acesso do IAM" e "par de chaves do EC2" com chave de criptografia.

## Para explicar em voz alta (30 a 60 segundos)
"Os dados têm dois momentos: parados e viajando. Parados, em repouso, eu protejo com criptografia usando chaves do KMS, que se integra a S3, EBS e RDS. Viajando, em trânsito, protejo com HTTPS e TLS. O KMS cria, guarda e controla as chaves e registra cada uso no CloudTrail. Decidir ligar a criptografia é responsabilidade minha."

## Teste-se
**P:** HTTPS protege dados em repouso ou em trânsito?
**R:** Em trânsito.

**P:** Qual serviço gerencia as chaves de criptografia?
**R:** AWS KMS.

**P:** O que dá mais controle: chave gerenciada pelo cliente ou de propriedade da AWS?
**R:** Gerenciada pelo cliente.

**P:** Quem decide ativar a criptografia, segundo o modelo de responsabilidade compartilhada?
**R:** O cliente.

**P:** Onde fica o registro do uso das chaves?
**R:** CloudTrail.
