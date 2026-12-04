// REAL G HN · V4 · JAVASCRIPT: copiar este contenido en app.js
'use strict';

/* ============================================================
   01 · DATOS EDITABLES
   La plantilla conserva los datos del código que compartiste.
   Actualizá gamertags y posiciones cuando confirmés el plantel.
   La prensa es una maqueta editorial hasta incorporar material real.
   ============================================================ */
const club = {
  instagram: 'https://www.instagram.com/realghn.oficial/', // Ejemplo: https://www.instagram.com/usuario_oficial/
  tiktok: 'https://www.tiktok.com/@real.g.hn',    // Ejemplo: https://www.tiktok.com/@usuario_oficial
};

const plantilla = [
  { abrev: 'DC', posicion: 'Delantero centro', gamertag: 'FerDubon21', x: 50, y: 14 },
  { abrev: 'MCO', posicion: 'Mediocampista ofensivo', gamertag: 'faze_mayerlo', x: 50, y: 32 },
  { abrev: 'EI', posicion: 'Extremo izquierdo', gamertag: null, x: 18, y: 32 },
  { abrev: 'ED', posicion: 'Extremo derecho', gamertag: null, x: 82, y: 32 },
  { abrev: 'MC', posicion: 'Mediocentro', gamertag: null, x: 36, y: 52 },
  { abrev: 'MCD', posicion: 'Mediocentro defensivo', gamertag: null, x: 64, y: 52 },
  { abrev: 'LI', posicion: 'Lateral izquierdo', gamertag: null, x: 13, y: 72 },
  { abrev: 'DFC', posicion: 'Defensa central', gamertag: null, x: 37, y: 72 },
  { abrev: 'DFC', posicion: 'Defensa central', gamertag: null, x: 63, y: 72 },
  { abrev: 'LD', posicion: 'Lateral derecho', gamertag: null, x: 87, y: 72 },
  { abrev: 'POR', posicion: 'Portero', gamertag: null, x: 50, y: 91 },
];

const requisitos = [
  'Ganas reales de entrenar y competir.',
  'Micrófono y comunicación durante el partido.',
  'Respeto con compañeros y rivales.',
  'Disponibilidad para coordinar horarios de juego.',
];

// LA PRENSA DEL G · Cada objeto es una página del periódico.
// Cambiá los textos y poné una ruta en imagen cuando tengas fotos del club.
// Quitá maqueta: true cuando la edición contenga noticias reales confirmadas.
const escudoOficial = document.querySelector('.official-logo').src;

const prensa = {
  edicion: '00',
  maqueta: true,
  paginas: [
    {
      seccion: 'PORTADA', tipo: 'cover',
      titulo: 'EL ESCUDO QUE NOS REPRESENTA.',
      bajada: 'Real G HN presenta su identidad: competir, crecer y construir una comunidad de fútbol virtual.',
      imagen: escudoOficial, pie: 'Escudo original de Real G HN · archivo oficial del club.',
      texto: ['Disciplina, respeto, trabajo en equipo y compromiso. Esos son los cuatro valores de Real G HN, un club competitivo de EA SPORTS FC 27 (Clubes), unido por la pasión al fútbol virtual.'],
    },
    {
      seccion: 'IDENTIDAD DEL CLUB', tipo: 'editorial',
      titulo: 'Competir. Crecer. Construir comunidad.',
      bajada: 'La visión, el objetivo y los valores de nuestra presentación oficial.',
      texto: ['Nuestra visión: ser un club referente en la comunidad de Clubes de FC27. Nuestro objetivo: competir al más alto nivel, desarrollar talento y dejar huella en el fútbol virtual.', 'Nuestra identidad se sostiene en cuatro valores: disciplina, respeto, trabajo en equipo y compromiso. El club nace para competir, crecer y construir una comunidad unida por la pasión al fútbol virtual.'],
      nota: 'Fuente: presentación oficial de Real G HN. Las páginas de protagonista, entrevista y crónica siguen pendientes de contenido.',
    },
    {
      seccion: 'EL PROTAGONISTA', tipo: 'spotlight',
      titulo: 'EL NOMBRE DE LA JORNADA.',
      bajada: 'Una página entera para el jugador destacado.',
      imagen: '', pie: 'Retrato del pro · por seleccionar',
      texto: ['El protagonista se elegirá con los partidos del club. Acá irá su imagen, su gamertag y la jugada que lo hizo destacar. Sin valoraciones ni estadísticas inventadas.'],
    },
    {
      seccion: 'ENTREVISTA', tipo: 'profile',
      titulo: 'Detrás del gamertag.',
      bajada: 'Tres preguntas para conocer a quien está al otro lado del control.',
      preguntas: ['¿Qué le aportás al equipo desde tu posición?', '¿Qué jugada de la serie te quedó grabada?', '¿Con qué compañero te entendés mejor en cancha?'],
      texto: ['La entrevista aparecerá acá cuando el protagonista comparta sus respuestas.'],
    },
    {
      seccion: 'PARTIDOS', tipo: 'series',
      titulo: 'DOS VICTORIAS. UNA SERIE.',
      bajada: 'El amistoso se decide al mejor de tres.',
      texto: ['Cada serie tendrá su propio registro: rival, fecha y marcador de cada encuentro. El global cuenta partidos ganados, no goles acumulados.', 'Un 2–0 cierra la serie sin jugar el tercero. Con 1–1, el último encuentro decide quién se la lleva.'],
      nota: 'Los empates no cuentan como victoria. Si hay penales, se registra quién ganó la definición; sin una definición confirmada, la serie queda pendiente.',
    },
    {
      seccion: 'LA CRÓNICA', tipo: 'report',
      titulo: 'El partido, contado desde adentro.',
      bajada: 'Espacio reservado para la primera crónica del club.',
      imagen: '', pie: 'Captura del partido o celebración del equipo',
      texto: ['Acá se publicará el relato de la serie: el planteamiento inicial, el momento que cambió el partido y la resolución del encuentro decisivo.'],
      nota: 'Todavía no hay una crónica publicada. El historial de abajo se completa con los resultados confirmados.',
    },
  ],
};

// HISTORIAL MANUAL · Ordená las series desde la más reciente.
// Ejemplo de un objeto (copialo dentro de series y completá los datos):
// { id: 'serie-001', rival: 'Club rival', fecha: '12 nov 2026 · 21:00 HN',
//   importante: true, nota: 'Comentario de la serie',
//   juegos: [{ gf: 2, gc: 0 }, { gf: 1, gc: 2 }, { gf: 3, gc: 1 }] }
// gf/gc: goles del Real G/rival. null = partido aún no jugado.
// Si empatan y definen por penales, agregá vencedor: 'real' o 'rival'.
const series = [];

// Muestras separadas: nunca se mezclan con el historial real.
const seriesEjemplo = [
  { id: 'demo-decisivo', rival: 'Rival de ejemplo', fecha: 'DEMOSTRACIÓN · NO ES UN RESULTADO REAL', importante: true, juegos: [{gf: 3, gc: 1}, {gf: 0, gc: 2}, {gf: 2, gc: 1}], nota: 'Ejemplo: cada equipo gana un encuentro y Real G define la serie en el tercero.' },
  { id: 'demo-dos', rival: 'Rival de ejemplo', fecha: 'DEMOSTRACIÓN · NO ES UN RESULTADO REAL', juegos: [{gf: 2, gc: 1}, {gf: 1, gc: 0}], nota: 'Ejemplo: dos victorias consecutivas cierran la serie. El tercer encuentro no se juega.' },
];

/* 02 · UTILIDADES */
const $ = (selector) => document.querySelector(selector);
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}
function socialUrl(value, domain) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && (url.hostname === domain || url.hostname === `www.${domain}`) && url.pathname !== '/' ? url.href : null;
  } catch { return null; }
}
const instagram = socialUrl(club.instagram, 'instagram.com');
const tiktok = socialUrl(club.tiktok, 'tiktok.com');
function externalLink(label, href, className) {
  const link = el('a', className, label);
  link.href = href;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  return link;
}

/* 03 · NAVEGACIÓN */
const menu = $('.menu-toggle');
const navigation = $('#navigation');
function closeMenu() {
  navigation.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-label', 'Abrir menú');
}
menu.addEventListener('click', () => {
  const open = navigation.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    closeMenu();
    menu.focus();
  }
});
matchMedia('(min-width: 761px)').addEventListener('change', closeMenu);

/* 04 · PERIÓDICO: PÁGINAS, GIRO Y NAVEGACIÓN */
$('.press-tools').firstElementChild.textContent = `EDICIÓN ${prensa.edicion} · ${prensa.maqueta ? 'MAQUETA EDITORIAL' : 'LA PRENSA DEL G'}`;
$('.press-tools').lastElementChild.textContent = prensa.maqueta ? 'Identidad oficial incorporada · protagonistas y crónicas pendientes' : 'El periódico de Real G HN';
const paper = $('#newspaper');
const spread = $('#paper-spread');
const mobilePaper = matchMedia('(max-width: 760px)');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let paperIndex = 0;
let turning = false;
let turnAnimation = null;
const pageCount = () => mobilePaper.matches ? 1 : 2;

function paperImage(page, className) {
  const figure = el('figure', `paper-photo ${className || ''}`);
  if (page.imagen === escudoOficial) figure.classList.add('paper-photo-crest');
  const placeholder = el('div', 'photo-placeholder');
  placeholder.append(el('span', 'photo-registration', 'RG / ARCHIVO DEL CLUB'));
  const silhouette = el('div', 'photo-shirt');
  silhouette.append(el('span', '', page.tipo === 'spotlight' ? '?' : 'RG'));
  placeholder.append(silhouette, el('span', 'photo-waiting', 'FOTOGRAFÍA POR INCORPORAR'));
  figure.append(placeholder);
  if (page.imagen) {
    const img = el('img');
    img.alt = page.pie;
    img.src = page.imagen;
    img.addEventListener('load', () => { placeholder.hidden = true; });
    img.addEventListener('error', () => { img.hidden = true; placeholder.hidden = false; });
    figure.append(img);
  }
  figure.append(el('figcaption', '', page.pie));
  return figure;
}
function createPaperPage(page, index) {
  const sheet = el('article', `paper-page paper-${page.tipo}`);
  sheet.setAttribute('aria-label', `Página ${index + 1}: ${page.seccion}`);
  const top = el('div', 'paper-topline');
  top.append(el('span', '', 'REAL G HN'), el('span', '', `${page.seccion} / ${prensa.maqueta ? 'MAQUETA' : `ED. ${prensa.edicion}`}`));
  sheet.append(top);
  if (page.tipo === 'cover') {
    sheet.append(el('div', 'paper-masthead', 'La Prensa del G'));
    const issue = el('div', 'paper-issue');
    issue.append(el('span', '', 'CLUBES PRO · HONDURAS'), el('span', '', `EDICIÓN ${prensa.edicion}`));
    sheet.append(issue);
  } else {
    sheet.append(el('p', 'paper-section', page.seccion));
  }
  sheet.append(el('h3', 'paper-headline', page.titulo), el('p', 'paper-deck', page.bajada));
  if (['cover', 'spotlight', 'report'].includes(page.tipo)) sheet.append(paperImage(page));
  if (page.tipo === 'editorial') {
    const indexBlock = el('div', 'paper-contents');
    [['01', 'La portada'], ['03', 'El protagonista'], ['05', 'Las series']].forEach(([number, label]) => {
      const line = el('div');
      line.append(el('b', '', number), el('span', '', label));
      indexBlock.append(line);
    });
    sheet.append(indexBlock);
  }
  if (page.preguntas) {
    const questions = el('ol', 'paper-questions');
    page.preguntas.forEach(question => {
      const item = el('li');
      item.append(el('h4', '', question), el('p', '', 'Respuesta pendiente de la entrevista.'));
      questions.append(item);
    });
    sheet.append(questions);
  }
  if (page.tipo === 'series') {
    const graphic = el('div', 'paper-bo3');
    graphic.append(el('strong', '', '1 — 1'), el('span', '', 'TODO SE DEFINE EN EL TERCERO'), el('small', '', 'Esquema del formato · no es un resultado'));
    sheet.append(graphic);
  }
  const text = el('div', 'paper-body');
  page.texto.forEach(paragraph => text.append(el('p', '', paragraph)));
  sheet.append(text);
  if (page.nota) sheet.append(el('p', 'paper-note', page.nota));
  const footer = el('div', 'paper-footer');
  footer.append(el('span', '', 'LA PRENSA DEL G'), el('b', '', String(index + 1).padStart(2, '0')));
  sheet.append(footer);
  return sheet;
}
function renderPaper() {
  const count = pageCount();
  spread.replaceChildren(...prensa.paginas.slice(paperIndex, paperIndex + count).map((page, i) => createPaperPage(page, paperIndex + i)));
  $('#paper-prev').disabled = paperIndex === 0;
  $('#paper-prev-top').disabled = paperIndex === 0;
  $('#paper-next').disabled = paperIndex + count >= prensa.paginas.length;
  $('#paper-next-top').disabled = paperIndex + count >= prensa.paginas.length;
  $('#paper-status').textContent = count === 1 ? `Página ${paperIndex + 1} de ${prensa.paginas.length}` : `Páginas ${paperIndex + 1}–${Math.min(paperIndex + count, prensa.paginas.length)} de ${prensa.paginas.length}`;
  $('#paper-dots').replaceChildren();
  for (let i = 0; i < prensa.paginas.length; i += count) {
    const dot = el('button', 'paper-dot');
    dot.type = 'button';
    dot.setAttribute('aria-label', `Ir a ${prensa.paginas[i].seccion.toLowerCase()}`);
    dot.setAttribute('aria-pressed', String(i === paperIndex));
    dot.addEventListener('click', () => turnPaper(i));
    $('#paper-dots').append(dot);
  }
}
function turnPaper(target) {
  if (turning || target === paperIndex || target < 0 || target >= prensa.paginas.length) return;
  const direction = target > paperIndex ? 1 : -1;
  const oldPages = [...spread.children].map(node => node.cloneNode(true));
  const oldHeight = paper.offsetHeight;
  paperIndex = target;
  renderPaper();
  if (reducedMotion.matches || !Element.prototype.animate) return;
  turning = true;
  paper.style.minHeight = `${Math.max(oldHeight, paper.offsetHeight)}px`;
  paper.setAttribute('aria-busy', 'true');
  const leaf = el('div', `turning-leaf ${direction > 0 ? 'turn-forward' : 'turn-backward'}`);
  leaf.setAttribute('aria-hidden', 'true');
  const front = el('div', 'leaf-front');
  const back = el('div', 'leaf-back');
  const count = pageCount();
  front.append(oldPages[count === 1 ? 0 : (direction > 0 ? 1 : 0)] || oldPages[0]);
  const backPage = spread.children[count === 1 ? 0 : (direction > 0 ? 0 : 1)] || spread.lastElementChild;
  back.append(backPage.cloneNode(true));
  let stationary = null;
  if (count === 2) {
    stationary = el('div', `stationary-page ${direction > 0 ? 'stationary-left' : 'stationary-right'}`);
    stationary.setAttribute('aria-hidden', 'true');
    stationary.append(oldPages[direction > 0 ? 0 : 1]);
    paper.append(stationary);
  }
  leaf.append(front, back);
  paper.append(leaf);
  const animation = leaf.animate([{ transform: 'rotateY(0deg)' }, { transform: `rotateY(${direction > 0 ? -180 : 180}deg)` }], { duration: 1100, easing: 'cubic-bezier(.28,.05,.26,1)', fill: 'forwards' });
  turnAnimation = animation;
  const finish = () => {
    leaf.remove();
    stationary?.remove();
    paper.style.minHeight = '';
    if (turnAnimation === animation) { turning = false; turnAnimation = null; paper.removeAttribute('aria-busy'); }
  };
  animation.finished.then(finish, finish);
}
$('#paper-prev-top').addEventListener('click', () => turnPaper(paperIndex - pageCount()));
$('#paper-next-top').addEventListener('click', () => turnPaper(paperIndex + pageCount()));
$('#paper-prev').addEventListener('click', () => turnPaper(paperIndex - pageCount()));
$('#paper-next').addEventListener('click', () => turnPaper(paperIndex + pageCount()));
paper.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight') { event.preventDefault(); turnPaper(paperIndex + pageCount()); }
  if (event.key === 'ArrowLeft') { event.preventDefault(); turnPaper(paperIndex - pageCount()); }
});
let touchStart = null;
paper.addEventListener('touchstart', event => {
  if (event.touches.length === 1) touchStart = { x: event.touches[0].clientX, y: event.touches[0].clientY };
}, { passive: true });
paper.addEventListener('touchend', event => {
  if (!touchStart) return;
  const dx = event.changedTouches[0].clientX - touchStart.x;
  const dy = event.changedTouches[0].clientY - touchStart.y;
  if (Math.abs(dx) > 70 && Math.abs(dy) < 60) turnPaper(paperIndex + (dx < 0 ? pageCount() : -pageCount()));
  touchStart = null;
}, { passive: true });
mobilePaper.addEventListener('change', () => {
  if (turnAnimation) turnAnimation.cancel();
  turning = false;
  paperIndex = Math.floor(paperIndex / pageCount()) * pageCount();
  renderPaper();
});
renderPaper();

/* 05 · PLANTILLA: CANCHA, LISTA Y FICHA */
function selectPlayer(index) {
  const player = plantilla[index];
  document.querySelectorAll('[data-player]').forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.player) === index)));
  const position = el('p', 'player-position', player.posicion);
  const status = el('span', 'player-status', player.gamertag ? 'EN LA PLANTILLA' : 'CUPO DISPONIBLE');
  $('#player-info').replaceChildren(el('span', 'position-code', player.abrev), el('h3', '', player.gamertag || 'Tu lugar en el equipo'), position, status);
}
plantilla.forEach((player, index) => {
  const button = el('button', `player${player.gamertag ? '' : ' vacant'}`);
  button.type = 'button';
  button.dataset.player = index;
  button.style.left = `${player.x}%`;
  button.style.top = `${player.y}%`;
  button.setAttribute('aria-label', `${player.posicion}: ${player.gamertag || 'Cupo libre'}`);
  button.append(el('span', 'player-marker', player.abrev), el('span', 'player-name', player.gamertag || 'Disponible'));
  button.addEventListener('click', () => selectPlayer(index));
  $('#plantilla-grid').append(button);
  const row = el('button', 'player-row');
  row.type = 'button';
  row.dataset.player = index;
  row.append(el('b', '', player.abrev), el('strong', '', player.gamertag || 'Cupo libre'), el('span', '', player.posicion));
  row.addEventListener('click', () => selectPlayer(index));
  $('#player-list').append(row);
});
selectPlayer(0);
$('#contador').textContent = String(plantilla.filter(player => player.gamertag).length).padStart(2, '0');
document.querySelectorAll('[data-view]').forEach(button => {
  button.addEventListener('click', () => {
    const isPitch = button.dataset.view === 'pitch';
    $('#pitch-view').hidden = !isPitch;
    $('#list-view').hidden = isPitch;
    document.querySelectorAll('[data-view]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  });
});

/* 06 · SERIES AL MEJOR DE TRES */
// Función pura: el global se calcula por victorias, nunca por suma de goles.
function resolveSeries(games) {
  let real = 0;
  let rival = 0;
  let unresolved = false;
  const slots = [];
  for (let i = 0; i < 3; i++) {
    if (real === 2 || rival === 2) { slots.push({ state: 'unnecessary' }); continue; }
    const game = games[i];
    if (!game || game.gf === null || game.gc === null || !Number.isInteger(game.gf) || !Number.isInteger(game.gc) || game.gf < 0 || game.gc < 0) {
      slots.push({ state: 'pending' });
      continue;
    }
    const winner = game.gf > game.gc ? 'real' : game.gc > game.gf ? 'rival' : (['real', 'rival'].includes(game.vencedor) ? game.vencedor : null);
    if (winner === 'real') real++;
    else if (winner === 'rival') rival++;
    else unresolved = true;
    slots.push({ state: winner ? 'played' : 'draw', gf: game.gf, gc: game.gc, winner, penalties: game.gf === game.gc && Boolean(winner) });
  }
  return { real, rival, slots, finished: real === 2 || rival === 2, unresolved };
}
let matchFilter = 'upcoming';
let showDemo = false;
function seriesCard(seriesItem, isDemo) {
  const score = resolveSeries(seriesItem.juegos);
  const card = el('article', 'series-card');
  const header = el('div', 'series-card-head');
  header.append(el('span', '', isDemo ? 'SERIE DE EJEMPLO' : 'AMISTOSO · BO3'), el('span', '', seriesItem.fecha));
  if (seriesItem.importante) header.append(el('b', '', 'DESTACADA'));
  const main = el('div', 'series-main');
  const realTeam = el('div', 'series-team');
  const crest = el('img', 'series-official-logo');
  crest.src = escudoOficial;
  crest.alt = 'Escudo oficial de Real G HN';
  realTeam.append(crest, el('h3', '', 'Real G HN'));
  const otherTeam = el('div', 'series-team rival-team');
  otherTeam.append(el('span', 'team-badge unknown', seriesItem.rival.slice(0,2).toUpperCase()), el('h3', '', seriesItem.rival));
  const global = el('div', 'series-global');
  const status = score.finished ? (score.real === 2 ? 'SERIE GANADA' : 'SERIE PERDIDA') : score.unresolved ? 'DEFINICIÓN PENDIENTE' : score.real === 1 && score.rival === 1 ? 'AL TERCER PARTIDO' : 'SERIE ABIERTA';
  global.append(el('small', '', 'GLOBAL DE VICTORIAS'), el('strong', '', `${score.real} – ${score.rival}`), el('span', score.finished && score.real === 2 ? 'series-win' : '', status));
  main.append(realTeam, global, otherTeam);
  const games = el('div', 'series-games');
  score.slots.forEach((game, i) => {
    const slot = el('div', `series-game game-${game.state}`);
    slot.append(el('span', 'game-label', `PARTIDO 0${i + 1}`));
    if (game.state === 'pending' || game.state === 'unnecessary') {
      slot.append(el('strong', '', '—'), el('small', '', game.state === 'unnecessary' ? 'No fue necesario' : 'Por jugar'));
    } else {
      slot.append(el('strong', '', `${game.gf} : ${game.gc}`), el('small', '', game.winner === 'real' ? `Victoria${game.penalties ? ' por penales' : ''}` : game.winner === 'rival' ? `Derrota${game.penalties ? ' por penales' : ''}` : 'Empate · definición pendiente'));
    }
    games.append(slot);
  });
  card.append(header, main, games);
  if (seriesItem.nota) card.append(el('p', 'series-note', seriesItem.nota));
  return card;
}
function renderMatches() {
  const container = $('#match-content');
  container.replaceChildren();
  $('#series-demo').setAttribute('aria-pressed', String(showDemo));
  $('#series-demo').textContent = showDemo ? 'Cerrar ejemplos ×' : 'Ver ejemplo de una serie →';
  if (showDemo) {
    container.append(el('p', 'demo-notice', 'MODO EJEMPLO · Estos marcadores son ficticios y no pertenecen al historial del club.'));
    seriesEjemplo.forEach(item => container.append(seriesCard(item, true)));
    return;
  }
  const visible = series.filter(item => matchFilter === 'results' ? resolveSeries(item.juegos).finished : !resolveSeries(item.juegos).finished);
  if (visible.length) visible.forEach(item => container.append(seriesCard(item, false)));
  else {
    const empty = el('div', 'series-empty');
    empty.append(el('span', 'empty-series-number', '— : —'), el('h3', '', matchFilter === 'results' ? 'EL HISTORIAL TODAVÍA ESTÁ VACÍO.' : 'LA PRÓXIMA SERIE AÚN NO ESTÁ CONFIRMADA.'), el('p', '', matchFilter === 'results' ? 'Las series cerradas aparecerán con sus dos o tres encuentros y el global de victorias.' : 'Cuando haya rival y fecha, vas a encontrar acá los tres encuentros de la serie.'));
    container.append(empty);
  }
}
document.querySelectorAll('[data-matches]').forEach(button => button.addEventListener('click', () => {
  matchFilter = button.dataset.matches;
  showDemo = false;
  document.querySelectorAll('[data-matches]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  renderMatches();
}));
$('#series-demo').addEventListener('click', () => { showDemo = !showDemo; renderMatches(); });
renderMatches();

/* 07 · PRESENTACIÓN DEL JUGADOR (SIN ENVÍO AUTOMÁTICO) */
requisitos.forEach(requirement => $('#requisitos').append(el('li', '', requirement)));
$('#join-form').addEventListener('submit', event => {
  event.preventDefault();
  const gamertag = $('#gamertag').value.trim();
  const availability = $('#availability').value.trim();
  if (!gamertag || !availability) {
    const field = !gamertag ? $('#gamertag') : $('#availability');
    field.setCustomValidity('Escribí este dato para preparar el mensaje.');
    field.reportValidity();
    return;
  }
  $('#application-text').value = `¡Hola, Real G HN! Quiero formar parte del equipo.\n\nGamertag: ${gamertag}\nPosición: ${$('#position').value}\nPlataforma: ${$('#platform').value}\nDisponibilidad: ${availability}\nEstilo de juego: ${$('#playstyle').value.trim() || 'Por conversar'}\n\n¿Podemos coordinar una prueba?`;
  $('#application').hidden = false;
  $('#copy-status').textContent = '';
  $('#application-text').focus();
});
['#gamertag', '#availability'].forEach(selector => $(selector).addEventListener('input', event => event.target.setCustomValidity('')));
$('#copy-message').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText($('#application-text').value);
    $('#copy-status').textContent = 'Mensaje copiado. Pegalo en tu conversación con el club.';
  } catch {
    $('#application-text').focus();
    $('#application-text').select();
    $('#copy-status').textContent = 'Seleccionamos el mensaje. Usá Copiar o Ctrl+C para guardarlo.';
  }
});
if (instagram) $('#contact-destination').append(externalLink('Abrir Instagram del club →', instagram, 'text-link'));
else $('#contact-destination').textContent = 'El enlace oficial del club todavía no está publicado. Podés copiar el mensaje y enviarlo por el contacto que ya tengás.';

/* 08 · REDES, ESCUDO Y AÑO */
[['Instagram', instagram], ['TikTok', tiktok]].forEach(([name, url]) => {
  const item = url ? externalLink(`${name} →`, url, 'social-item') : el('div', 'social-item', name);
  if (!url) item.append(el('small', '', 'Enlace oficial pendiente'));
  $('#social-links').append(item);
});
document.querySelectorAll('[data-club-logo]').forEach(img => { img.src = escudoOficial; });
$('#year').textContent = new Date().getFullYear();

/* 09 · FICHA DE PRUEBA EN VIVO */
function updateTrialCard() {
  $('#card-name').textContent = $('#gamertag').value.trim() || 'TU GAMERTAG';
  $('#card-position').textContent = $('#position').value || '?';
  $('#card-role').textContent = $('#position').value || 'POSICIÓN';
  $('#card-platform').textContent = $('#platform').value || 'PLATAFORMA';
}
['#gamertag', '#position', '#platform'].forEach(selector => $(selector).addEventListener('input', updateTrialCard));
updateTrialCard();
