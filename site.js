/* Giba's Floor | comportamento compartilhado */
(() => {
  'use strict';


  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];


  // Sombra no topo ao rolar
  const topo = $('#topo');
  const rolar = () => topo.classList.toggle('sombra', scrollY > 8);
  addEventListener('scroll', rolar, { passive: true }); rolar();

  // Menu no celular
  const btn = $('#menuBtn');
  btn.addEventListener('click', () => {
    const ab = topo.classList.toggle('aberto');
    btn.setAttribute('aria-expanded', ab);
    btn.querySelector('.sr').textContent = ab ? 'Fechar menu' : 'Abrir menu';
    $('#menuIco').setAttribute('d', ab ? 'M5 5l14 14M19 5L5 19' : 'M3 7h18M3 12h18M3 17h18');
    document.body.style.overflow = ab ? 'hidden' : '';
  });
  $$('#nav a').forEach(a => a.addEventListener('click', () => { if (topo.classList.contains('aberto')) btn.click(); }));

  // Janela do hero (só na página inicial): a marca ampliada, com uma foto dentro das tábuas
  const jan = $('#janela');
  if (jan) {
    const FOTO = 'https://images.unsplash.com/photo-1618582383736-ed9080511254?auto=format&fit=crop&w=1400&q=80';
    const C = 280, BASE = 400, W = 74, GAP = 32, X0 = C - (5 * W + 4 * GAP) / 2;
    const telhado = x => 10 + 0.75 * Math.abs(x - C);
    let defs = '', barras = '';
    for (let i = 0; i < 5; i++) {
      const x1 = X0 + i * (W + GAP), x2 = x1 + W;
      const pts = i === 2
        ? `${x1},${telhado(x1)} ${C},${telhado(C)} ${x2},${telhado(x2)} ${x2},${BASE} ${x1},${BASE}`
        : `${x1},${telhado(x1)} ${x2},${telhado(x2)} ${x2},${BASE} ${x1},${BASE}`;
      defs += `<clipPath id="b${i}"><polygon points="${pts}"/></clipPath>`;
      const tinta = i % 2 ? 'rgba(174,126,85,.25)' : 'rgba(224,150,86,.10)';
      barras += `<g class="barra" style="--i:${[0, 1, 2, 1, 0][i]}"><g clip-path="url(#b${i})"><image href="${FOTO}" width="560" height="${BASE}" preserveAspectRatio="xMidYMid slice"/><rect width="560" height="${BASE}" fill="${tinta}"/></g></g>`;
    }
    const xs = [6, 106, 116, 216, 226, 334, 344, 444, 454, 554], k = xs.map(x => (x - C) / 205);
    const at = (j, y) => C + k[j] * (y - 300);
    const quad = (j, y1, y2, cor, i) => `<polygon class="peca" style="--i:${i}" fill="${cor}" points="${at(j, y1)},${y1} ${at(j + 1, y1)},${y1} ${at(j + 1, y2)},${y2} ${at(j, y2)},${y2}"/>`;
    let piso = '';
    const coresA = ['#AE7E55', '#E09656', '#E09656', '#E09656', '#AE7E55'];
    [0, 2, 4, 6, 8].forEach((j, n) => { piso += quad(j, 412, 428, coresA[n], Math.abs(2 - n)); });
    [0, 2, 4, 6, 8].forEach((j, n) => { piso += quad(j, 440, n === 2 ? 540 : 505, n === 2 ? '#AE7E55' : '#E09656', 3 + Math.abs(2 - n)); });
    jan.innerHTML = `<defs>${defs}<clipPath id="corte"><rect x="-10" y="-10" width="580" height="${BASE + 10}"/></clipPath></defs><g clip-path="url(#corte)">${barras}</g>${piso}`;
  }

  const ano = $('#ano'); if (ano) ano.textContent = new Date().getFullYear();
})();
