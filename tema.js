/* ============================================================
   tema.js — Alternância de tema claro/escuro (Premium PMO)
   Botão padrão no CANTO SUPERIOR DIREITO do header de cada página.
   ☀️ no tema escuro (clica p/ claro) · 🌙 no tema claro (clica p/ escuro)
   Escolha persistida em localStorage (chave 'premium-tema'), compartilhada
   entre todas as páginas. Incluir no <head>:  <script src="tema.js"></script>

   Suporta dois sistemas de tema:
   - Páginas padrão: alterna o atributo data-theme="light" no <html>.
   - Páginas que já declaram <html data-tema="..."> (ex.: diário de obras,
     com tema claro detalhado): alterna data-tema="claro|escuro".
   ============================================================ */
(function () {
  var KEY = 'premium-tema';
  var root = document.documentElement;
  // Páginas que já usam o sistema data-tema (claro/escuro) mantêm o tema rico delas.
  var usaTemaPtBr = root.hasAttribute('data-tema');

  // ── CSS: tema claro genérico (override de variáveis) + botão ──
  var css = '\
:root[data-theme="light"]{\
  --bg:#f4f6fa;--surface:#ffffff;--card:#ffffff;--border:#e3e7ef;\
  --text:#1a1f2b;--muted:#5a6373;--muted2:#9aa2b1;\
}\
:root[data-theme="light"] body{background:var(--bg);color:var(--text)}\
:root[data-theme="light"] .hdr,\
:root[data-theme="light"] header{background:linear-gradient(135deg,#ffffff 0%,#f1f4fa 100%)}\
:root[data-theme="light"] .nav-strip{background:#eef1f7}\
:root[data-theme="light"] .pbar-wrap{background:rgba(0,0,0,.07)}\
:root[data-theme="light"] #searchInput{background:#ffffff}\
:root[data-theme="light"] .obra-card:hover,\
:root[data-theme="light"] .kpi:hover,\
:root[data-theme="light"] .proj-card:hover{box-shadow:0 8px 30px rgba(0,0,0,.12)}\
.tema-btn{display:inline-flex;align-items:center;justify-content:center;width:38px;height:38px;\
  flex-shrink:0;margin-left:auto;padding:0;border-radius:50%;border:1px solid var(--border,#1f2430);\
  background:var(--card,#161a22);color:var(--text,#e8eaf0);font-size:18px;line-height:1;\
  cursor:pointer;transition:.2s}\
.tema-btn:hover{transform:scale(1.08);border-color:var(--btn,#e8511e)}\
.tema-btn.tema-abs{position:absolute;top:50%;right:18px;transform:translateY(-50%);margin-left:0}\
.tema-btn.tema-abs:hover{transform:translateY(-50%) scale(1.08)}\
.tema-btn.tema-float{position:fixed;top:14px;right:16px;z-index:9999;margin-left:0;\
  box-shadow:0 4px 16px rgba(0,0,0,.35)}';

  var st = document.createElement('style');
  st.textContent = css;
  (document.head || document.documentElement).appendChild(st);

  function apply(t) { // t = 'light' | 'dark'
    if (usaTemaPtBr) {
      root.setAttribute('data-tema', t === 'light' ? 'claro' : 'escuro');
    } else if (t === 'light') {
      root.setAttribute('data-theme', 'light');
    } else {
      root.removeAttribute('data-theme');
    }
    var b = document.querySelector('.tema-btn');
    if (b) {
      b.textContent = (t === 'light') ? '🌙' : '☀️';
      b.title = (t === 'light') ? 'Mudar para tema escuro' : 'Mudar para tema claro';
      b.setAttribute('aria-label', b.title);
    }
  }

  // Aplica o tema salvo imediatamente (antes do paint, pois fica no <head>)
  apply(localStorage.getItem(KEY) || 'dark');

  function init() {
    if (document.querySelector('.tema-btn')) return;
    var btn = document.createElement('button');
    btn.className = 'tema-btn';
    btn.type = 'button';
    // Posição: header flex → botão à direita no fluxo; header não-flex → absoluto
    // no topo-direito; sem header → botão flutuante fixo no topo-direito.
    var header = document.querySelector('.hdr') || document.querySelector('header');
    if (header) {
      var cs = getComputedStyle(header);
      if (cs.display.indexOf('flex') < 0) {
        btn.classList.add('tema-abs');
        if (cs.position === 'static') header.style.position = 'relative';
      }
      header.appendChild(btn);
    } else {
      btn.classList.add('tema-float');
      document.body.appendChild(btn);
    }
    apply(localStorage.getItem(KEY) || 'dark');
    btn.addEventListener('click', function () {
      var novo = (localStorage.getItem(KEY) === 'light') ? 'dark' : 'light';
      localStorage.setItem(KEY, novo);
      apply(novo);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
