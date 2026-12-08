// Limite de tentativas de login: depois de 5 erros seguidos para a mesma combinação IP + usuário,
// bloqueia por um tempo que dobra a cada nova rodada (5 min, 10, 20... até 1 hora).
const MAX_ERROS = 5;

export function criarLimite() {
  const mapa = new Map();
  const chave = (ip, usuario) => `${ip}|${String(usuario ?? '').trim().toLowerCase()}`;
  setInterval(() => { const a = Date.now(); for (const [k, v] of mapa) if (v.ate < a && v.erros === 0) mapa.delete(k); }, 15 * 60 * 1000).unref();
  return {
    // devolve quantos segundos faltam, ou 0 se pode tentar
    restante(ip, usuario) {
      const v = mapa.get(chave(ip, usuario));
      return v && v.ate > Date.now() ? Math.ceil((v.ate - Date.now()) / 1000) : 0;
    },
    falhou(ip, usuario) {
      const k = chave(ip, usuario), v = mapa.get(k) ?? { erros: 0, rodadas: 0, ate: 0 };
      v.erros++;
      if (v.erros >= MAX_ERROS) {
        v.rodadas++; v.erros = 0;
        v.ate = Date.now() + Math.min(60, 5 * 2 ** (v.rodadas - 1)) * 60000;
      }
      mapa.set(k, v);
    },
    ok(ip, usuario) { mapa.delete(chave(ip, usuario)); }
  };
}
