import crypto from 'node:crypto';

export const COOKIE = 'cq_sessao';

// Sessões em memória: reiniciar o servidor desconecta todo mundo (é o comportamento mais seguro).
// O token vai num cookie HttpOnly; no servidor guardamos só o hash dele.
const hash = (t) => crypto.createHash('sha256').update(String(t)).digest('hex');

export function criarSessoes(horas = 12) {
  const mapa = new Map();
  const ttl = horas * 3600 * 1000;
  const limpar = () => { const agora = Date.now(); for (const [k, s] of mapa) if (s.expira < agora) mapa.delete(k); };
  setInterval(limpar, 10 * 60 * 1000).unref();
  return {
    criar(id, usuario) {
      const token = crypto.randomBytes(32).toString('base64url');
      mapa.set(hash(token), { id, usuario, expira: Date.now() + ttl });
      return token;
    },
    validar(token) {
      if (!token) return null;
      const k = hash(token), s = mapa.get(k);
      if (!s) return null;
      if (s.expira < Date.now()) { mapa.delete(k); return null; }
      s.expira = Date.now() + ttl;          // renova enquanto você usa
      return s;
    },
    encerrar(token) { if (token) mapa.delete(hash(token)); },
    encerrarDoUsuario(id, manterToken) {
      const manter = manterToken ? hash(manterToken) : null;
      for (const [k, s] of mapa) if (s.id === id && k !== manter) mapa.delete(k);
    },
    ttlSegundos: ttl / 1000
  };
}
