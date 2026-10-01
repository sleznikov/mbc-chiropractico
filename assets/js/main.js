/* ============================================================
   MBC Chiropractico — interazioni di pagina
   Nessuna dipendenza esterna.
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Menu mobile ---------- */
  var nav = document.getElementById('nav');
  var toggle = document.getElementById('navToggle');

  if (nav && toggle) {
    var scrim = document.createElement('div');
    scrim.className = 'nav-scrim';
    document.body.appendChild(scrim);

    var setNav = function (open) {
      nav.classList.toggle('is-open', open);
      scrim.classList.toggle('is-on', open);
      document.body.classList.toggle('nav-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.querySelector('.sr-only').textContent = open ? 'Chiudi il menu' : 'Apri il menu';
    };

    toggle.addEventListener('click', function () {
      setNav(toggle.getAttribute('aria-expanded') !== 'true');
    });
    scrim.addEventListener('click', function () { setNav(false); });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setNav(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setNav(false);
    });
    // se si torna a desktop con il menu aperto
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1024) setNav(false);
    });
  }

  /* ---------- Header in scroll ---------- */
  var header = document.getElementById('header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-stuck', window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Comparsa progressiva ---------- */
  var reveals = document.querySelectorAll('.reveal');

  if (!('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    // ritardo a cascata fra elementi fratelli dello stesso gruppo
    var counts = new Map();
    reveals.forEach(function (el) {
      var parent = el.parentNode;
      var i = counts.get(parent) || 0;
      counts.set(parent, i + 1);
      el.style.setProperty('--d', Math.min(i, 5) * 80 + 'ms');
    });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Voce di menu attiva ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav__list a[href^="#"]'));
  var sections = links
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) {
          a.classList.toggle('is-active', a.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Anno nel footer ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* ------------------------------------------------------------
     MODULO CONTATTI
     Al momento apre il client di posta dell'utente con il
     messaggio gia' compilato: funziona senza alcun server.
     Per ricevere i messaggi direttamente nella casella, vedi
     il README (sezione "Modulo contatti").
     ------------------------------------------------------------ */
  var DESTINATARIO = 'INSERIRE@EMAIL.it'; /* TODO: email dello studio */

  var form = document.getElementById('contactForm');
  var status = document.getElementById('formStatus');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        if (status) {
          status.textContent = 'Controlla i campi obbligatori.';
          status.className = 'form__status is-err';
        }
        return;
      }

      var d = new FormData(form);
      var oggetto = 'Richiesta dal sito — ' + (d.get('topic') || 'Contatto');
      var corpo =
        'Nome: ' + (d.get('name') || '') + '\n' +
        'Email: ' + (d.get('email') || '') + '\n' +
        'Telefono: ' + (d.get('phone') || '-') + '\n' +
        'Motivo: ' + (d.get('topic') || '-') + '\n\n' +
        (d.get('message') || '');

      window.location.href =
        'mailto:' + DESTINATARIO +
        '?subject=' + encodeURIComponent(oggetto) +
        '&body=' + encodeURIComponent(corpo);

      if (status) {
        status.textContent = 'Si aprirà il tuo programma di posta con il messaggio già pronto.';
        status.className = 'form__status is-ok';
      }
    });
  }
})();
