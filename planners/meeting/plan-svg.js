window.drawMeetingPlan = function (s, svg, showTableSize) {
  const M = window.Meeting,
    C = window.MeetingCoverage,
    $ = (q) => document.querySelector(q);
  const r = s.room,
    b = M.roomTable(r),
    esc = (x) => String(x).replace(/[&<>]/g, '');
  $('#dimensions').textContent = `${r.width} × ${r.depth} × ${r.height} m`;
  svg.setAttribute('viewBox', `-1.5 -1.2 ${r.width + 3} ${r.depth + 2.4}`);
  let text = (x, y, v, size = 0.23) =>
    `<text class="plan-name" x="${x}" y="${y}" text-anchor="middle" fill="${document.documentElement.dataset.theme === 'dark' ? '#d8edf5' : '#173c50'}" font-size="${size}" font-family="sans-serif">${esc(v)}</text>`;
  const ifp = M.displaySpec(s), center = r.width/2;
  const lens = ifp.camera ? C.panelLens(ifp, {x:center,y:1.65,z:.0075+ifp.depthMm/2000}) : C.mount(r);
  const micIds = ['s330', 's330b'].slice(0, s.s330Count);
  let overlay =
    '<defs><clipPath id="bounds"><rect width="' +
    r.width +
    '" height="' +
    r.depth +
    '"/></clipPath></defs><g pointer-events="none" clip-path="url(#bounds)">';
  if (s.coverage.camera) {
    const view = C.frustum(r, s.coverage, lens);
    overlay += `<polygon points="${view.footprint.map((p) => p.join(',')).join(' ')}" fill="#429be5" fill-opacity=".16" stroke="#2279b9" stroke-width=".035"/><line x1="${view.origin[0]}" y1="${view.origin[2]}" x2="${view.end[0]}" y2="${view.end[2]}" stroke="#2279b9" stroke-width=".035" stroke-dasharray=".12 .08"/>`;
  }
  if (s.coverage.mic)
    for (const id of micIds) {
      const { x, z } = s.devices[id];
      overlay += `<g transform="translate(${x} ${z})" stroke="#15967d" stroke-width=".032"><circle r="${C.radius}" fill="#15967d" fill-opacity=".08"/>`;
      for (let i = 1; i <= 3; i++)
        overlay += `<circle class="wave" style="animation-delay:-${i * 0.86}s" r="${C.radius}" fill="none"/>`;
      overlay += '</g>';
    }
  overlay += '</g>';
  let out = `<rect x="0" y="0" width="${r.width}" height="${r.depth}" fill="${document.documentElement.dataset.theme === 'dark' ? '#243f50' : '#f8fbfb'}" stroke="#84a8b5" stroke-width=".08"/><rect x="${b.x - b.w / 2}" y="${b.z - b.d / 2}" width="${b.w}" height="${b.d}" rx=".12" data-furniture="${FurnitureCatalog.meeting.id}" fill="${FurnitureCatalog.meeting.topColor}"/>`;
  for (let i = 0; i < Math.max(2, Math.floor(b.d / 1.1)); i++) {
    let z = b.z - b.d / 2 + ((i + 0.5) * b.d) / Math.max(2, Math.floor(b.d / 1.1));
    for (let x of [b.x - b.w / 2 - 0.4, b.x + b.w / 2 + 0.4])
      out += `<rect x="${x - 0.2}" y="${z - 0.25}" width=".4" height=".5" rx=".1" fill="${FurnitureCatalog.meeting.colors.seat}"/>`;
  }
  out += overlay;
  if (s.showPodium) {
    const {id, width, depth, computerZ} = MeetingPresenter.stand(s);
    const {x, z} = MeetingPresenter.position(s);
    const desktop = s.podiumModel==='NDP600';
    const computerWidth = desktop ? MeetingPresenter.computerWidth : width*.8;
    const computerDepth = desktop ? MeetingPresenter.computerDepth : depth*.65;
    out += `<g class="device" data-device="presenter" transform="translate(${x} ${z})">
      <rect data-furniture="${id}" x="${-width/2}" y="${-depth/2}" width="${width}" height="${depth}" rx=".035" fill="#e5e5e0" stroke="#667d87" stroke-width=".025"/>
      <rect data-model="${s.podiumModel}" x="${-computerWidth/2}" y="${computerZ-computerDepth/2}" width="${computerWidth}" height="${computerDepth}" rx=".025" fill="#273741"/>
      <rect x="${-computerWidth*.45}" y="${computerZ-computerDepth*.40}" width="${computerWidth*.72}" height="${computerDepth*.80}" fill="#50b3de"/>
      ${text(0, depth/2+.21, s.podiumModel, .18)}</g>`;
  }
  out += `<rect data-screen-id="ifp" data-model="${s.displayModel}" x="${center-ifp.widthMm/2000}" y=".0075" width="${ifp.widthMm/1000}" height="${ifp.depthMm/1000}" fill="#167b8a"/>`;
  if (ifp.camera) {
    out += `<rect x="${center-.115}" y=".03" width=".23" height=".135" rx=".045" fill="#192d3c"/>`
      + text(center,.44,'HN1000 Pro',.20);
  } else {
    out += `<g transform="translate(${center} ${lens.z})">
      <rect x="-.14" y="-.08" width=".28" height=".16" rx=".025" fill="#242529"/>
      <g transform="rotate(${-s.coverage.pan})"><rect x="-.064" y="-.07" width=".128" height=".19" rx=".045" fill="#434549"/>
      <rect x="-.06" y=".09" width=".12" height=".035" rx=".01" fill="#16181c"/></g></g>`
      + text(center-.85,.45,'QA1400 Pro',.18)+text(center+.85,.45,'CV810 Gen 2',.18);
  }
  let dx = s.door === 'left' ? 0 : r.width,
    sign = s.door === 'left' ? -1 : 1;
  for (const doorZ of s.doorCount === 2 ? [1.4, r.depth - 1.4] : [r.depth - 1.4])
    out += `<line x1="${dx}" y1="${doorZ - 0.6}" x2="${dx}" y2="${doorZ + 0.6}" stroke="#25a89a" stroke-width=".14"/>`;
  out +=
    `<rect x="${dx + sign * 0.3 - 0.12}" y="${r.depth - 2.45}" width=".24" height=".35" fill="#198799"/>` +
    text(dx + sign * 0.8, r.depth - 2.55, M.t('booking'), 0.19);
  // A fine outline keeps labels legible on both the tabletop and the pickup overlay.
  function caption(x,z,name) {
    return text(x,z,name,.175).replace('class="plan-name"', 'class="plan-name table-caption"');
  }
  function symbol(id,body) {
    const p=s.devices[id];
    return `<g class="device" data-device="${id}" transform="translate(${p.x} ${p.z})">${body}</g>`;
  }
  const wp=s.devices.wp50;
  out+=symbol('wp50',`<rect x="-.18" y="-.10" width=".36" height=".20" rx=".035" fill="#262d32"/>
    <path d="M-.14 -.09v-.10M.14 -.09v-.10" stroke="#23272a" stroke-width=".025"/>
    <circle cx="-.13" cy=".05" r=".018" fill="#74ede2"/>`)+caption(wp.x,wp.z+.30,'WP50');
  for (const id of micIds) {
    const p=s.devices[id];
    out+=symbol(id,`<rect x="-.16" y="-.16" width=".32" height=".32" rx=".09" transform="rotate(45)" fill="#212b36"/>
      <circle cy=".05" r=".048" fill="#192735" stroke="#44ead5" stroke-width=".015"/>`)
      + caption(p.x,p.z+.39,'S330'+(micIds.length>1?' '+(micIds.indexOf(id)+1):''));
  }
  const laptop=s.devices.laptop;
  const button=`<path d="M-.115 0H0" stroke="#15222a" stroke-width=".026"/>
    <circle r=".067" fill="#162629"/><circle r=".042" fill="none" stroke="#36dfc5" stroke-width=".012"/>`;
  const plug=M.attachedButton(s);
  const attached=s.dongleCount ? `<g data-button="1" transform="translate(${plug.x-laptop.x} 0) scale(${plug.side} 1)">${button}</g>` : '';
  out+=symbol('laptop',`<rect x="-.19" y="-.135" width=".38" height=".27" rx=".028" fill="#305d82"/>
    <path d="M-.18 .105H.18" stroke="#9acded" stroke-width=".03"/>${attached}`)
    +caption(laptop.x,laptop.z+.33,M.t('laptop'));
  for (const [i,id] of M.looseIds.slice(0,Math.max(0,s.dongleCount-1)).entries()) {
    out+=symbol(id,`<g data-button="${i+2}"><circle r=".10" fill="transparent"/>${button}</g>`);
  }
  if(s.dongleCount) out+=text(b.x,b.z+b.d/2+.31,M.t('dongle')+' × '+s.dongleCount,.18);
  if (showTableSize) {
    const x = b.x, y = b.z - b.d / 2 - 0.12;
    out += `<text x="${x}" y="${y}" text-anchor="middle" fill="var(--text)" stroke="var(--surface)" stroke-width=".06" paint-order="stroke" font-size=".21">${b.w.toFixed(2)} × ${b.d.toFixed(2)} m</text>`;
  }
  svg.innerHTML = out;
};
