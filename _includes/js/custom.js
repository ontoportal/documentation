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

// OntoPortal: click on an image of a page to see it large, in a pop-up.
// Close with a click, the Escape key or the close button. Images inside a
// link, and images shown at their full size, are left alone.
(function () {
  var overlay = null;
  var opener = null;

  function close() {
    if (!overlay) { return; }
    overlay.remove();
    overlay = null;
    document.documentElement.classList.remove('lightbox-open');
    if (opener) { opener.focus(); opener = null; }
  }

  function open(image) {
    close();
    opener = image;
    overlay = document.createElement('div');
    overlay.className = 'lightbox';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', image.alt || 'Image');

    var large = document.createElement('img');
    large.src = image.currentSrc || image.src;
    large.alt = image.alt;
    overlay.appendChild(large);

    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'lightbox-close';
    button.setAttribute('aria-label', 'Close the image');
    button.textContent = '\u00d7';
    overlay.appendChild(button);

    overlay.addEventListener('click', close);
    document.documentElement.classList.add('lightbox-open');
    document.body.appendChild(overlay);
    button.focus();
  }

  function enlargeable(image) {
    return image.naturalWidth > image.clientWidth + 8;
  }

  function prepare(image) {
    if (image.closest('a') || image.classList.contains('no-lightbox')) { return; }
    function mark() {
      if (!enlargeable(image)) { return; }
      image.classList.add('zoomable');
      image.tabIndex = 0;
      image.setAttribute('role', 'button');
      image.setAttribute('aria-label', (image.alt ? image.alt + '. ' : '') + 'Click to enlarge');
    }
    if (image.complete) { mark(); } else { image.addEventListener('load', mark); }
    image.addEventListener('click', function () { if (image.classList.contains('zoomable')) { open(image); } });
    image.addEventListener('keydown', function (event) {
      if ((event.key === 'Enter' || event.key === ' ') && image.classList.contains('zoomable')) {
        event.preventDefault();
        open(image);
      }
    });
  }

  document.addEventListener('keydown', function (event) { if (event.key === 'Escape') { close(); } });
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.main-content img').forEach(prepare);
  });
})();

// OntoPortal: floating "Back to top" button, shown once the reader has scrolled
// down. The "Back to top" link of the footer stays for the browsers without JS.
(function () {
  var SHOW_AFTER = 600; // px scrolled before the button appears

  document.addEventListener('DOMContentLoaded', function () {
    var top = document.getElementById('top');
    if (!top) { return; }

    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'back-to-top-button';
    button.setAttribute('aria-label', 'Back to top');
    button.title = 'Back to top';
    button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
    document.body.appendChild(button);

    var ticking = false;
    function update() {
      ticking = false;
      var show = (window.pageYOffset || document.documentElement.scrollTop) > SHOW_AFTER;
      button.classList.toggle('is-visible', show);
      button.tabIndex = show ? 0 : -1;
    }
    update();
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }, { passive: true });

    button.addEventListener('click', function () {
      var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
      // keep the keyboard position at the top of the page
      top.setAttribute('tabindex', '-1');
      top.focus({ preventScroll: true });
    });
  });
})();

// OntoPortal: the table of contents ("On this page"). On wide screens it is a
// column on the right (see custom.scss): it is kept open, and the link of the
// section being read is marked with aria-current.
(function () {
  var WIDE = '(min-width: 84rem)';

  document.addEventListener('DOMContentLoaded', function () {
    var nav = document.querySelector('.page-toc');
    if (!nav || !window.matchMedia) { return; }
    var details = nav.querySelector('details');
    var wide = window.matchMedia(WIDE);
    var openByDefault = details.open;

    var entries = [];
    nav.querySelectorAll('a[href^="#"]').forEach(function (link) {
      var heading = document.getElementById(decodeURIComponent(link.getAttribute('href').slice(1)));
      if (heading) { entries.push({ heading: heading, link: link }); }
    });

    function current() {
      var line = window.innerHeight * 0.25; // a heading counts as read once it is above this line
      var found = entries[0];
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].heading.getBoundingClientRect().top <= line) { found = entries[i]; } else { break; }
      }
      return found;
    }

    function mark() {
      entries.forEach(function (entry) { entry.link.removeAttribute('aria-current'); });
      if (!wide.matches || !entries.length) { return; }
      var entry = current();
      entry.link.setAttribute('aria-current', 'location');
      // keep the link visible in a column that scrolls by itself
      var top = entry.link.offsetTop;
      if (top < details.scrollTop || top > details.scrollTop + details.clientHeight - 40) {
        details.scrollTop = Math.max(0, top - 40);
      }
    }

    function layout() {
      details.open = wide.matches ? true : openByDefault;
      mark();
    }

    var ticking = false;
    window.addEventListener('scroll', function () {
      if (wide.matches && !ticking) {
        ticking = true;
        window.requestAnimationFrame(function () { ticking = false; mark(); });
      }
    }, { passive: true });
    window.addEventListener('hashchange', mark);
    if (wide.addEventListener) { wide.addEventListener('change', layout); } else { wide.addListener(layout); }
    layout();
  });
})();

// Dark mode: the button in the header (the first choice is made in _includes/head.html, before the
// page is drawn). The new stylesheet is loaded before the old one is removed, so the page does not blink.
(function () {
  var KEY = 'ontoportal-docs-scheme';

  function swap(scheme) {
    var old = document.getElementById('jtd-main-stylesheet');
    var next = old.cloneNode(false);
    next.removeAttribute('id');
    next.href = old.href.replace(/just-the-docs-(default|dark)\.css/, 'just-the-docs-' + (scheme === 'dark' ? 'dark' : 'default') + '.css');
    next.addEventListener('load', function () {
      old.parentNode.removeChild(old);
      next.id = 'jtd-main-stylesheet';
    });
    old.parentNode.insertBefore(next, old.nextSibling);

    var print = document.getElementById('jtd-print-stylesheet');
    if (scheme === 'dark' && !print) {
      print = document.createElement('link');
      print.rel = 'stylesheet';
      print.media = 'print';
      print.id = 'jtd-print-stylesheet';
      print.href = old.href.replace(/just-the-docs-(default|dark)\.css/, 'just-the-docs-default.css');
      old.parentNode.insertBefore(print, old.nextSibling);
    } else if (scheme !== 'dark' && print) {
      print.parentNode.removeChild(print);
    }
    document.getElementById('jtd-head-nav-stylesheet').disabled = true;
  }

  document.addEventListener('DOMContentLoaded', function () {
    var buttons = document.querySelectorAll('.scheme-toggle');
    var root = document.documentElement;
    function show(scheme) {
      for (var i = 0; i < buttons.length; i++) { buttons[i].setAttribute('aria-pressed', scheme === 'dark' ? 'true' : 'false'); }
    }
    show(root.getAttribute('data-scheme'));
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function () {
        var scheme = root.getAttribute('data-scheme') === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-scheme', scheme);
        root.style.colorScheme = scheme;
        show(scheme);
        try { localStorage.setItem(KEY, scheme); } catch (e) {}
        swap(scheme);
        document.dispatchEvent(new CustomEvent('ontoportal:scheme', { detail: scheme }));
      });
    }
  });
})();

// OntoPortal: the links to other sites open in a new tab, and say so to screen readers. A link
// that already has a target (set in the page or in _config.yml) keeps it.
(function () {
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('a[href]').forEach(function (link) {
      if (!/^https?:$/.test(link.protocol) || link.host === window.location.host) { return; }
      var target = link.getAttribute('target');
      if (target && target !== '_blank') { return; }
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
      if (!link.querySelector('.new-tab-hint')) {
        var hint = document.createElement('span');
        hint.className = 'sr-only new-tab-hint';
        hint.textContent = ' (opens in a new tab)';
        link.appendChild(hint);
      }
    });
  });
})();
