/* Éclipse Gaming — comportements du site (menu mobile, filtre du calendrier, onglets des équipes). */
(function () {
  'use strict';

  /* ---- Menu mobile ---- */
  var menuBtn = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---- Filtre du calendrier (accueil) ---- */
  var chips = document.querySelectorAll('[data-filter]');
  var rows = document.querySelectorAll('[data-game]');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var f = chip.getAttribute('data-filter');
      chips.forEach(function (c) {
        c.setAttribute('aria-pressed', c === chip ? 'true' : 'false');
      });
      rows.forEach(function (row) {
        row.hidden = !(f === 'all' || row.getAttribute('data-game') === f);
      });
    });
  });

  /* ---- Page Équipes : onglets par jeu ---- */
  var roster = document.getElementById('roster');
  if (roster) {
    /* À modifier : une entrée par équipe. slots = nombre de titulaires. */
    var TEAMS = [
      { id: 'valorant', name: 'Valorant', format: '5 contre 5', slots: 5 },
      { id: 'rocket-league', name: 'Rocket League', format: '3 contre 3', slots: 3 },
      { id: 'league-of-legends', name: 'League of Legends', format: '5 contre 5', slots: 5 },
      { id: 'counter-strike-2', name: 'Counter-Strike 2', format: '5 contre 5', slots: 5 }
    ];
    var TINTS = ['#FFF1B8', '#FFE48A', '#FFD84D', '#FFC400', '#F29A00'];

    var tabs = document.querySelectorAll('.tab[data-team]');

    var render = function () {
      var id = (location.hash || '').replace('#', '');
      var team = TEAMS.filter(function (t) { return t.id === id; })[0] || TEAMS[0];

      document.querySelectorAll('[data-team-name]').forEach(function (el) { el.textContent = team.name; });
      document.querySelectorAll('[data-team-format]').forEach(function (el) { el.textContent = team.format; });
      document.querySelectorAll('[data-team-slots]').forEach(function (el) { el.textContent = team.slots + ' joueurs'; });
      tabs.forEach(function (tab) {
        tab.setAttribute('aria-current', tab.getAttribute('data-team') === team.id ? 'true' : 'false');
      });

      var html = '';
      for (var i = 0; i < team.slots; i++) {
        html += '<article class="player card">' +
          '<div class="ph" style="--ph:' + TINTS[i % TINTS.length] + '"><span>Portrait joueur</span></div>' +
          '<div class="player-info"><b>[Pseudo]</b><span>[RÔLE] · [PRÉNOM]</span></div>' +
          '</article>';
      }
      roster.innerHTML = html;
      document.title = 'Éclipse Gaming, ' + team.name;
    };

    window.addEventListener('hashchange', render);
    render();
  }
})();
