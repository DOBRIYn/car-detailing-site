// Streiflicht: Zustand, Rat, Preis, freie Tage auf zwei Plätzen. Getestet in test.js
(function (g) {
  const node = typeof module !== 'undefined', K = node ? require('./gemeinsam/kit.js') : g.K, X = node ? require('./daten.js') : g.SL, R = {}; if (node) module.exports = R; else g.R = R;
  // Marke: 'haube-k-20-46' = Zone, Art, Ort in Prozent der Zeichnung
  R.lies = l => l.map(s => { const [z, a, x, y] = String(s).split('-'); return X.Z[z] && X.M[a] ? { z, a, x: K.klemm(+x || 50, 1, 99), y: K.klemm(+y || 50, 1, 99), s } : null }).filter(Boolean);
  R.zaehl = m => m.reduce((o, x) => (o[x.a]++, o), { n: 0, k: 0, f: 0, d: 0 });
  R.zustand = m => { const c = R.zaehl(m); return c.k >= 3 ? 4 : c.k ? 3 : c.n ? 2 : 1 };
  R.rat = (m, ziel, matt) => { const z = R.zustand(m), c = R.zaehl(m); if (matt) return ['klar', 'Matten Lack und Folie polieren wir nicht. Das gibt blanke Stellen, und die bleiben.']; if (c.d && c.d === m.length) return ['delle', 'Mit Politur geht eine Delle nicht weg. Das macht ein Dellendrücker, oft in einer Stunde und ohne Lack.']; if (ziel === 'verkauf') return z === 1 ? ['klar', 'Sauber reicht. Mehr zahlt dir der Käufer nicht.'] : ['glatt', 'Einmal polieren sieht man auf den Verkaufsfotos. Die zweite Stufe zahlt dir der Käufer nicht.']; if (ziel === 'leasing') return ['klar', 'Sauber und geprüft. Was bei der Rückgabe zählt, entscheidet die Leasingfirma. Frag dort, bevor du mehr ausgibst.']; if (z === 1) return ['klar', 'Da ist nichts, was eine Politur braucht.']; if (z === 2) return ['glatt', 'Feine Kreise sitzen weit oben im Lack. Eine Stufe reicht.']; return ['bis', c.k === 1 ? 'Ein Kratzer ist dabei. Der wird mit zwei Stufen deutlich schwächer, ganz weg geht er nicht.' : 'Mehrere Kratzer sind dabei. Mit zwei Stufen werden sie deutlich schwächer, ganz weg gehen sie nicht.'] };
  // Was darf man wählen? ein Satz, wenn nicht
  R.sperre = (was, paket, ziel, matt) => { if (was === 'glatt' || was === 'bis') return matt ? 'Nicht bei mattem Lack oder Folie.' : ''; if (was === 'keramik') return matt ? 'Nicht bei mattem Lack oder Folie.' : ziel === 'verkauf' ? 'Lohnt sich nicht, wenn du verkaufst.' : paket === 'klar' ? 'Erst nach einer Politur. Sonst sind die Kratzer mit versiegelt.' : ''; return '' };
  const Zf = { 1: 1, 2: 1, 3: 1.1, 4: 1.2 };
  R.preis = o => { const [name, h, e] = X.P[o.paket], k = X.K[o.klasse][1], z = o.paket === 'klar' ? 1 : Zf[o.zustand], P = [{ was: name, h: h * k * z, e: e * k * z }]; if (o.innen) P.push({ was: 'Innenraum', h: 3 * k, e: 129 * k }); if (o.keramik) P.push({ was: 'Keramikschicht', h: 4 * k, e: 390 * k }); const std = P.reduce((s, x) => s + x.h, 0), genau = P.reduce((s, x) => s + x.e, 0); return { P, std, genau, von: K.nah(genau, 10), bis: K.nah(genau * 1.15, 10), tage: Math.ceil(+(std / 9).toFixed(6)) + (o.keramik ? 1 : 0) } };
  R.spanne = p => `${K.num(p.von, 0)} bis ${K.eur(p.bis)}`;
  // ---- Werkstatt: zwei Plätze, Montag bis Freitag
  R.offen = d => d.getDay() > 0 && d.getDay() < 6 && !K.feiertag(d);
  const NAM = ['Kombi, Politur', 'Kleinwagen, Wäsche', 'Bus, innen', 'Limousine, zwei Stufen', 'Cabrio, Politur', 'Kleinwagen, Politur'];
  R.belegt = d => [0, 1].map(p => { const mo = K.plus(d, -((d.getDay() + 6) % 7)), z = K.zufall('sl' + K.iso(mo) + p), w = []; while (w.length < 5) { const frei = z() < .46, n = 1 + Math.floor(z() * 3), was = NAM[Math.floor(z() * NAM.length)]; for (let i = 0; i < n && w.length < 5; i++) w.push(frei ? '' : was) } return w[(d.getDay() + 6) % 7] || '' });
  R.ab = (d, n) => { const l = []; for (let x = d; l.length < n; x = K.plus(x, 1)) if (R.offen(x)) l.push(x); return l };
  R.platz = (d, n) => { if (!R.offen(d) || K.tage(K.heute(), d) < 1) return -1; const t = R.ab(d, n); return [0, 1].findIndex(p => t.every(x => !R.belegt(x)[p])) };
  R.starts = (n, wie = 3) => { const l = []; for (let i = 2; i < 120 && l.length < wie; i++) { const d = K.plus(K.heute(), i); if (R.platz(d, n) >= 0) l.push(d) } return l };
})(typeof window !== 'undefined' ? window : globalThis);
