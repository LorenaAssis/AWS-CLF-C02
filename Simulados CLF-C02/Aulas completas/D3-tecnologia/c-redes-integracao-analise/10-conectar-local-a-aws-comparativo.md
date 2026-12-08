# Como conectar o local à AWS: VPN x Direct Connect x Transit Gateway x Outposts

> Domínio 3 · Tarefa 3.5 · Prioridade: ⭐⭐⭐ (cai sempre) · Aparece em 31 questões do banco (Direct Connect; VPN em 18 e Outposts em 19)
> Busca: conectar on-premises, nuvem híbrida, VPN, Direct Connect, Transit Gateway, Outposts

## Em uma frase
Quatro ferramentas parecidas à primeira vista, cada uma com uma função: **VPN** (túnel pela internet), **Direct Connect** (link dedicado), **Transit Gateway** (hub de redes) e **Outposts** (AWS dentro do seu data center).

## Explicando como se fosse para um amigo
Você tem uma loja (o data center) e um grande armazém (a AWS). Para ligá-los:
- **VPN:** manda o caminhão pela rua pública, com a carga lacrada. Rápido de começar, mas pega trânsito.
- **Direct Connect:** constrói uma estrada particular até o armazém. Estável e rápida, mas demora para construir.
- **Transit Gateway:** é a **rotatória central** quando você tem muitos armazéns (VPCs) e quer ligar todos pela mesma entrada.
- **Outposts:** em vez de ir ao armazém, a AWS **instala uma filial dentro da sua loja**.

## Como funciona (resumo de cada um)
- **VPN:** IPsec pela internet. Pronta em minutos. Criptografada. Banda variável. Veja Site-to-Site VPN e Client VPN.
- **Direct Connect:** link físico privado. Semanas para instalar. Latência e banda previsíveis. Não criptografado por padrão. Veja AWS Direct Connect.
- **Transit Gateway:** não é um link até o local; é o **hub** que distribui a conexão (VPN ou DC) para muitas VPCs. Veja AWS Transit Gateway.
- **AWS Outposts:** racks ou servidores da AWS **instalados no seu data center**, rodando serviços e APIs da AWS (EC2, EBS, RDS e outros) para **baixa latência local** e **residência de dados**. A AWS instala, opera e atualiza. É conectado à Região da AWS e gerenciado pelos mesmos consoles e APIs. (Domínio 3, computação: veja o tópico de Outposts nas aulas de computação.)

## Quando escolher (palavras-chave do enunciado)
| Se o enunciado falar... | Pense em... |
|---|---|
| "em 1 semana", "túnel criptografado", "pela internet", "baixo custo" | Site-to-Site VPN |
| "dedicada", "privada", "banda previsível", "menor latência" | Direct Connect |
| "funcionários remotos" | Client VPN |
| "centenas de VPCs" + "on-premises" | Transit Gateway |
| "executar serviços e APIs da AWS **no meu data center**", "baixa latência local" | AWS Outposts |
| "transferir grande volume de dados com internet lenta" | Snowball (não é conexão) |

## Não confunda com (comparativo)
| | Site-to-Site VPN | Direct Connect | Transit Gateway | Outposts |
|---|---|---|---|---|
| Para que serve | Ligar rede local à AWS | Ligar rede local à AWS | Hub entre muitas VPCs e redes | Rodar AWS no local |
| Passa pela internet? | Sim (criptografada) | **Não** | Depende do que anexar | Não se aplica |
| Tempo para ligar | Minutos/horas | **Semanas** | Minutos | **Semanas** (instalação física) |
| Banda/latência | Variável | **Previsível** | Escala com o anexo | Latência local |
| Custo inicial | Baixo | Alto | Médio | Alto |
| Criptografia | Sim, por padrão | Não, adicionar | Segue o anexo | Segue o serviço |

⚠️ **Outras opções que o enunciado costuma usar como distrator:** VPC peering (VPC com VPC), Snowball (dados offline), DataSync (cópia de dados), Storage Gateway (armazenamento híbrido), Route 53 e CloudFront (nada a ver com conectar redes).

## Preço e custo
- **VPN:** por hora de conexão + dados. Mais barata.
- **Direct Connect:** por hora de porta + dados de saída, mais circuito do parceiro.
- **Transit Gateway:** por hora de attachment + GB processado.
- **Outposts:** cobrança por capacidade (contrato de longo prazo, como se fosse aluguel).

## Segurança e responsabilidade compartilhada
- **VPN e DC:** a AWS cuida do lado dela; o cliente, do equipamento local, rotas e criptografia.
- **Outposts:** a AWS opera o hardware, mas o cliente é responsável pelo **local físico**, energia, refrigeração e rede.

## Como a prova cobra
- "Rede segura do local para a AWS em 1 semana" → **VPN**. "Conexão dedicada" → **Direct Connect**. ⚠️ Quem lê "dedicada" e marca VPN erra; quem lê "1 semana" e marca DC também.
- "Executar serviços e APIs da AWS em seu próprio data center por baixa latência local" → **Outposts**. Distratores: Snowball (transfere dados), Direct Connect, Lightsail.
- "Hub para centenas de VPCs e redes locais" → **Transit Gateway**.

## Para explicar em voz alta (30 a 60 segundos)
"Para ligar o data center à AWS tenho duas rotas: a VPN, que é um túnel criptografado pela internet, rápida e barata; e o Direct Connect, que é um link dedicado, estável mas lento de instalar. Se tenho muitas VPCs, coloco o Transit Gateway no meio como hub. E se o problema é rodar serviços da AWS dentro da minha sala, aí não é conexão: é o Outposts, que traz a AWS até mim."

## Teste-se
**P:** Qual a diferença principal entre VPN e Direct Connect?
**R:** A VPN passa pela internet (criptografada, rápida de montar); o Direct Connect é um link dedicado, sem internet, que demora a instalar.

**P:** Quando entra o Transit Gateway nessa conversa?
**R:** Quando há muitas VPCs; ele centraliza a conexão num hub.

**P:** O que o Outposts faz que os outros não fazem?
**R:** Instala infraestrutura da AWS no data center do cliente.

**P:** Qual a pegadinha do Snowball nesse tema?
**R:** Ele move dados fisicamente; não é conexão de rede contínua.

**P:** Duas formas de conectar a rede local à VPC?
**R:** Site-to-Site VPN e Direct Connect.
