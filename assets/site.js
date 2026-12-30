/* LIDAR landing page behaviour: theme, links.js placeholders, Giscus drawer, lightbox. */
(function () {
  var cfg = window.LIDAR_SITE || { links: {}, giscus: {} };

  // ---- Theme (dark by default, like the TYM viewer site) ----
  var root = document.documentElement;
  function applyTheme(t) {
    root.setAttribute('data-theme', t);
    var b = document.getElementById('themeToggle');
    if (b) { b.textContent = t === 'dark' ? '\u2600 Light' : '\u263E Dark'; b.setAttribute('aria-label', 'Switch to ' + (t === 'dark' ? 'light' : 'dark') + ' theme'); }
    var g = document.querySelector('iframe.giscus-frame');
    if (g && g.contentWindow) g.contentWindow.postMessage({ giscus: { setConfig: { theme: t === 'dark' ? 'dark' : 'light' } } }, 'https://giscus.app');
  }
  var saved = null;
  try { saved = localStorage.getItem('lidar-theme'); } catch (e) {}
  applyTheme(saved === 'light' ? 'light' : 'dark');
  document.getElementById('themeToggle').addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem('lidar-theme', next); } catch (e) {}
  });

  // ---- External links from links.js ----
  var defs = [
    { key: 'zenodo', cls: 'zenodo' },
    { key: 'nostr', cls: 'nostr' },
    { key: 'bitcoin', cls: 'btc' }
  ];
  document.querySelectorAll('[data-links]').forEach(function (host) {
    defs.forEach(function (d) {
      var l = (cfg.links && cfg.links[d.key]) || {};
      var label = l.label || d.key;
      var el;
      if (l.url) {
        el = document.createElement('a');
        el.href = l.url; el.target = '_blank'; el.rel = 'noopener';
        el.textContent = label + ' \u2197';
      } else {
        el = document.createElement('span');
        el.className = 'soon';
        el.title = label + ' link coming soon';
        el.innerHTML = '';
        el.appendChild(document.createTextNode(label + ' '));
        var tag = document.createElement('span');
        tag.className = 'soon-tag';
        tag.textContent = '\u00b7 coming soon';
        el.appendChild(tag);
      }
      el.classList.add('pill', d.cls);
      el.setAttribute('data-link', d.key);
      host.appendChild(el);
    });
  });

  // ---- Cite block ----
  var citeText = document.getElementById('citeText');
  var doiEl = document.getElementById('citeDoi');
  if (citeText) citeText.textContent = cfg.citation || '';
  if (doiEl) {
    if (cfg.doi) {
      var a = document.createElement('a');
      a.href = 'https://doi.org/' + cfg.doi.replace(/^https?:\/\/doi\.org\//, '');
      a.target = '_blank'; a.rel = 'noopener';
      a.textContent = cfg.doi.replace(/^https?:\/\/doi\.org\//, '');
      doiEl.appendChild(document.createTextNode('DOI: '));
      doiEl.appendChild(a);
    } else {
      doiEl.innerHTML = 'DOI: <span class="placeholder">[DOI coming soon]</span>';
    }
  }
  var copyBtn = document.getElementById('copyCite');
  if (copyBtn) copyBtn.addEventListener('click', function () {
    var txt = (cfg.citation || '') + (cfg.doi ? ' doi:' + cfg.doi : '');
    function done() { copyBtn.textContent = 'Copied'; setTimeout(function () { copyBtn.textContent = 'Copy citation'; }, 1500); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(done, function () { fallback(txt); done(); });
    } else { fallback(txt); done(); }
  });
  function fallback(txt) {
    var ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
  }

  // ---- Giscus drawer ----
  var drawer = document.getElementById('commentsDrawer');
  var backdrop = document.getElementById('drawerBackdrop');
  var container = document.getElementById('giscusContainer');
  var loaded = false;
  var g = cfg.giscus || {};
  function openDrawer() {
    drawer.classList.add('open'); backdrop.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    if (loaded) return;
    loaded = true;
    if (!g.enabled) {
      var p = document.createElement('div');
      p.className = 'drawer-disabled';
      p.textContent = 'Comments and open peer review will open here once the manuscript is public.';
      container.appendChild(p);
      return;
    }
    var s = document.createElement('script');
    s.src = 'https://giscus.app/client.js';
    s.setAttribute('data-repo', g.repo);
    s.setAttribute('data-repo-id', g.repoId);
    s.setAttribute('data-category', g.category || 'General');
    s.setAttribute('data-category-id', g.categoryId);
    s.setAttribute('data-mapping', 'specific');
    s.setAttribute('data-term', g.term || document.title);
    s.setAttribute('data-strict', '0');
    s.setAttribute('data-reactions-enabled', '1');
    s.setAttribute('data-emit-metadata', '0');
    s.setAttribute('data-input-position', 'top');
    s.setAttribute('data-theme', root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
    s.setAttribute('data-lang', 'en');
    s.crossOrigin = 'anonymous';
    s.async = true;
    container.appendChild(s);
  }
  function closeDrawer() { drawer.classList.remove('open'); backdrop.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); }
  document.querySelectorAll('[data-comments]').forEach(function (b) {
    b.addEventListener('click', function () { drawer.classList.contains('open') ? closeDrawer() : openDrawer(); });
  });
  document.getElementById('closeComments').addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);

  // ---- Analytics (GoatCounter; only when a code is set and the page is served online) ----
  if (cfg.goatcounter && /^https?:$/.test(location.protocol) && !/^(localhost|127\.)/.test(location.hostname)) {
    var gc = document.createElement('script');
    gc.async = true;
    gc.src = 'https://gc.zgo.at/count.js';
    gc.setAttribute('data-goatcounter', 'https://' + cfg.goatcounter + '.goatcounter.com/count');
    document.head.appendChild(gc);
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href]');
      if (!a) return;
      var href = a.getAttribute('href');
      if (!/^(downloads|viewer)\//.test(href)) return;
      if (window.goatcounter && window.goatcounter.count) {
        window.goatcounter.count({ path: 'click/' + href, title: a.textContent.trim(), event: true });
      }
    });
  }

  // ---- Lightbox ----
  var lb = document.getElementById('lightbox');
  var lbImg = document.getElementById('lightboxImg');
  document.querySelectorAll('[data-zoom]').forEach(function (box) {
    box.addEventListener('click', function () {
      var img = box.querySelector('img');
      lbImg.src = box.getAttribute('data-zoom') || img.src;
      lbImg.alt = img.alt;
      lb.classList.add('open');
    });
  });
  function closeLb() { lb.classList.remove('open'); lbImg.removeAttribute('src'); }
  lb.addEventListener('click', closeLb);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeDrawer(); closeLb(); } });
})();
