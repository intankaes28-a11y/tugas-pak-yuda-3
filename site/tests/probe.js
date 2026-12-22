(() => {
  const vw = document.documentElement.clientWidth;
  const bad = [];
  document.querySelectorAll('body *').forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.width > 0 && r.right > vw + 1) {
      let clipped = false;
      let p = el.parentElement;
      while (p) { const cs = getComputedStyle(p); if (cs.overflowX === 'hidden' || cs.overflowX === 'clip') { clipped = true; break; } p = p.parentElement; }
      if (!clipped) bad.push({ tag: el.tagName, cls: String(el.className).slice(0, 50), right: Math.round(r.right), w: Math.round(r.width) });
    }
  });
  bad.sort((a, b) => b.right - a.right);
  return JSON.stringify({ iw: innerWidth, vw, sw: document.documentElement.scrollWidth, bw: document.body.scrollWidth, errors: window.__errors, bad: bad.slice(0, 12) });
})()
