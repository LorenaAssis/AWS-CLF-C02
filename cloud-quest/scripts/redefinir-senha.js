// Redefine a senha de um usuário direto no servidor (para quando perderam senha e código).
// Uso: node scripts/redefinir-senha.js <usuario>      (a nova senha é pedida sem aparecer na tela)
import readline from 'node:readline';
import { lerConfig } from '../src/config.js';
import { criarUsuarios } from '../src/usuarios.js';

const usuario = process.argv[2];
if (!usuario) { console.error('Uso: node scripts/redefinir-senha.js <usuario>'); process.exit(1); }

function pedirSenha(pergunta) {
  return new Promise((ok) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    rl._writeToOutput = (t) => { if (t.includes(pergunta)) process.stdout.write(t); };   // não ecoa o que é digitado
    rl.question(pergunta, (r) => { rl.close(); process.stdout.write('\n'); ok(r); });
  });
}

const { pastaDados } = lerConfig();
const nova = await pedirSenha('Nova senha: ');
const confere = await pedirSenha('Repita a nova senha: ');
if (nova !== confere) { console.error('As senhas não conferem.'); process.exit(1); }
try {
  await criarUsuarios(pastaDados).redefinirComoAdmin(usuario, nova);
  console.log(`Senha de "${usuario}" redefinida. Reinicie o servidor para derrubar sessões abertas.`);
} catch (e) { console.error(e.message); process.exit(1); }
