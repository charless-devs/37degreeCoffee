/* ============================================================
   37 DEGREE COFFEE — UI click sounds
   A short "pop" on every button, synthesized with the Web Audio
   API (no audio files, no network). Toggle lives in the footer
   and is remembered in localStorage.
   ============================================================ */

const Sfx = (() => {
  const KEY = 'sound37';
  let muted = false;
  let ctx   = null;
  let tick  = null;

  try { muted = localStorage.getItem(KEY) === 'off'; } catch(e){}

  /* ---------- audio graph, built on the first gesture ---------- */
  function audio(){
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try { ctx = new AC(); } catch(e){ return null; }
    return ctx;
  }

  function noise(c){
    if (tick) return tick;
    const len = Math.floor(c.sampleRate * 0.06);
    tick = c.createBuffer(1, len, c.sampleRate);
    const d = tick.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    return tick;
  }

  /* ---------- the pop: pitch drops fast, tiny noise click on top ---------- */
  function pop(){
    const c = audio();
    if (!c) return;
    if (c.state === 'suspended') c.resume().catch(() => {});
    const t = c.currentTime;

    const osc = c.createOscillator();
    const g   = c.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(820, t);
    osc.frequency.exponentialRampToValueAtTime(170, t + 0.1);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.18, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
    osc.connect(g).connect(c.destination);
    osc.start(t);
    osc.stop(t + 0.22);

    const src = c.createBufferSource();
    const hp  = c.createBiquadFilter();
    const ng  = c.createGain();
    src.buffer = noise(c);
    hp.type = 'highpass';
    hp.frequency.value = 1500;
    ng.gain.setValueAtTime(0.05, t);
    ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
    src.connect(hp).connect(ng).connect(c.destination);
    src.start(t);
  }

  /* ---------- footer toggle (injected, so every page gets it) ---------- */
  const ON_ICON  = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 010 7"/><path d="M18.5 5.5a9 9 0 010 13"/></svg>';
  const OFF_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M22 9l-6 6M16 9l6 6"/></svg>';

  function paint(){
    const btn = document.getElementById('soundToggle');
    if (!btn) return;
    btn.innerHTML = (muted ? OFF_ICON : ON_ICON) + '<span>Sound ' + (muted ? 'off' : 'on') + '</span>';
    btn.setAttribute('aria-pressed', muted ? 'false' : 'true');
    btn.title = muted ? 'Turn sound on' : 'Turn sound off';
  }

  function setMuted(v){
    muted = !!v;
    try { localStorage.setItem(KEY, muted ? 'off' : 'on'); } catch(e){}
    paint();
  }

  function mount(){
    const bar = document.querySelector('.fb-links');
    if (!bar || document.getElementById('soundToggle')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'fb-sound';
    btn.id = 'soundToggle';
    btn.dataset.silent = '';
    bar.appendChild(btn);
    btn.addEventListener('click', () => { setMuted(!muted); pop(); });
    paint();
  }

  function bind(){
    mount();
    document.addEventListener('click', e => {
      const el = e.target;
      if (!el || !el.closest) return;
      const hit = el.closest('button, .btn, [role="button"]');
      if (!hit || hit.id === 'soundToggle') return;
      if ('silent' in hit.dataset) return;
      if (muted) return;
      pop();
    }, { passive: true });
  }

  return { pop, bind, setMuted, isMuted: () => muted };
})();

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', Sfx.bind);
else Sfx.bind();
