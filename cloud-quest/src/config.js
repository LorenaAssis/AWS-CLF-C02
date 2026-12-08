import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const pastaPadrao = () =>
  process.platform === 'win32'
    ? path.join(process.env.LOCALAPPDATA || os.homedir(), 'CloudQuest')
    : path.join(os.homedir(), '.cloud-quest');

// Tudo configurável por variável de ambiente. Os padrões são os mais seguros: só este computador acessa.
export function lerConfig(env = process.env) {
  return {
    host: env.CQ_HOST || '127.0.0.1',
    porta: Number(env.CQ_PORTA ?? 4400),
    pastaDados: env.CQ_DADOS || pastaPadrao(),     // usuários e progresso; fora da pasta do código
    cadastroAberto: env.CQ_CADASTRO === 'aberto',  // o primeiro usuário sempre pode se cadastrar
    https: env.CQ_HTTPS === '1',                   // cookie Secure (use atrás de HTTPS)
    proxy: env.CQ_PROXY === '1',                   // confia em X-Forwarded-For / X-Forwarded-Proto
    sessaoHoras: Number(env.CQ_SESSAO_HORAS ?? 12),
    raiz: RAIZ
  };
}
