(() => {
  const M = window.Meeting,
    $ = (s) => document.querySelector(s);
  const C = window.MeetingCoverage;
  let s = M.defaults(),
    drag = null, grabOffset;
  s.coverage = C.defaults();
  s.s330Count = 1;
  const panel = coveragePanel(s.coverage, draw, () => M.displaySpec(s));
  M.bindEquipment(() => s, () => {panel(); draw()});
  const svg = $('#plan');
  const syncPresenter = MeetingPresenter.bindControls(() => s, draw);
  M.initTheme();
  $('#language').innerHTML = M.langs.map((l) => `<option value="${l}">${l.toUpperCase()}</option>`).join('');
  function lang() {
    M.setLang($('#language').value || M.lang);
    syncPresenter();
    panel();
    draw();
  }
  $('#language').value = M.lang;
  $('#language').onchange = lang;
  $('#theme').onclick = () => {
    M.theme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
    draw();
  };
  function fields() {
    for (const k of ['width', 'depth', 'height']) $('#' + k).value = s.room[k];
    $('#door').value = s.door;
    $('#doorCount').value = String(s.doorCount || 1);
  }
  function draw() {
    const table = M.roomTable(s.room);
    $('#table-value').value = table.w.toFixed(2) + ' × ' + table.d.toFixed(2) + ' m';
    window.drawMeetingPlan(s, svg, $('#table-size').checked);
  }
  function point(e) {
    let q = svg.createSVGPoint();
    q.x = e.clientX;
    q.y = e.clientY;
    return q.matrixTransform(svg.getScreenCTM().inverse());
  }
  svg.addEventListener('pointerdown', (e) => {
    let target = e.target.closest('[data-device]');
    if (!target) return;
    drag = target.dataset.device;
    if (drag === 'presenter') {
      const cursor = point(e), anchor = MeetingPresenter.position(s);
      grabOffset = {x:cursor.x - anchor.x, z:cursor.y - anchor.z};
    }
    svg.setPointerCapture(e.pointerId);
  });
  svg.addEventListener('pointermove', (e) => {
    if (!drag) return;
    let p = point(e),
      b = M.roomTable(s.room);
    if (drag === 'presenter') {
      s.devices.presenter = MeetingPresenter.position(s, {x:p.x - grabOffset.x, z:p.y - grabOffset.z});
      draw();
      return;
    }
    s.devices[drag] = {
      x: Math.max(b.x - b.w / 2 + 0.25, Math.min(b.x + b.w / 2 - 0.25, p.x)),
      z: Math.max(b.z - b.d / 2 + 0.25, Math.min(b.z + b.d / 2 - 0.25, p.y)),
    };
    draw();
  });
  svg.addEventListener('pointerup', () => (drag = null));
  svg.addEventListener('pointercancel', () => (drag = null));
  $('#preset').onchange = (e) => {
    if (e.target.value === 'custom') return;
    const values = M.presets[e.target.value];
    ['width', 'depth', 'height'].forEach((key, i) => ($('#' + key).value = values[i]));
  };
  for (let k of ['width', 'depth', 'height'])
    $('#' + k).addEventListener('input', () => ($('#preset').value = 'custom'));
  function apply(reset) {
    let room = {};
    for (const k of ['width', 'depth', 'height']) room[k] = Number($('#' + k).value);
    let next = M.resizeLayout(s, room);
    if (reset) next = M.resetLayout(next);
    let err = M.validate(next);
    $('#error').textContent = err ? M.t(err) : '';
    if (!err) {
      if (reset) Object.assign(s.coverage, { lens: 'wide', pan: 0, tilt: 0 });
      next.coverage = s.coverage;
      s = next;
      panel();
      fields();
      draw();
    }
  }
  $('#table-size').onchange = draw;
  $('#show-labels').onchange = e => svg.classList.toggle('hide-names', !e.target.checked);
  $('#reset-table').onclick = () => {
    Object.assign(s.devices, M.resetLayout(s).devices);
    draw();
  };
  $('#apply').onclick = () => apply(false);
  $('#reset').onclick = () => apply(true);
  $('#s330-count').onchange = (e) => {
    s.s330Count = Number(e.target.value);
    if (s.s330Count === 2 && (!s.devices.s330b || Math.hypot(s.devices.s330b.x-s.devices.s330.x,s.devices.s330b.z-s.devices.s330.z)<.26)) s.devices.s330b = C.secondMic(s.room, s.devices.s330);
    draw();
  };
  $('#door').onchange = (e) => {
    MeetingPresenter.changeDoor(s, e.target.value);
    draw();
  };
  $('#doorCount').onchange = (e) => {
    s.doorCount = Number(e.target.value);
    draw();
  };
  $('#open3d').onclick = () => {
    let err = M.validate(s);
    if (err) {
      $('#error').textContent = M.t(err);
      return;
    }
    const url = new URL('three-demo/index.html', location.href);
    url.searchParams.set('lang', M.lang);
    try {url.hash=QnexHandoff.share('meeting-plan',JSON.stringify(s));}
    catch {$('#error').textContent=M.t('snapshot');return;}
    window.open(url, '_blank', 'noopener');
  };
  fields();
  lang();
})();
