# S3: versionamento, ciclo de vida (Lifecycle) e replicação (CRR/SRR)

> Domínio 3 · Tarefa 3.6 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 15 questões do banco
> Busca: versionamento, versioning, ciclo de vida, lifecycle, replicação, Cross-Region Replication, CRR, SRR, MFA Delete

## Em uma frase
Versionamento guarda **todas as versões** de um objeto, o ciclo de vida **move ou apaga objetos por idade**, e a replicação **copia objetos para outro bucket** (outra Região ou a mesma).

## Explicando como se fosse para um amigo
Pense em um documento no Google Docs: o **histórico de versões** salva você quando alguém apaga um parágrafo sem querer (versionamento). A **faxina programada** manda o que tem mais de 30 dias para a caixa do sótão e joga fora o que tem 5 anos (ciclo de vida). E o **espelho** é uma cópia que você deixa na casa de um parente em outra cidade, para o caso de a sua casa pegar fogo (replicação).

Resolvem três problemas diferentes: erro humano, custo ao longo do tempo e resiliência/latência.

## Como funciona
**Versionamento**
- Vem **desligado** por padrão. Quando ativado, cada alteração gera uma nova versão (com ID) e **apagar** só cria um "marcador de exclusão": a versão antiga continua recuperável.
- Protege contra **exclusão ou substituição acidental**.
- Depois de ativado, só pode ser **suspenso**, não desfeito. Versões antigas continuam sendo cobradas.
- **MFA Delete** exige MFA para apagar versões (camada extra).

**Ciclo de vida (S3 Lifecycle)**
- Regras com dois tipos de ação: **transição** (mudar de classe após X dias, ex.: Standard, 30 dias, Standard-IA, 90 dias, Glacier) e **expiração** (apagar após X dias).
- Pode se aplicar a um prefixo, a tags ou ao bucket todo, e também a versões antigas.
- Automático e sem custo extra pela regra (cobra-se pelas requisições de transição).

**Replicação**
- **CRR** (Cross-Region Replication): bucket de destino em **outra Região**. Uso: conformidade, menor latência para usuários distantes, resiliência regional.
- **SRR** (Same-Region Replication): destino na **mesma Região**. Uso: agregar logs, separar contas (produção e teste), cópia por regra de negócio.
- Exige **versionamento ligado** em origem e destino e uma função do IAM com permissão.
- É **assíncrona** e, por padrão, copia só objetos **novos** depois que a regra foi criada.
- Pode trocar a classe e o dono no destino.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "recuperar versão anterior", "exclusão ou substituição acidental" | Versionamento |
| "mover para classe mais barata após 90 dias", "apagar após 5 anos" | Regra de ciclo de vida |
| "cópia em outra Região", "conformidade de distância", "menor latência para outra Região" | Replicação entre Regiões (CRR) |
| "cópia na mesma Região, outra conta, agregar logs" | SRR |

## Não confunda com
| Par | Diferença que decide |
|---|---|
| **Lifecycle** x **Intelligent-Tiering** | Lifecycle move pela **idade**, regra sua. Intelligent-Tiering move pelo **uso**, sozinho e cobrando taxa de monitoramento. |
| **Versionamento** x **Backup (AWS Backup)** | Versionamento guarda versões dentro do mesmo bucket; backup faz cópia separada por política. |
| **CRR** x **CloudFront** | CRR copia dados para outra Região; CloudFront coloca cache na borda e entrega mais rápido. ⚠️ Questão do banco: "entregar imagens e vídeos globalmente com baixa latência e custo baixo" é **CloudFront**, não CRR. |
| **Replicação** x **Versionamento** | Replicação protege contra perda da Região; versionamento contra erro humano. |

## Preço e custo
- Versionamento: cada versão guardada conta como armazenamento.
- Lifecycle: transições e expirações têm custo por requisição, mas **reduzem a fatura** ao mover para classes baratas.
- Replicação: paga-se o armazenamento da cópia, as requisições e a **transferência entre Regiões** (CRR).

## Segurança e responsabilidade compartilhada
Ligar versionamento, escrever regras de ciclo de vida e configurar replicação são tarefas **do cliente**. A AWS cuida da infraestrutura que executa tudo isso. Na Aula 2 o professor lembrou: **política de bucket e ciclo de vida são do cliente**.

## O que o professor falou
- 🎓 **Aula 4**: versionamento **vem desmarcado**, serve para **recuperar de exclusão ou atualização acidental** e "cai em prova". Também: **Intelligent-Tiering** move sozinho (paga um pouco a mais) e **Lifecycle** move por regras de tempo (30, 90 dias, 6 meses).
- 🎓 **Aula 4**, cenário das **notas fiscais** (5 anos, menor custo): Standard, após 30 dias Infrequent Access, após 90 dias classe fria, após 6 meses Deep Archive, aos 5 anos **excluir**.
- Replicação: o professor não detalhou; omitido o resto.

## Como a prova cobra
- Mover objetos automaticamente para classe mais barata após 90 dias → **regra de ciclo de vida**. Distratores: replicação entre Regiões, versionamento, política de bucket.
- Proteger dados confidenciais contra exclusão ou substituição acidental → o conceito certo é **versionamento**. ⚠️ No banco existe uma questão cujo gabarito marcado é "políticas de bucket" (o gabarito está errado: o que protege contra exclusão ou substituição acidental é o versionamento; política de bucket controla acesso). Esse gabarito já foi corrigido no seu banco de questões.
- "Entregar conteúdo globalmente com baixa latência" → CloudFront, mesmo havendo opção "replicação entre regiões" como distrator.
- Criptografia em repouso não se resolve com versionamento nem MFA Delete (distratores de uma questão sobre SSE-KMS).

## Para explicar em voz alta (30 a 60 segundos)
"No S3 eu tenho três ferramentas. O versionamento guarda cada versão do objeto, então se alguém apagar ou sobrescrever sem querer eu volto atrás. A regra de ciclo de vida muda os objetos de classe por idade, por exemplo depois de 30 dias para uma mais barata, e apaga no fim do prazo. E a replicação copia os objetos para outro bucket, em outra Região (CRR) ou na mesma (SRR), mas só funciona com versionamento ligado."

## Teste-se
**P:** O versionamento vem ligado por padrão?
**R:** Não, vem desligado e o cliente precisa habilitar.

**P:** O que configurar para mover objetos para uma classe barata após 90 dias?
**R:** Uma regra de ciclo de vida (Lifecycle).

**P:** O que a replicação do S3 exige para funcionar?
**R:** Versionamento habilitado na origem e no destino.

**P:** Qual a diferença entre CRR e SRR?
**R:** CRR copia para outra Região; SRR copia para um bucket na mesma Região.

**P:** Quem decide mover por idade e quem decide pelo uso?
**R:** Lifecycle decide pela idade; Intelligent-Tiering decide pelo uso.
