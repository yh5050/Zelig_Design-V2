// Scales the unchanged 393 × 852 prototype to fit the visible viewport.
// Uses visualViewport so it follows Safari's collapsing toolbars and rotation.
const W = 393;
const H = 852;
const device = document.getElementById('device');
const stage = document.querySelector('.stage');

function fit() {
  const r = stage.getBoundingClientRect();
  const desktop = window.matchMedia('(min-width: 600px) and (min-height: 600px) and (hover: hover)').matches;
  const pad = desktop ? 80 : 0;
  let s = Math.min((r.width - pad) / W, (r.height - pad) / H);
  if (desktop) s = Math.min(s, 1);
  device.style.transform = `scale(${Math.max(0.2, s)})`;
}

fit();
window.addEventListener('resize', fit);
window.addEventListener('orientationchange', () => setTimeout(fit, 250));
if (window.visualViewport) window.visualViewport.addEventListener('resize', fit);

// keep the page itself from bouncing or pinch-zooming on iOS; the prototype handles its own gestures
document.addEventListener('gesturestart', (e) => e.preventDefault(), { passive: false });
document.addEventListener('touchmove', (e) => { if (e.target === document.body || e.target === stage) e.preventDefault(); }, { passive: false });
