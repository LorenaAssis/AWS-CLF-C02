import fs from 'node:fs';
import { criarApp } from './app.js';
import { lerConfig } from './config.js';

const config = lerConfig();
fs.mkdirSync(config.pastaDados, { recursive: true });
const { servidor } = criarApp(config);

servidor.listen(config.porta, config.host, () => {
  console.log(`Cloud Quest no ar: http://${config.host === '0.0.0.0' ? 'localhost' : config.host}:${config.porta}`);
  console.log(`Dados dos usuários: ${config.pastaDados}`);
  if (config.host !== '127.0.0.1' && !config.https) console.warn('Atenção: aberto para a rede sem HTTPS. Use um proxy com HTTPS e CQ_HTTPS=1.');
});
