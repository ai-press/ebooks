(function(){
  const root = document.documentElement;
  const saved = localStorage.getItem('ebook-theme');
  if (saved) root.setAttribute('data-theme', saved);

  function isDark() {
    const t = root.getAttribute('data-theme');
    return t ? t === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  function syncThemeSvgs() {
    const dark = isDark();
    document.querySelectorAll('img.theme-svg').forEach((img) => {
      const next = dark ? img.dataset.darkSrc : img.dataset.lightSrc;
      if (next && img.getAttribute('src') !== next) img.setAttribute('src', next);
    });
  }
  syncThemeSvgs();

  const btn = document.getElementById('theme-toggle');
  if (btn) {
    btn.addEventListener('click', () => {
      const next = isDark() ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('ebook-theme', next);
      syncThemeSvgs();
    });
  }
  const tocBtn = document.getElementById('toc-toggle');
  const drawer = document.getElementById('toc-drawer');
  if (tocBtn && drawer) {
    tocBtn.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      tocBtn.setAttribute('aria-expanded', String(open));
    });
  }
  const bar = document.getElementById('progress-bar');
  if (bar) {
    window.addEventListener('scroll', () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = h > 0 ? Math.min(100, Math.round((window.scrollY / h) * 100)) + '%' : '0%';
    }, { passive: true });
  }
  document.querySelectorAll('article .codehilite, article > pre, article .callout-body > pre').forEach((block) => {
    if (block.querySelector('.copy-code-btn')) return;
    const pre = block.tagName === 'PRE' ? block : block.querySelector('pre');
    if (!pre) return;
    block.style.position = 'relative';
    const cp = document.createElement('button');
    cp.type = 'button';
    cp.className = 'copy-code-btn';
    cp.textContent = 'Copy';
    cp.addEventListener('click', () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(pre.innerText).then(() => {
          cp.textContent = 'Copied';
          setTimeout(() => { cp.textContent = 'Copy'; }, 1400);
        });
      }
    });
    block.appendChild(cp);
  });

  // Offline client-side search modal (/ or Ctrl+K / Cmd+K)
  const searchBtn = document.getElementById('search-open');
  const modal = document.getElementById('search-modal');
  const input = document.getElementById('search-input');
  const resultsEl = document.getElementById('search-results');
  const prefix = (modal && modal.dataset.prefix) || '';
  let searchDocs = null;

  function openSearch() {
    if (!modal || !input) return;
    modal.hidden = false;
    input.focus();
    input.select();
    if (!searchDocs) {
      fetch(prefix + 'assets/search-index.json')
        .then((r) => r.json())
        .then((d) => { searchDocs = d; renderSearch(input.value); })
        .catch(() => { searchDocs = []; });
    }
  }
  function closeSearch() {
    if (modal) modal.hidden = true;
  }
  function escHtml(s) {
    return s.replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }
  function renderSearch(q) {
    if (!resultsEl || !searchDocs) return;
    const query = (q || '').trim().toLowerCase();
    if (!query) { resultsEl.innerHTML = ''; return; }
    const hits = [];
    for (const doc of searchDocs) {
      const hay = (doc.title + ' ' + doc.headings.join(' ') + ' ' + doc.body).toLowerCase();
      const idx = hay.indexOf(query);
      if (idx === -1) continue;
      const bodyIdx = doc.body.toLowerCase().indexOf(query);
      let snip = doc.body.slice(Math.max(0, bodyIdx - 50), Math.min(doc.body.length, (bodyIdx >= 0 ? bodyIdx : 0) + 120));
      if (bodyIdx > 50) snip = '...' + snip;
      const re = new RegExp('(' + query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig');
      hits.push('<li><a href="' + prefix + doc.href + '"><div class="search-res-title">' + escHtml(doc.title) + '</div><div class="search-res-snip">' + escHtml(snip).replace(re, '<mark>$1</mark>') + '</div></a></li>');
      if (hits.length >= 12) break;
    }
    resultsEl.innerHTML = hits.length ? hits.join('') : '<li style="padding:0.6rem;color:var(--muted);">No matching passages found.</li>';
  }
  if (searchBtn && modal && input) {
    searchBtn.addEventListener('click', openSearch);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeSearch(); });
    input.addEventListener('input', () => renderSearch(input.value));
    document.addEventListener('keydown', (e) => {
      if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA')) {
        e.preventDefault();
        openSearch();
      } else if (e.key === 'Escape') {
        closeSearch();
        hidePopover();
      }
    });
  }

  // Progressive-enhancement glossary hover/focus popovers
  let popEl = null;
  let popTimer = null;
  function hidePopover() {
    if (popTimer) { clearTimeout(popTimer); popTimer = null; }
    if (popEl) { popEl.remove(); popEl = null; }
  }
  function showPopover(anchor) {
    hidePopover();
    const def = anchor.dataset.def;
    const term = anchor.dataset.term;
    if (!def) return;
    popEl = document.createElement('div');
    popEl.className = 'glossary-popover';
    popEl.setAttribute('role', 'tooltip');
    popEl.innerHTML = '<strong>' + escHtml(term || '') + '</strong>' + escHtml(def);
    document.body.appendChild(popEl);
    const rect = anchor.getBoundingClientRect();
    const top = Math.min(window.innerHeight - popEl.offsetHeight - 12, rect.bottom + 8);
    const left = Math.max(12, Math.min(window.innerWidth - popEl.offsetWidth - 12, rect.left));
    popEl.style.top = Math.max(12, top) + 'px';
    popEl.style.left = left + 'px';
  }
  document.querySelectorAll('a.glossary-term').forEach((el) => {
    el.addEventListener('mouseenter', () => { popTimer = setTimeout(() => showPopover(el), 180); });
    el.addEventListener('mouseleave', hidePopover);
    el.addEventListener('focus', () => showPopover(el));
    el.addEventListener('blur', hidePopover);
  });
})();
