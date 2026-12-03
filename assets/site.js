// Concept-screen drawings and the waitlist form. No third-party code.
{
  const NS = 'http://www.w3.org/2000/svg';
  const rng = seed => { let s = seed % 2147483647 || 1; return () => (s = s * 16807 % 2147483647) / 2147483647; };
  const pathOf = pts => 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L');

  // Lifetime map: loops of route lines from a few "home" areas.
  const drawMap = (svg, seed) => {
    const r = rng(seed), hubs = [[150, 240], [70, 120], [230, 330], [215, 90], [60, 350]];
    let out = '';
    for (let i = 0; i < 120; i++) {
      const h = hubs[i % 3 === 0 ? 1 + Math.floor(r() * 4) : 0];
      let x = h[0] + (r() - .5) * 40, y = h[1] + (r() - .5) * 40, a = r() * Math.PI * 2;
      const n = 40 + Math.floor(r() * 120), pts = [[x, y]], turn = (r() - .5) * .08;
      for (let k = 0; k < n; k++) {
        a += turn + (r() - .5) * .35;
        x += Math.cos(a) * 4; y += Math.sin(a) * 4.5;
        if (k > n / 2) { x += (h[0] - x) * .03; y += (h[1] - y) * .03; }
        pts.push([x, y]);
      }
      out += '<path d="' + pathOf(pts) + '"/>';
    }
    svg.innerHTML = out;
  };
  document.querySelectorAll('[data-map]').forEach(s => drawMap(s, +(s.dataset.seed || 3)));

  // One outing's route.
  document.querySelectorAll('[data-route]').forEach(svg => {
    const r = rng(11), pts = [];
    for (let i = 0; i <= 60; i++) {
      const t = i / 60 * Math.PI * 2;
      pts.push([130 + Math.cos(t) * 95 + (r() - .5) * 8 + Math.sin(t * 3) * 10, 60 + Math.sin(t) * 38 + (r() - .5) * 6]);
    }
    svg.innerHTML = '<path d="' + pathOf(pts) + '"/>';
  });

  // Year over year: cumulative distance, past years quiet, this year in the accent.
  document.querySelectorAll('[data-yoy]').forEach(svg => {
    const W = 260, H = 220, L = 8, R = 44, T = 10, B = 24, today = 336, max = 1800;
    const X = d => L + d / 365 * (W - L - R), Y = v => H - B - v / max * (H - T - B);
    const curve = (total, seed, upto) => {
      const r = rng(seed), pts = []; let v = 0;
      const w = []; for (let d = 0; d < 365; d++) w.push(.6 + r() * .8 + .4 * Math.sin(d / 58));
      const sum = w.reduce((a, b) => a + b, 0);
      for (let d = 0; d <= upto; d++) { pts.push([X(d), Y(v)]); v += w[d] / sum * total; }
      return { pts, end: v };
    };
    const years = [[2022, 1420, 5], [2023, 1610, 9], [2024, 1390, 13], [2025, 1650, 21]];
    let out = '<line class="axis" x1="' + L + '" x2="' + (W - R) + '" y1="' + (H - B) + '" y2="' + (H - B) + '"/>';
    out += '<text x="' + L + '" y="' + (H - 6) + '">Jan</text><text x="' + (W - R) + '" y="' + (H - 6) + '" text-anchor="end">Dec</text>';
    let ref = 0;
    years.forEach(([yr, total, seed]) => {
      const c = curve(total, seed, 364);
      if (yr === 2025) ref = curve(total, seed, today).end;
      out += '<path class="past" d="' + pathOf(c.pts) + '"/><text x="' + (W - R + 4) + '" y="' + (Y(c.end) + 4) + '">' + yr + '</text>';
    });
    const now = curve(1, 31, 364), scale = (ref + 86) / curve(1, 31, today).end;
    const pts = now.pts.slice(0, today + 1).map(p => [p[0], Y((H - B - p[1]) / (H - T - B) * max * scale)]);
    const last = pts[pts.length - 1];
    out += '<path class="now" d="' + pathOf(pts) + '"/><circle cx="' + last[0] + '" cy="' + last[1] + '" r="4" fill="var(--accent)"/>';
    out += '<text x="' + (last[0] - 6) + '" y="' + (last[1] - 10) + '" text-anchor="end" style="fill:var(--ink);font-weight:800">2026</text>';
    svg.innerHTML = out;
  });

  // Waitlist: posts to the list service once it's set up; until then, explain.
  document.querySelectorAll('[data-signup]').forEach(form => {
    form.addEventListener('submit', e => {
      if (!form.action.includes('PLACEHOLDER')) return;
      e.preventDefault();
      form.querySelector('.form-status').textContent = 'Prototype: the waitlist isn’t connected yet, so nothing was sent.';
    });
  });
}
