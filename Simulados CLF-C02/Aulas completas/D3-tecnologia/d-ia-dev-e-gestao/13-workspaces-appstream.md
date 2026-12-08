# Amazon WorkSpaces e Amazon AppStream 2.0 (desktops e aplicações virtuais)

> Domínio 3 · Tarefa 3.8 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 9 questões (WorkSpaces) e 4 (AppStream 2.0) do banco
> Busca: WorkSpaces, AppStream 2.0, desktop virtual, DaaS, VDI, WorkSpaces Secure Browser, streaming de aplicativos

## Em uma frase
**WorkSpaces** entrega um **desktop completo** na nuvem; **AppStream 2.0** transmite **um aplicativo** para o navegador; **WorkSpaces Secure Browser** entrega só um navegador seguro.

## Explicando como se fosse para um amigo
Pense em **assistir a um filme em streaming**: o filme roda no servidor e chega na sua tela. Aqui é igual, mas com computadores.
- **WorkSpaces** é um **computador inteiro alugado**: Windows ou Linux, com área de trabalho, pastas e programas. Você acessa de qualquer aparelho.
- **AppStream 2.0** é **um programa só** (ex.: um software de engenharia pesado) rodando na nuvem e aparecendo na sua tela, mesmo com um notebook simples.
- **WorkSpaces Secure Browser** é só uma **janela de navegador protegida** para acessar sistemas internos, sem deixar dado no aparelho.

Problema que resolvem: equipar funcionários remotos sem comprar e configurar máquinas, e rodar aplicativos pesados em aparelhos fracos.

## Como funciona
**Amazon WorkSpaces**
- **DaaS (desktop como serviço)**: desktop virtual **persistente**, Windows ou Linux.
- Acesso por cliente instalado ou navegador, de PC, Mac, tablet, etc. Dados ficam na nuvem, não no aparelho.
- Gerenciamento central pelos administradores.

**Amazon AppStream 2.0**
- **Streaming de aplicativos**: o app roda na AWS e a imagem vai para o usuário por **navegador** (HTML5), sem instalar nada.
- Bom para aplicativos de **hardware exigente** acessados de **laptops leves**.
- Escala conforme o número de usuários.
- ⚠️ O AppStream 2.0 foi renomeado para Amazon WorkSpaces Applications (a página do produto diz "formerly AppStream 2.0"). A prova clássica pode usar "AppStream 2.0", então reconheça os dois nomes.

**Amazon WorkSpaces Secure Browser** (antes WorkSpaces Web)
- Navegador gerenciado e isolado para acesso seguro a **aplicações web e SaaS** internos.

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "desktops virtuais completos", "Windows ou Linux", "funcionários remotos" | WorkSpaces |
| "desktop como serviço (DaaS)" | WorkSpaces |
| "um aplicativo", "streaming de aplicativo", "laptops leves com app pesado" | AppStream 2.0 |
| "acesso seguro por navegador a aplicações web internas" | WorkSpaces Secure Browser |
| "sem investir em hardware de cliente de última geração" | AppStream 2.0 |

## Não confunda com
| Serviço | Diferença que decide |
|---|---|
| WorkSpaces x AppStream 2.0 | Desktop **inteiro** x **um aplicativo** (streaming). |
| WorkSpaces x EC2 | EC2 é servidor que você administra. WorkSpaces é **desktop gerenciado** por usuário. |
| WorkSpaces x Amazon Connect | Connect é central de atendimento. |
| WorkSpaces x Client VPN | A VPN **conecta a rede**; WorkSpaces entrega a **máquina**. |
| AppStream 2.0 x Amplify/AppSync | Amplify e AppSync **constroem** apps; AppStream 2.0 **transmite** apps existentes. |

## Preço e custo
- **WorkSpaces:** cobra **por mês** (plano fixo por usuário) ou **por hora**, conforme o modo de execução, e o tamanho do pacote (modos atuais: AlwaysOn, mensal, e AutoStop, por hora).
- **AppStream 2.0:** paga por **instância/hora** e por usuários ativos `(conferir: a página de preços não abriu)`. Sem comprar computador.
- Ambos sem investimento inicial.

## Segurança e responsabilidade compartilhada
A AWS cuida da infraestrutura e do serviço. Você cuida de **quem acessa** (usuários e MFA), das políticas de acesso e dos aplicativos instalados. Como os dados ficam na nuvem e não no aparelho, o risco de perder dados com laptop roubado diminui.

## O que o professor falou
- 🎓 **Aula 1:** listou **WorkSpaces e AppStream 2.0** entre os serviços que "podem cair" na prova. Ele só citou os nomes, sem explicar detalhes.

## Como a prova cobra
- "Fornecer desktops virtuais completos, Windows ou Linux, a funcionários remotos" → **WorkSpaces** (distratores: Connect, SES, Batch).
- "Aplicativo exigente acessado por alunos com laptops leves e baratos" → **AppStream 2.0**. Distratores: AppSync, WorkLink, Elastic Beanstalk.
- "Desktops **e aplicativos** virtuais Windows para remotos (duas)" → **WorkSpaces e AppStream 2.0**.
- ⚠️ Pegadinha: ler "desktop" e marcar AppStream, ou ler "aplicativo" e marcar WorkSpaces. Procure se é **máquina inteira** ou **um app**.

## Para explicar em voz alta (30 a 60 segundos)
"Os dois são streaming de computação. O WorkSpaces entrega o desktop inteiro na nuvem, Windows ou Linux, para o funcionário usar de qualquer lugar. O AppStream 2.0 entrega só um aplicativo, no navegador, mesmo que o computador do usuário seja fraco. E o Secure Browser entrega só um navegador protegido. Pergunto sempre: a pessoa precisa da máquina toda ou de um app só?"

## Teste-se
**P:** Qual serviço entrega desktops virtuais completos?
**R:** Amazon WorkSpaces.

**P:** Qual serviço faz streaming de um aplicativo para o navegador?
**R:** Amazon AppStream 2.0.

**P:** Aluno com laptop fraco precisa de um aplicativo pesado. Qual serviço?
**R:** AppStream 2.0.

**P:** O que significa DaaS?
**R:** Desktop como serviço.

**P:** Qual a diferença entre WorkSpaces e EC2?
**R:** WorkSpaces é desktop gerenciado por usuário; EC2 é servidor que você administra.
