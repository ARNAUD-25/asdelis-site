/* Site ASDELIS — script commun à toutes les pages.
   Les textes et photos viennent des fichiers data/*.json, modifiables depuis /admin. */

const PAGES = [
  ['/index.html', 'Accueil'],
  ['/qui-sommes-nous.html', 'Qui sommes-nous'],
  ['/ecoles.html', 'Nos écoles'],
  ['/coordination.html', 'Coordination'],
  ['/actualites.html', 'Actualités'],
  ['/agenda.html', 'Agenda'],
  ['/galerie.html', 'Galerie'],
  ['/contact.html', 'Contact'],
];
const FICHIERS = ['accueil', 'histoire', 'ecoles', 'missions', 'bureau', 'actualites', 'galerie', 'contact', 'agenda'];

const $ = id => document.getElementById(id);
const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const get = (o, p) => p.split('.').reduce((a, k) => a && a[k], o);
const paras = t => esc(t).split(/\n\s*\n/).map(p => `<p>${p.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>')}</p>`).join('');
const slug = t => String(t).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const current = '/' + ((location.pathname.split('/').pop() || 'index').replace(/\.html$/, '') || 'index') + '.html';

/* ---------- En-tête et pied de page communs ---------- */
document.body.insertAdjacentHTML('afterbegin', `
<header id="top">
  <nav class="wrap nav">
    <a href="/index.html" class="brand"><img src="/images/logo.png" alt="Logo ASDELIS">ASDELIS</a>
    <button class="burger" aria-label="Menu">☰</button>
    <ul class="menu">${PAGES.map(([h, t]) => `<li><a href="${h}"${h === current || (current === '/article.html' && h === '/actualites.html') ? ' class="active"' : ''}>${t}</a></li>`).join('')}<li><a class="btn-espace espaceBtn" target="_blank" rel="noopener">Espace membres</a></li></ul>
  </nav>
</header>`);
document.body.insertAdjacentHTML('beforeend', `
<footer>
  <div class="wrap">
    <div class="footer-grid">
      <div><div class="footer-brand"><img src="/images/logo.png" alt="">ASDELIS</div>
        <p>Anciens de Shaumba &amp; Lisanga. La puissance de notre communauté, au service de notre avenir.</p>
        <div class="social" id="footSocial"></div></div>
      <div><h4>Le site</h4>${PAGES.slice(0, 4).map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}</div>
      <div><h4>&nbsp;</h4>${PAGES.slice(4).map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}</div>
    </div>
    © ${new Date().getFullYear()} <strong>ASDELIS</strong> — Tous droits réservés.
  </div>
</footer>`);

const menu = document.querySelector('.menu');
document.querySelector('.burger').onclick = () => menu.classList.toggle('open');
const hd = $('top');
const solid = () => hd.classList.toggle('solid', scrollY > 40);
addEventListener('scroll', solid); solid();

/* ---------- Animations d'apparition ---------- */
let io;
function observe() {
  io = io || new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .1 });
  document.querySelectorAll('.reveal:not(.in)').forEach(el => io.observe(el));
}

/* ---------- Réseaux sociaux ---------- */
const RS = {
  facebook: ['Facebook', '<path d="M14 8h3V4h-3c-2.8 0-4 1.7-4 4.3V10H7v4h3v8h4v-8h3l1-4h-4V8.6c0-.4.2-.6.6-.6z"/>'],
  instagram: ['Instagram', '<path d="M12 7a5 5 0 100 10 5 5 0 000-10zm0 8a3 3 0 110-6 3 3 0 010 6zm5.2-9.4a1.2 1.2 0 100 2.4 1.2 1.2 0 000-2.4zM16 2H8a6 6 0 00-6 6v8a6 6 0 006 6h8a6 6 0 006-6V8a6 6 0 00-6-6zm4 14a4 4 0 01-4 4H8a4 4 0 01-4-4V8a4 4 0 014-4h8a4 4 0 014 4z"/>'],
  linkedin: ['LinkedIn', '<path d="M4 3a2 2 0 110 4 2 2 0 010-4zM2.5 9h3v12h-3zM9 9h2.9v1.7h.1c.4-.8 1.4-1.9 3.1-1.9 3.3 0 3.9 2.2 3.9 5V21h-3v-6.4c0-1.5 0-3.4-2.1-3.4s-2.4 1.6-2.4 3.3V21H9z"/>'],
  youtube: ['YouTube', '<path d="M23 7.2a3 3 0 00-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 001 7.2 31 31 0 00.5 12a31 31 0 00.5 4.8 3 3 0 002.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 002.1-2.1 31 31 0 00.5-4.8 31 31 0 00-.5-4.8zM9.7 15.1V8.9l5.6 3.1z"/>'],
  tiktok: ['TikTok', '<path d="M19.6 6.8A4.8 4.8 0 0116.5 3h-3.3v12.5a2.7 2.7 0 11-2.7-2.7c.3 0 .6 0 .8.1V9.5a6 6 0 105.2 6V9.4a8 8 0 004.6 1.4V7.5a4.8 4.8 0 01-1.5-.7z"/>'],
  groupe_whatsapp: ['Groupe WhatsApp', '<path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.2c-.2.2-.3.2-.6.1a8.2 8.2 0 01-4-3.5c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6a1.1 1.1 0 00-.8.4 3.4 3.4 0 00-1 2.5 5.9 5.9 0 001.2 3.1 13.5 13.5 0 005.2 4.6c1.9.8 2.7.9 3.6.7a3.1 3.1 0 002-1.4 2.5 2.5 0 00.2-1.4c-.1-.2-.3-.3-.6-.4zM12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.3a8.3 8.3 0 01-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.3 8.3 0 1112 20.3z"/>'],
};
const icon = path => `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">${path}</svg>`;
const socialLinks = r => Object.entries(RS).filter(([k]) => r && safeUrl(r[k])).map(([k, [n, ic]]) => `<a href="${esc(safeUrl(r[k]))}" target="_blank" rel="noopener" aria-label="${n}" title="${n}">${icon(ic)}</a>`).join('');

/* ---------- Agenda ---------- */
const MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const gcal = e => {
  const d = e.date.replace(/-/g, ''), h = /^\d{1,2}:\d{2}$/.test(e.heure || '') ? e.heure.padStart(5, '0').replace(':', '') : '';
  const dates = h ? `${d}T${h}00/${d}T${String(Math.min(23, +h.slice(0, 2) + 2)).padStart(2, '0')}${h.slice(2)}00` : `${d}/${d}`;
  return 'https://calendar.google.com/calendar/render?action=TEMPLATE&ctz=Africa/Kinshasa&text=' + encodeURIComponent(e.titre) + '&dates=' + dates + '&details=' + encodeURIComponent(e.description || '') + '&location=' + encodeURIComponent(e.lieu || '');
};
const evt = (e, passe) => {
  const [y, m, j] = e.date.split('-');
  return `<div class="event reveal${passe ? ' past' : ''}"><div class="event-date"><b>${+j}</b><span>${MOIS[+m - 1]} ${y}</span></div>
    <div class="event-body"><h3>${esc(e.titre)}</h3><div class="event-meta">${e.heure ? '🕒 ' + esc(e.heure) + ' · ' : ''}${e.lieu ? '📍 ' + esc(e.lieu) : ''}</div><p>${esc(e.description)}</p>
    ${passe ? '' : `<a class="read" href="${gcal(e)}" target="_blank" rel="noopener">+ Ajouter à mon agenda Google</a>`}</div></div>`;
};

/* ---------- Gabarits réutilisables ---------- */
const T = {
  carte: c => `<div class="card reveal"><div class="ic">${esc(c.icone)}</div><h3>${esc(c.titre)}</h3><p>${esc(c.texte)}</p></div>`,
  membre: m => `<div class="member reveal"><img src="${esc(m.photo)}" alt="${esc(m.nom)}" loading="lazy"><div><small>${esc(m.role)}</small><h3>${esc(m.nom)}</h3></div></div>`,
  actu: a => `<article class="post reveal"><a href="/article.html?a=${a._slug}"><img src="${esc(a.image)}" alt="" loading="lazy"></a><div><time>${esc(a.date)}</time><h3>${esc(a.titre)}</h3><p>${esc(a.texte)}</p><a class="read" href="/article.html?a=${a._slug}">Lire la suite →</a></div></article>`,
  valeur: v => `<div class="value"><strong>${esc(v.titre)}</strong><small>${esc(v.texte)}</small></div>`,
};
const fill = (id, html) => { const el = $(id); if (el) el.innerHTML = html; };

/* ---------- Chargement des données et remplissage de la page ---------- */
// Liens venant de l'admin : seuls http(s), mailto et les chemins du site sont acceptés
const safeUrl = u => /^(https?:\/\/|mailto:|\/)/i.test(String(u || '').trim()) ? String(u).trim() : '';
const arr = v => Array.isArray(v) ? v : [];
const DATE_OK = /^\d{4}-\d{2}-\d{2}$/;
const MOIS_FR = ['janvier', 'fevrier', 'mars', 'avril', 'mai', 'juin', 'juillet', 'aout', 'septembre', 'octobre', 'novembre', 'decembre'];
// Transforme « 18 octobre 2026 », « 2026-10-18 » ou « 18/10/2026 » en nombre (AAAAMMJJ) ; null si la date n'est pas lisible
const dateNum = t => {
  const x = String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  let m;
  if ((m = x.match(/(\d{4})-(\d{2})-(\d{2})/))) return +m[1] * 10000 + +m[2] * 100 + +m[3];
  if ((m = x.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/))) return +m[3] * 10000 + +m[2] * 100 + +m[1];
  if ((m = x.match(/(\d{1,2})\s*(?:er)?\s+([a-z]+)\.?\s+(\d{4})/))) { const i = MOIS_FR.findIndex(n => n.startsWith(m[2].slice(0, 3)) && m[2].length >= 3 && n.startsWith(m[2].slice(0, Math.min(m[2].length, 4)))); if (i >= 0) return +m[3] * 10000 + (i + 1) * 100 + +m[1]; }
  return null;
};

// Chaque section est remplie séparément : une erreur dans l'une n'empêche pas les autres de s'afficher
const section = (nom, fn) => { try { fn(); } catch (e) { console.warn('Section « ' + nom + ' » non affichée :', e); } };

// Un fichier de données manquant ou abîmé n'empêche pas le reste du site de s'afficher
Promise.all(FICHIERS.map(f => fetch(`/data/${f}.json?v=${Date.now()}`).then(r => r.ok ? r.json() : {}).catch(() => ({ __erreur: f }))))
  .then(a => {
    if (a.every(x => x.__erreur)) throw new Error('aucune donnée');
    return Object.assign({}, ...a);
  })
  .then(d => {
    // Adresse unique pour chaque actualité, même si deux titres sont identiques
    const vus = {};
    arr(d.actualites).forEach(a => { const b = slug(a.titre || 'article') || 'article'; vus[b] = (vus[b] || 0) + 1; a._slug = vus[b] > 1 ? b + '-' + vus[b] : b; });

    // Actualités classées par date, la plus récente en premier (une date illisible place l'actualité en dernier)
    d.actualites = arr(d.actualites).map((a, i) => ({ a, i, n: dateNum(a.date) })).sort((x, y) => (y.n ?? -1) - (x.n ?? -1) || x.i - y.i).map(o => o.a);

    section('textes', () => document.querySelectorAll('[data-t]').forEach(el => el.textContent = get(d, el.dataset.t) || ''));
    section('accueil', () => { if ($('heroBg') && d.accueil?.image) $('heroBg').style.backgroundImage = `url("${encodeURI(d.accueil.image)}")`; });
    section('chiffres', () => fill('chiffres', arr(d.chiffres).map(c => `<div class="stat"><b>${esc(c.nombre)}</b><span>${esc(c.libelle)}</span></div>`).join('')));
    section('images', () => document.querySelectorAll('[data-img]').forEach(im => { const v = get(d, im.dataset.img); if (v) im.src = v; }));
    section('histoire', () => {
      const t = d.histoire?.texte || '';
      fill('histTexte', paras(t));
      fill('histIntro', paras(t.split(/\n\s*\n/)[0]));
      // Photos à côté du texte : la photo principale puis toutes les autres, dans l'ordre de la liste
      const ph = [d.histoire?.image, ...arr(d.histoire?.photos).map(p => p && p.image)].filter(Boolean);
      if ($('histPhotos') && ph.length) {
        $('histPhotos').className = 'collage reveal n' + Math.min(ph.length, 7);
        $('histPhotos').innerHTML = ph.map(u => `<img src="${esc(u)}" alt="Photo ASDELIS" loading="lazy">`).join('');
      }
      fill('valeurs', arr(d.histoire?.valeurs).map(T.valeur).join(''));
    });
    section('ambition', () => fill('cartes', arr(d.missions?.cartes).map(T.carte).join('')));
    section('écoles', () => {
      fill('ecolesGrid', arr(d.ecoles).map((e, i) => `<a href="/ecoles.html" class="school ${i % 2 ? 'red' : ''} reveal"><img src="${esc(e.image)}" alt="${esc(e.nom)}"><div><h3>${esc(e.nom)}</h3><p>${esc(e.texte)}</p></div></a>`).join(''));
      fill('ecolesDetail', arr(d.ecoles).map(e => `<div class="school-detail"><div class="photo-frame reveal"><img src="${esc(e.image)}" alt="${esc(e.nom)}"></div><div class="reveal"><div class="kicker">École</div><h2 class="title">${esc(e.nom)}</h2><div class="lead">${paras(e.texte)}</div></div></div>`).join(''));
    });
    section('bureau', () => fill('team', arr(d.bureau).map(T.membre).join('')));
    section('conseil', () => { fill('conseil', arr(d.conseil).map(T.membre).join('')); if (!arr(d.conseil).length && $('conseilSec')) $('conseilSec').style.display = 'none'; });
    section('actualités', () => {
      const vide = '<p class="lead">Aucune actualité pour le moment.</p>';
      fill('news', arr(d.actualites).map(T.actu).join('') || vide);
      fill('newsLast', arr(d.actualites).slice(0, 3).map(T.actu).join('') || vide);
    });

    // Galerie (page complète ou aperçu de 6 photos)
    section('galerie', () => {
      const gal = $('gallery'); if (!gal) return;
      const lim = gal.dataset.limit ? +gal.dataset.limit : 999;
      gal.innerHTML = arr(d.galerie).filter(g => g.image).slice(0, lim).map(g => `<figure><img src="${esc(g.image)}" alt="${esc(g.legende)}" loading="lazy" data-cap="${esc(g.legende)}">${g.legende ? `<figcaption>${esc(g.legende)}</figcaption>` : ''}</figure>`).join('') || '<p class="lead">Les photos arrivent bientôt.</p>';
      gal.querySelectorAll('img').forEach(im => im.onclick = () => { $('lbimg').src = im.src; $('lbcap').textContent = im.dataset.cap; $('lb').classList.add('on'); });
    });

    // Article seul
    section('article', () => {
      if (!$('article')) return;
      const a = arr(d.actualites).find(x => x._slug === new URLSearchParams(location.search).get('a'));
      if (a) {
        document.title = a.titre + ' — ASDELIS';
        $('artTitre').textContent = a.titre; $('artDate').textContent = a.date || '';
        $('article').innerHTML = `${a.image ? `<img class="cover" src="${esc(a.image)}" alt="">` : ''}${paras(a.corps || a.texte)}<div class="share"><span>Partager :</span>
          <a target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(a.titre + ' ' + location.href)}">${icon(RS.groupe_whatsapp[1])} WhatsApp</a>
          <a target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(location.href)}">${icon(RS.facebook[1])} Facebook</a>
          <a target="_blank" rel="noopener" href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(location.href)}">${icon(RS.linkedin[1])} LinkedIn</a></div>
          <a class="back" href="/actualites.html">← Toutes les actualités</a>`;
        const ph = arr(a.photos).filter(p => p && p.image);
        if (ph.length && $('artPhotos')) {
          $('artPhotos').innerHTML = `<div class="kicker">Photos</div><h2 class="title">${ph.length} photo${ph.length > 1 ? 's' : ''} de l'événement</h2><div class="gallery">${ph.map(p => `<figure><img src="${esc(p.image)}" alt="${esc(p.legende)}" loading="lazy" data-cap="${esc(p.legende)}">${p.legende ? `<figcaption>${esc(p.legende)}</figcaption>` : ''}</figure>`).join('')}</div>`;
          $('artPhotos').querySelectorAll('img').forEach(im => im.onclick = () => { $('lbimg').src = im.src; $('lbcap').textContent = im.dataset.cap; $('lb').classList.add('on'); });
        }
      } else {
        document.title = 'Article introuvable — ASDELIS';
        $('artTitre').textContent = 'Article introuvable';
        $('article').innerHTML = '<p>Cet article n\'existe pas ou a été déplacé.</p><a class="back" href="/actualites.html">← Toutes les actualités</a>';
      }
    });

    // Agenda : date du jour à l'heure de Kinshasa ; les événements sans date valide sont ignorés
    section('agenda', () => {
      const auj = new Date().toLocaleDateString('sv-SE', { timeZone: 'Africa/Kinshasa' });
      const ev = arr(d.evenements).filter(e => DATE_OK.test(String(e.date || '').slice(0, 10))).map(e => ({ ...e, date: String(e.date).slice(0, 10) })).sort((a, b) => a.date.localeCompare(b.date));
      const avenir = ev.filter(e => e.date >= auj), passes = ev.filter(e => e.date < auj).reverse();
      const vide = '<p class="lead">Aucun événement prévu pour le moment.</p>';
      fill('agendaAvenir', avenir.map(e => evt(e)).join('') || vide);
      fill('agendaPasses', passes.map(e => evt(e, true)).join(''));
      if ($('agendaPassesBloc')) $('agendaPassesBloc').style.display = passes.length ? '' : 'none';
      fill('agendaProchains', avenir.slice(0, 3).map(e => evt(e)).join('') || vide);
    });

    // Réseaux sociaux, Espace membres, inscription et contact
    section('réseaux', () => {
      fill('footSocial', socialLinks(d.reseaux));
      fill('pageSocial', socialLinks(d.reseaux) || '<span class="lead">Nos réseaux sociaux arrivent bientôt.</span>');
    });
    section('liens LIBOTA', () => {
      const r = d.rejoindre || {}, join = safeUrl(r.lien), esp = safeUrl(r.lien_espace) || join;
      document.querySelectorAll('.espaceBtn').forEach(b => { if (esp) b.href = esp; else b.parentElement.style.display = 'none'; });
      document.querySelectorAll('.joinBtn').forEach(b => { if (join) b.href = join; else b.style.display = 'none'; });
      document.querySelectorAll('.joinTxt').forEach(b => b.textContent = join.replace(/^https?:\/\//, ''));
    });
    section('contact', () => {
      const c = d.contact || {};
      if ($('mail')) { $('mail').textContent = c.email || ''; if (c.email) $('mail').href = 'mailto:' + c.email; }
      if ($('wa')) {
        const num = String(c.whatsapp || '').replace(/\D/g, '');
        $('wa').textContent = c.whatsapp || '';
        if (num.length >= 9) $('wa').href = 'https://wa.me/' + num; else $('wa').removeAttribute('href');
      }
    });
    observe();
  })
  .catch(() => document.body.insertAdjacentHTML('afterbegin', '<p style="background:#c8282e;color:#fff;padding:10px;text-align:center;position:relative;z-index:99">Contenu introuvable : le site doit être ouvert depuis un serveur (Netlify), pas en double-cliquant sur le fichier.</p>'));
observe();

/* ---------- Constellation animée (page d'accueil et bandeaux) ---------- */
document.querySelectorAll('canvas.stars').forEach(c => {
  const x = c.getContext('2d'); let P = [];
  const size = () => { c.width = c.offsetWidth; c.height = c.offsetHeight; P = Array.from({ length: Math.min(90, c.width / 14) }, () => ({ x: Math.random() * c.width, y: Math.random() * c.height, vx: (Math.random() - .5) * .3, vy: (Math.random() - .5) * .3, g: Math.random() < .3 })); };
  const draw = () => {
    x.clearRect(0, 0, c.width, c.height);
    for (const p of P) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > c.width) p.vx *= -1; if (p.y < 0 || p.y > c.height) p.vy *= -1; x.fillStyle = p.g ? '#f0d77a' : '#9fb8ff'; x.beginPath(); x.arc(p.x, p.y, 1.6, 0, 7); x.fill(); }
    for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
      const dd = Math.hypot(P[i].x - P[j].x, P[i].y - P[j].y);
      if (dd < 130) { x.strokeStyle = `rgba(140,170,255,${(1 - dd / 130) * .35})`; x.beginPath(); x.moveTo(P[i].x, P[i].y); x.lineTo(P[j].x, P[j].y); x.stroke(); }
    }
    requestAnimationFrame(draw);
  };
  addEventListener('resize', size); size(); draw();
});
