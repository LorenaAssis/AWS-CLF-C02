# Cloud Quest CLF-C02

Site de estudo para o exame AWS Certified Cloud Practitioner (CLF-C02): trilha, roteiro de 14 dias, cola rápida e simulados com painel de pontos fracos. Servidor Node sem dependências, com login e progresso por usuário.

## Rodar

Precisa do Node 20 ou mais novo.

```powershell
node src/server.js
```

Abra http://127.0.0.1:4400. Na primeira vez a tela pede para criar a conta e entrega um código de recuperação (guarde fora da empresa). Para rodar os testes: `npm test`.

## Onde ficam os dados

- Usuários e progresso: `%LOCALAPPDATA%\CloudQuest` (Windows) ou `~/.cloud-quest`, fora da pasta do código. Mude com `CQ_DADOS`.
- Senhas: só o hash (scrypt com sal). O código de recuperação também é guardado como hash e vale uma vez: ao usar, o sistema gera outro.
- Faça backup copiando essa pasta.

## Configuração (variáveis de ambiente)

| Variável | Padrão | Para que serve |
|---|---|---|
| `CQ_PORTA` | 4400 | porta |
| `CQ_HOST` | 127.0.0.1 | `0.0.0.0` abre para a rede |
| `CQ_CADASTRO` | fechado | `aberto` deixa outras pessoas criarem conta (o primeiro usuário sempre pode) |
| `CQ_HTTPS` | | `1` marca o cookie como Secure |
| `CQ_PROXY` | | `1` confia em `X-Forwarded-For` e `X-Forwarded-Proto` (atrás de proxy) |
| `CQ_SESSAO_HORAS` | 12 | duração da sessão sem uso |
| `CQ_DADOS` | ver acima | pasta dos dados |

Para publicar na internet, ponha o servidor atrás de um proxy com HTTPS (Caddy, nginx) e use `CQ_HTTPS=1 CQ_PROXY=1`. Sem HTTPS a senha viaja aberta.

## Esqueci a senha e o código

No servidor: `npm run redefinir-senha -- <usuario>`. Reinicie o servidor depois para derrubar sessões abertas.

## O que vai para o git

- `privado/` é ignorado pelo `.gitignore`. Ali ficam os seus simulados do ano passado (`simulados-meus.js`), que são material do curso. Sem esse arquivo o site funciona só com os simulados originais.
- Os dados dos usuários ficam fora da pasta.
- `app/dados/quest-dados.js` traz o resumo das aulas e do guia. Confira se pode ficar num repositório antes de publicar.

## Segurança em resumo

Cookie HttpOnly + SameSite=Strict, checagem de origem nos pedidos que alteram dados, limite de tentativas de login (5 erros bloqueiam por 5 min, dobrando), mesma mensagem para usuário inexistente e senha errada, trocar a senha derruba as outras sessões, CSP e demais cabeçalhos, páginas e dados só depois do login. As sessões ficam em memória: reiniciar o servidor desconecta todos.

## Como o `app/index.html` é gerado

Vem do arquivo original do Gemini mais os módulos de roteiro, simulados e conta, montados pelas ferramentas da pasta `Simulados CLF-C02\ferramentas` (`gerar-banco-quest.js --servidor` e `montar-quest.js --servidor`, apontando para esta pasta).
