// Sonidito retro al elegir luchador o abrir receta (WebAudio, sin archivos de audio)
(function () {
  let ctx;
  const silenciado = () => { try { return localStorage.getItem('hh-mute') === '1'; } catch (e) { return false; } };
  function pitido() {
    if (silenciado()) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
      o.type = 'square';
      o.frequency.setValueAtTime(660, t);
      o.frequency.setValueAtTime(990, t + 0.08);
      g.gain.setValueAtTime(0.06, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      o.connect(g); g.connect(ctx.destination);
      o.start(t); o.stop(t + 0.22);
    } catch (e) {}
  }
  document.querySelectorAll('[data-sonido]').forEach(a => {
    a.addEventListener('click', e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || !a.href) return;
      e.preventDefault(); pitido();
      setTimeout(() => { location.href = a.href; }, 220);
    });
  });
  const btn = document.getElementById('mute');
  if (btn) {
    const pinta = () => { btn.textContent = silenciado() ? '🔇' : '🔊'; btn.setAttribute('aria-label', silenciado() ? 'Activar sonido' : 'Silenciar'); };
    btn.addEventListener('click', () => { try { localStorage.setItem('hh-mute', silenciado() ? '0' : '1'); } catch (e) {} pitido(); pinta(); });
    pinta();
  }
})();
