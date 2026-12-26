(() => {
  const M = window.Meeting,
    $ = (s) => document.querySelector(s);
  const C = window.MeetingCoverage;
  const initial = QnexSync.current('meeting');
  let s = initial ? M.linkedPlan(initial) : M.defaults(),
    drag = null, grabOffset, origin, link;
  const draft=new Set();
  s.coverage ??= C.defaults();
  const panel = coveragePanel(s.coverage, changed, () => M.displaySpec(s));
  M.bindEquipment(() => s, () => {panel(); changed()});
  const svg = $('#plan');
  const syncPresenter = MeetingPresenter.bindControls(() => s, changed);
  M.bindSidebar();
  M.initTheme();
  $('#language').innerHTML = M.langs.map((l) => `<option value="${l}">${l.toUpperCase()}</option>`).join('');
  function lang() {
    M.setLang($('#language').value || M.lang);
    syncPresenter();
    panel();
    link?.refresh();
    draw();
  }
  $('#language').value = M.lang;
  $('#language').onchange = lang;
  $('#theme').onclick = () => {
    M.theme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
    draw();
  };
  function fields() {
    for (const k of ['width', 'depth', 'height']) if(!draft.has(k)) $('#' + k).value = s.room[k];
    if (!draft.size) {
      $('#preset').value=Object.entries(M.presets).find(([,v])=>v.every((n,i)=>n===[s.room.width,s.room.depth,s.room.height][i]))?.[0]||'custom';
    }
    $('#door').value = s.door;
    $('#doorCount').value = String(s.doorCount || 1);
    $('#s330-count').value = s.s330Count;
    $('#display-layout').value = s.displayLayout;
    $('#display-model').value = s.displayModel;
    $('#dongle-count').value = s.dongleCount;
    $('#dongle-model').value = s.dongleModel;
    M.penOptions(s);
    syncPresenter();
  }
  function changed() {
    draw();
    link?.changed();
  }
  function receive(data,{preview}) {
    const next=M.linkedPlan(data,s.coverage);
    if (drag && preview) return;
    drag=null;
    // The coverage panel retains its initial object across edits and rebuilds.
    Object.assign(s.coverage,next.coverage);
    next.coverage=s.coverage;
    s=next;
    if (!preview) { fields(); panel(); }
    draw();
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
    if (!target || !e.isPrimary || e.button!==0) return;
    drag = target.dataset.device;
    origin = s.devices[drag];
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
      link.preview();
      return;
    }
    s.devices[drag] = {
      x: Math.max(b.x - b.w / 2 + 0.25, Math.min(b.x + b.w / 2 - 0.25, p.x)),
      z: Math.max(b.z - b.d / 2 + 0.25, Math.min(b.z + b.d / 2 - 0.25, p.y)),
    };
    draw();
    link.preview();
  });
  svg.addEventListener('pointerup', () => {
    if (!drag) return;
    drag=null;
    link.changed();
  });
  function cancelDrag() {
    if (!drag) return;
    if (origin) s.devices[drag]=origin;
    else delete s.devices[drag];
    drag=null;
    draw();
    link.cancel();
  }
  svg.addEventListener('pointercancel', cancelDrag);
  svg.addEventListener('lostpointercapture', cancelDrag);
  $('#preset').onchange = (e) => {
    draft.add('preset');
    if (e.target.value === 'custom') return;
    const values = M.presets[e.target.value];
    ['width', 'depth', 'height'].forEach((key, i) => {draft.add(key); $('#' + key).value = values[i]});
  };
  for (let k of ['width', 'depth', 'height'])
    $('#' + k).addEventListener('input', () => {draft.add(k); $('#preset').value='custom'});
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
      draft.clear();
      panel();
      fields();
      changed();
    }
  }
  $('#table-size').onchange = draw;
  $('#show-labels').onchange = e => svg.classList.toggle('hide-names', !e.target.checked);
  $('#reset-table').onclick = () => {
    const {presenter}=s.devices;
    s.devices=M.resetLayout(s).devices;
    if(presenter)s.devices.presenter=presenter;
    changed();
  };
  $('#apply').onclick = () => apply(false);
  $('#reset').onclick = () => apply(true);
  $('#s330-count').onchange = (e) => {
    s.s330Count = Number(e.target.value);
    if (s.s330Count === 2 && (!s.devices.s330b || Math.hypot(s.devices.s330b.x-s.devices.s330.x,s.devices.s330b.z-s.devices.s330.z)<.26)) s.devices.s330b = C.secondMic(s.room, s.devices.s330);
    changed();
  };
  $('#display-layout').onchange = e => {
    const next={...s, displayLayout:e.target.value,penCount:Math.min(s.penCount,e.target.value==='single'?1:2)};
    const error=M.validate(next);
    $('#error').textContent=error?M.t(error):'';
    if (error) {e.target.value=s.displayLayout;return;}
    s=next;
    if(s.positions3d){delete s.positions3d.ifp1;delete s.positions3d.ifp2;}
    M.penOptions(s);
    changed();
  };
  $('#pen-count').onchange=e=>{s.penCount=Number(e.target.value);changed()};
  $('#door').onchange = (e) => {
    MeetingPresenter.changeDoor(s, e.target.value);
    if(s.positions3d)delete s.positions3d.booking;
    changed();
  };
  $('#doorCount').onchange = (e) => {
    s.doorCount = Number(e.target.value);
    if(s.positions3d)delete s.positions3d.booking;
    changed();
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
  $('#export').onclick=()=>window.exportMeetingPlan(svg);
  link=QnexSync.connect({
    kind:'meeting',view:'2d',target:'three-demo/index.html',host:$('#view-switch'),
    lang:()=>M.lang,read:()=>M.sessionData(s),apply:receive,
  });
})();
