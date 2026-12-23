// A lata tocada pinta a parede e troca o chalé mostrado.
const z = document.querySelector('.z-pinta');
if (z) z.querySelectorAll('.z-latas button').forEach(b => b.addEventListener('click', () => { const v = b.dataset.cor; z.dataset.cor = v; z.querySelectorAll('.z-latas button').forEach(x => x.setAttribute('aria-pressed', x === b)); z.querySelectorAll('[data-de]').forEach(x => x.classList.toggle('on', x.dataset.de === v)); }));
