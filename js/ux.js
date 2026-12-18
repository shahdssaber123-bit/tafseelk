/* Tafseelk UX layer: sound, loading veil, motion, in-site assistant. */
(function () {
  const LS = { sound: 'tfk_sound', lang: 'tfk_lang' };
  const isAr = () => (localStorage.getItem(LS.lang) || 'ar') === 'ar';

  // ---------------------------------------------------------------- sound
  const Sound = {
    ctx: null, on: localStorage.getItem(LS.sound) !== 'off', ready: false,
    init() {
      if (this.ctx) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.ready = true;
    },
    tone(freq, dur, type, gain, when) {
      if (!this.on || !this.ctx) return;
      const t0 = this.ctx.currentTime + (when || 0);
      const o = this.ctx.createOscillator(), g = this.ctx.createGain();
      o.type = type || 'sine'; o.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(0, t0);
      g.gain.linearRampToValueAtTime(gain || 0.035, t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g); g.connect(this.ctx.destination);
      o.start(t0); o.stop(t0 + dur + 0.02);
    },
    tick() { this.init(); this.tone(520, 0.07, 'sine', 0.022); },
    open() { this.init(); this.tone(392, 0.1, 'sine', 0.03); this.tone(587, 0.12, 'sine', 0.022, 0.05); },
    ok() { this.init(); this.tone(523, 0.1, 'sine', 0.035); this.tone(784, 0.16, 'sine', 0.028, 0.07); },
    err() { this.init(); this.tone(196, 0.16, 'triangle', 0.03); },
    toggle() {
      this.on = !this.on;
      localStorage.setItem(LS.sound, this.on ? 'on' : 'off');
      if (this.on) { this.init(); this.ok(); }
      document.querySelectorAll('[data-ux="sound"]').forEach(b => b.classList.toggle('off', !this.on));
      return this.on;
    },
  };
  window.addEventListener('pointerdown', () => Sound.init(), { once: true, passive: true });

  // ---------------------------------------------------------------- loader
  const Loader = {
    depth: 0, shownAt: 0, el: null,
    node() {
      if (this.el) return this.el;
      const d = document.createElement('div');
      d.className = 'ux-loading';
      d.innerHTML = '<div class="ux-loading-mark"><span></span><span></span><span></span></div>';
      document.body.appendChild(d); this.el = d; return d;
    },
    show() {
      this.depth++;
      if (this.depth === 1) { this.shownAt = Date.now(); this.node().classList.add('on'); }
    },
    hide() {
      this.depth = Math.max(0, this.depth - 1);
      if (this.depth) return;
      const wait = Math.max(0, 190 - (Date.now() - this.shownAt));
      setTimeout(() => { if (!this.depth) this.node().classList.remove('on'); }, wait);
    },
  };
  async function withLoader(fn) {
    Loader.show();
    try { return await fn(); } finally { Loader.hide(); }
  }
  window.UX = { Sound, Loader, withLoader };
})();
