// OntoPortal: menu filtered by reader profile.
// Menu items carry the profiles of their page (data-audience, from the
// `audience` front matter). With a profile chosen, the menu keeps the items
// labelled for it, their parents, and the items marked data-nav-always.
(function () {
  var KEY = 'ontoportal-profile';

  function stored() {
    try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; }
  }

  function apply(profile) {
    var nav = document.getElementById('site-nav');
    if (!nav) { return; }
    var items = nav.querySelectorAll('li.nav-list-item');
    items.forEach(function (li) { li.hidden = false; });

    var banner = document.getElementById('profile-filter');
    if (!profile) {
      if (banner) { banner.remove(); }
      return;
    }

    // Pages marked data-nav-always (home, contributing…) stay, with their sections
    var selector = '[data-audience~="' + profile.id + '"], [data-nav-always]';
    items.forEach(function (li) {
      if (li.classList.contains('external')) { return; }
      if (!li.matches(selector) && !li.querySelector(selector)) { li.hidden = true; }
    });

    if (!banner) {
      banner = document.createElement('div');
      banner.id = 'profile-filter';
      banner.className = 'profile-filter';
      nav.insertBefore(banner, nav.firstChild);
    }
    banner.textContent = 'Menu for: ' + profile.name + ' ';
    var reset = document.createElement('button');
    reset.type = 'button';
    reset.className = 'btn-reset profile-filter-reset';
    reset.textContent = 'Show all pages';
    reset.addEventListener('click', function () { choose(null); });
    banner.appendChild(reset);
  }

  function choose(profile) {
    try {
      if (profile) { localStorage.setItem(KEY, JSON.stringify(profile)); }
      else { localStorage.removeItem(KEY); }
    } catch (e) { /* storage unavailable: filter for this page only */ }
    apply(profile);
  }

  document.addEventListener('DOMContentLoaded', function () {
    apply(stored());
    document.querySelectorAll('[data-set-profile]').forEach(function (button) {
      button.addEventListener('click', function () {
        choose({ id: button.getAttribute('data-set-profile'), name: button.getAttribute('data-profile-name') });
        var nav = document.getElementById('site-nav');
        if (nav && window.innerWidth < 800) { return; }
        if (nav) { nav.scrollTop = 0; }
      });
    });
    // Open/close animations only after the page is shown (not on load)
    window.requestAnimationFrame(function () {
      window.setTimeout(function () { document.documentElement.classList.add('nav-animate'); }, 0);
    });
  });
})();
