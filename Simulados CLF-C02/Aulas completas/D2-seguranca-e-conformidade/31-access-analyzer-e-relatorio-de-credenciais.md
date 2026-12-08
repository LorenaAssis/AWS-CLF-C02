# IAM Access Analyzer e relatório de credenciais do IAM

> Domínio 2 · Tarefa 2.3 · Prioridade: ⭐⭐ (cai bastante) · Aparece em 15 questões do banco
> Busca: IAM Access Analyzer, Access Analyzer for S3, relatório de credenciais, credential report, acesso externo

## Em uma frase
O **IAM Access Analyzer** descobre recursos **compartilhados com entidades externas** (fora da sua conta ou organização), e o **relatório de credenciais** lista todos os usuários IAM com o **estado de senhas, chaves de acesso e MFA**.

## Explicando como se fosse para um amigo
Imagine um **chaveiro que audita as chaves do prédio**. O **Access Analyzer** olha todas as portas e avisa: "essa sala foi aberta para alguém de fora do condomínio". O **relatório de credenciais** é a **planilha do RH** de acessos: nome, se tem senha, quando foi trocada, se tem chave de acesso, há quanto tempo foi usada, se tem MFA. O auditor adora as duas.

## Como funciona
**IAM Access Analyzer**
- Analisa as **políticas de acesso** e identifica recursos expostos a **fora da sua zona de confiança** (conta ou organização).
- Recursos analisados: **buckets do S3**, **funções do IAM**, **chaves do KMS**, **funções Lambda**, **filas SQS**, **segredos do Secrets Manager**, entre outros (a lista cresce com o tempo).
- Gera **achados** (findings): "este bucket concede acesso a outra conta" ou "é público".
- **Access Analyzer for S3:** visão no console do S3 que revisa **buckets com ACLs e políticas** que dão acesso público ou compartilhado.
- Também ajuda a **refinar permissões** para o menor privilégio (com o recurso de acesso não usado, que aponta funções e usuários com permissões sem uso).
- Regional (os analisadores de acesso externo são criados por região; o de acesso não usado é um só por partição).

**Relatório de credenciais do IAM (IAM credential report)**
- **Arquivo CSV** gerado no console do IAM (ou por API) com **todos os usuários** da conta.
- Mostra: **idade da senha**, **último uso**, **MFA ativo**, **chaves de acesso** (idade, última rotação e uso).
- Serve a **auditorias** e à rotina de **rotação de chaves** e limpeza de contas.
- Pode ser gerado no máximo a cada **4 horas** (se já existe um relatório com menos de 4 horas, o IAM devolve o mais recente).
- Gratuito.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "bucket do S3 ou função do IAM **compartilhado com entidade externa**" | **IAM Access Analyzer** |
| "revisar buckets com ACLs e políticas no console do S3" | **Access Analyzer for S3** |
| "recursos compartilhados externamente" | **Access Analyzer** |
| "lista de usuários com status de senhas, chaves de acesso e MFA" | **Relatório de credenciais do IAM** |
| "auditar senha e detalhes de rotação de chaves" | **Relatório de credenciais** |

## Não confunda com
| Parece, mas não é | Diferença que decide |
|---|---|
| Access Analyzer x Macie | Access Analyzer: **quem de fora** acessa. Macie: **dados sensíveis dentro** do S3 |
| Access Analyzer x Config | Config avalia configuração. Access Analyzer acha acesso externo |
| Relatório de credenciais x CloudTrail | CloudTrail: ações (chamadas de API). Relatório: **estado** das credenciais |
| Relatório de credenciais x Artifact | Artifact: documentos da AWS |
| Relatório de credenciais x Trusted Advisor | Trusted Advisor avisa de MFA do root e chaves antigas; o relatório lista **todos os usuários** |
| Access Analyzer x GuardDuty | GuardDuty detecta comportamento suspeito |

## Preço e custo
O **Access Analyzer** (achados de acesso externo) é **gratuito** (os recursos de acesso não usado e de acesso interno, e as verificações de política personalizadas, são pagos). O **relatório de credenciais** é **gratuito**.

## Segurança e responsabilidade compartilhada
A AWS entrega as ferramentas. O **cliente** executa, lê os resultados e **corrige** acessos indevidos, remove usuários sem uso e rotaciona chaves.

## O que o professor falou
🎓 **Aula 2:** não citou o Access Analyzer. Tratou da **rotação de chaves de acesso** (questão com chaves sem rotação há mais de 365 dias) e de **menor privilégio**, que o Access Analyzer e o relatório ajudam a auditar.

## Como a prova cobra
- "Qual serviço identifica se um bucket do S3 ou uma função do IAM foi compartilhado com entidade externa?" → **IAM Access Analyzer**. Distratores: Organizations, Service Catalog, Systems Manager.
- "Revisar buckets do S3 com ACLs e políticas no console do S3" → **Access Analyzer for S3**. Distratores: Multi-Region Access Points, Storage Lens.
- "Lista de todos os usuários com status de senhas, chaves e MFA" → **relatório de credenciais do IAM**. Distratores: CloudTrail, Artifact, Cost Explorer.
- "Auditar senha e detalhes de rotação de chaves" → **IAM Credential Report**. Distratores: Audit Manager, Access Analyzer.
- ⚠️ Pegadinha: Audit Manager como resposta para "auditar rotação de chaves". Ele coleta evidências de conformidade; quem lista as chaves é o relatório.

## Para explicar em voz alta (30 a 60 segundos)
"São duas ferramentas de auditoria do IAM. O Access Analyzer encontra recursos compartilhados com quem está fora da minha conta, como um bucket aberto para outra conta. O relatório de credenciais é um CSV com todos os usuários e o estado das senhas, chaves de acesso e MFA, ótimo para auditar rotação. Uma olha para fora, a outra para dentro."

## Teste-se
**P:** Qual serviço mostra recursos compartilhados com entidades externas?
**R:** IAM Access Analyzer.

**P:** O que traz o relatório de credenciais?
**R:** Estado de senhas, chaves de acesso e MFA dos usuários IAM.

**P:** Em que formato é o relatório?
**R:** Arquivo CSV.

**P:** Access Analyzer ou Macie para dados sensíveis no S3?
**R:** Macie.

**P:** Eles têm custo?
**R:** São gratuitos (acesso externo e relatório).
