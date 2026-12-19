// Standalone script for 2D pages. The 3D entry points bundle the same file.
// A link identifies one working plan. Ordinary URLs and quotation frames never join it.
(() => {
  if (globalThis.QnexSync) return;
  const prefix = 'qnex:session:1:';
  const maxAge = 24 * 3600 * 1000;
  const active = kind => {
    const m = /^#session=(lcs|dante|meeting)\.([a-f0-9]{32})$/.exec(location.hash);
    return window.top === window && m && m[1] === kind ? prefix + kind + '.' + m[2] : null;
  };
  const uuid = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), n => n.toString(16).padStart(2, '0')).join('');
  function cached(id) {
    if (!id) return null;
    try {
      const r = JSON.parse(localStorage.getItem(id));
      if (r && Number.isSafeInteger(r.rev) && r.rev > 0 && r.data && Date.now() - r.at < maxAge) return r;
    } catch { /* Disabled or expired storage must not create a new link to an old plan. */ }
    return null;
  }
  // Initial rendering uses a synchronous mirror. Committed edits serialize by revision in IDB.
  let opening;
  function database() {
    if (!opening) opening = new Promise((resolve,reject) => {
      const r = indexedDB.open('qnex-linked-views',1);
      r.onupgradeneeded = () => r.result.createObjectStore('plans');
      r.onerror = () => reject(r.error);
      r.onblocked = () => reject(new Error('Storage unavailable'));
      r.onsuccess = () => resolve(r.result);
    });
    return opening;
  }
  async function transact(id, base, data) {
    const db = await database();
    return new Promise((resolve,reject) => {
      const tx = db.transaction('plans', data ? 'readwrite' : 'readonly');
      const store = tx.objectStore('plans');
      const request = store.get(id);
      let record, updated = false;
      request.onsuccess = () => {
        record = request.result || cached(id);
        if (!record || Date.now()-record.at >= maxAge) { record = null; return; }
        if (data && record.rev === base) {
          record = {rev:base+1, at:Date.now(), data};
          store.put(record,id);
          updated = true;
        }
      };
      tx.oncomplete = () => resolve({record,updated});
      tx.onabort = () => reject(tx.error || new Error('Storage unavailable'));
    });
  }
  async function expire() {
    const db = await database();
    const store = db.transaction('plans','readwrite').objectStore('plans');
    const cursor = store.openCursor();
    cursor.onsuccess = () => {
      const c = cursor.result;
      if (!c) return;
      if (Date.now()-c.value.at >= maxAge) c.delete();
      c.continue();
    };
    for (const key of Object.keys(localStorage)) {
      if (key.startsWith(prefix) && !cached(key)) localStorage.removeItem(key);
    }
  }
  const labels = {
    en:['Link windows','Linked','Another window saved changes. Your edits are still here.','Load latest','Keep my edits','Link unavailable. Keep this window open.','Check plan inputs before switching.','Open the plan again. This link expired.','Allow pop-ups for this site.','To link views, open the preview over HTTP or HTTPS.'],
    zh:['双窗口','已联动','另一窗口已保存更新，本页修改仍保留。','载入新版','采用本页修改','无法联动，请保留当前窗口。','请检查方案参数后再切换。','联动已失效，请从原方案重新打开。','请允许此站点打开新窗口。','请通过 HTTP 或 HTTPS 打开预览页，再使用联动视图。'],
    fr:['Deux fenêtres','Lié'],ja:['2画面','同期中'],ko:['두 창','연결됨'],es:['Dos ventanas','Vinculado'],
    it:['Due finestre','Collegato'],hu:['Két ablak','Kapcsolódva'],mn:['Хос цонх','Холбогдсон'],ar:['نافذتان','متصل']
  };
  function toolbar({host,view,lang},navigate,resolve) {
    if (!host) return () => {};
    const group = document.createElement('div');
    group.className = 'qnex-views';
    const notice = document.createElement('div');
    notice.className = 'qnex-link-notice';
    notice.setAttribute('role','status');
    notice.hidden = true;
    const msg = document.createElement('span');
    notice.append(msg);
    function button(parent,fn) {
      const b = document.createElement('button');
      b.type = 'button'; b.onclick = fn;parent.append(b);return b;
    }
    for (const name of ['2d','3d','dual']) {
      const b = button(group,() => { if (name!==view) navigate(name==='dual'); });
      b.dataset.syncView = name;
      b.textContent = name.toUpperCase();
      if (name===view) b.setAttribute('aria-current','page');
    }
    const dual = group.lastChild;
    const latest = button(notice,()=>resolve(false)), local = button(notice,()=>resolve(true));
    const dismiss=button(notice,()=>{notice.hidden=true;});
    dismiss.textContent='×';
    host.append(group);document.body.append(notice);
    if (!document.getElementById('qnex-linked-styles')) {
      const style=document.createElement('style');style.id='qnex-linked-styles';
      style.textContent='.qnex-views{display:inline-flex;align-items:center;flex:none;gap:2px;border:1px solid #bed5dd;border-radius:10px;padding:3px;background:#fff;color:#254556;vertical-align:middle}.qnex-views button,.qnex-link-notice button{appearance:none;border:0;background:transparent;box-shadow:none;color:inherit;min-width:0;width:auto;min-height:32px;height:auto;padding:5px 9px;border-radius:7px;white-space:nowrap;font:600 12px/1.4 system-ui,sans-serif;cursor:pointer}.qnex-views button:hover,.qnex-views button[aria-current],.qnex-link-notice button{background:#def4ef;color:#096e68}.qnex-views[data-linked] button[data-sync-view="dual"]::before{content:"● ";color:#098575}.qnex-link-notice:not([hidden]){display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;position:fixed;inset:auto 12px 18px;z-index:1000000;width:fit-content;max-width:calc(100vw - 24px);margin:auto;background:#163647;color:white;padding:10px 14px;border-radius:10px;font:14px/1.4 system-ui,sans-serif;box-shadow:0 4px 24px #0003}[data-theme="dark"] .qnex-views,.dark .qnex-views{background:#162c38;color:#def2f7;border-color:#456272}@media(pointer:coarse){.qnex-views button,.qnex-link-notice button{min-height:40px;min-width:40px}}';
      document.head.append(style);
    }
    return (state,linked) => {
      if (state===-1) {group.remove();notice.remove();return;}
      const locale = (typeof lang==='function'?lang():lang)||'en';
      const text=i=>labels[locale.split('-')[0]]?.[i]||labels.en[i];
      group.toggleAttribute('data-linked',linked);
      dual.textContent=text(0);dual.title=linked?text(1):text(0);
      latest.textContent=text(3);local.textContent=text(4);
      latest.hidden=local.hidden=state!==2;
      dismiss.hidden=state===2;
      msg.textContent=state?text(state):'';
      notice.hidden=!state;
    };
  }
  function urlFor({kind,view,target,lang},id) {
    const url = new URL(target,location.href);
    // The deployed planners and demos are siblings, the source trees are nested.
    if (kind!=='meeting') {
      const match=location.pathname.match(/^(.*\/)(planners|demos)\/(dante|lcs)\/(?:index\.html)?$/);
      if (match && match[3]===kind) url.pathname=match[1]+(view==='2d'?'demos/':'planners/')+kind+'/index.html';
    }
    const language=typeof lang==='function'?lang():lang;
    if (language) url.searchParams.set('lang',language);
    url.hash='session='+id.slice(prefix.length);return url.href;
  }
  function connect(options) {
    const {kind,read,apply}=options;
    if (window.top!==window) return {close(){},refresh(){},changed(){},preview(){},cancel(){},navigate(){}};
    let id=active(kind), committed=cached(id), channel, timer, frame, closing=false;
    let dirty=false, state=0, applying=false, known, previewed=false, conflict, sending, pending, latestPreview;
    const render=toolbar(options,navigate,resolve);
    const refresh=()=>render(state,Boolean(id && committed && ![5,7].includes(state)));
    const status=n=>{state=n;refresh();};
    const serial=()=>JSON.stringify(read());
    function observe() {
      try {known=serial();} catch {known=undefined;}
    }
    async function show(record,preview=false) {
      if (closing || !record || !committed || record.rev<committed.rev) return;
      if (preview && (dirty || sending || conflict || latestPreview || frame)) return;
      if (!preview && (dirty || sending || conflict || latestPreview || frame)) {
        if (!conflict || conflict.rev < record.rev) conflict=record;
        status(2);return;
      }
      if (applying) {
        if (!pending || record.rev>=pending.record.rev) pending={record,preview};
        return;
      }
      applying=true;
      try {
        await apply(structuredClone(record.data),{preview});
        if (!preview) committed=record;
        previewed=preview && record!==committed;observe();status(0);
      } catch (e) {console.warn('Unable to restore linked plan',e);status(6);}
      finally {
        applying=false;
        if (pending) {const next=pending;pending=null;void show(next.record,next.preview);}
      }
    }
    function notify(type,data) {channel?.postMessage({type,rev:committed.rev,data});}
    function receive(r) {
      if (!r || !committed || r.rev<=committed.rev || closing) return;
      if (sending) {
        if (!pending || r.rev>pending.record.rev) pending={record:r,preview:false};
        return;
      }
      void show(r);
    }
    function storage(e) {if (e.key===id) receive(cached(id));}
    async function catchUp() {
      if (!id || !committed || closing) return;
      try {
        const {record}=await transact(id);
        if(!record){status(7);return;}
        if (record.rev>committed.rev) receive(record);
        else if (previewed && !dirty && !applying) void show(committed,true);
      } catch {status(5);}
    }
    function join() {
      if (!id) return;
      if (!committed) {status(7);return;}
      if (typeof BroadcastChannel==='function') {
        try {
          channel=new BroadcastChannel(id);
          channel.onmessage=({data:m})=>{
            if (!m || !committed || conflict) return;
            if (m.type==='commit') {if(m.rev>committed.rev) void catchUp();return;}
            if (dirty || sending || m.rev!==committed.rev) return;
            if (m.type==='preview' && m.data) void show({rev:m.rev,data:m.data},true);
            if (m.type==='cancel' && (previewed || applying)) void show(committed,true);
          };
        } catch { /* storage events still deliver committed actions */ }
      }
      window.addEventListener('storage',storage);
      window.addEventListener('pageshow',catchUp);
      window.addEventListener('pagehide',leave);
      window.addEventListener('focus',catchUp);
      refresh();void catchUp();
    }
    function leave() {
      if (dirty) void flush();
      else if (latestPreview || frame) cancel();
    }
    function changed() {
      if (applying || closing || !committed) return;
      if (frame) {cancelAnimationFrame(frame);frame=0;}
      dirty=true;clearTimeout(timer);timer=setTimeout(flush,60);
    }
    function preview() {
      if (!id || !channel || closing || applying || frame || conflict || !committed) return;
      frame=requestAnimationFrame(()=>{
        frame=0;
        try {latestPreview=serial();notify('preview',JSON.parse(latestPreview));}
        catch { /* A drag can pass through an invalid placement. */ }
      });
    }
    function cancel() {
      cancelAnimationFrame(frame);frame=0;latestPreview=null;
      if (channel && committed) notify('cancel');
    }
    async function save() {
      let text;
      try {text=serial();if (!text) throw Error();} catch {status(6);return false;}
      dirty=false;
      if (text===known && !latestPreview && !previewed) {status(0);return true;}
      try {
        const {record,updated}=await transact(id,committed.rev,JSON.parse(text));
        if (!record) {status(7);return false;}
        if (!updated && JSON.stringify(record.data)!==text) {conflict=record;status(2);return false;}
        committed=record;known=text;latestPreview=null;previewed=false;
        if ((cached(id)?.rev||0)<record.rev) localStorage.setItem(id,JSON.stringify(record));
        notify('commit');status(0);return true;
      } catch {dirty=true;status(5);return false;}
    }
    async function flush() {
      clearTimeout(timer);
      if (!id || !committed || conflict || closing || applying) return false;
      if (sending) {await sending;if (conflict || state===5) return false;}
      if (!dirty) return true;
      sending=save();
      const result=await sending;sending=null;
      if(pending && !applying) {const next=pending;pending=null;receive(next.record);}
      if (dirty && result) return flush();
      return result;
    }
    function resolve(keep) {
      if (!conflict) return;
      const r=conflict;conflict=null;dirty=false;cancel();
      if (keep) {committed=r;known=undefined;dirty=true;void flush();}
      else void show(r);
    }
    function open(dual) {
      const href=urlFor(options,id);
      if (!dual) {location.assign(href);return;}
      const popup=window.open(href,'_blank');
      if (!popup) status(8);else popup.opener=null;
    }
    async function navigate(dual=false) {
      if (closing || applying || conflict) return;
      if (location.protocol==='file:') {status(9);return;}
      if (!globalThis.indexedDB) {status(5);return;}
      if (!id) {
        let data;
        try {data=JSON.parse(serial());if (!data) throw Error();} catch {status(6);return;}
        const key=prefix+kind+'.'+uuid();
        const r={rev:1,at:Date.now(),data};
        try {
          localStorage.setItem(key,JSON.stringify(r));
          history.replaceState(history.state,'','#session='+key.slice(prefix.length));
          id=key;committed=r;known=JSON.stringify(data);join();expire().catch(()=>{});
        } catch {status(5);return;}
      } else {
        if (!committed) {status(7);return;}
        if (previewed && !dirty) {
          await show(committed,true);
          if (applying || conflict || previewed) return;
        }
        dirty=true;
        if (!await flush()) return;
      }
      open(dual);
    }
    function close() {
      closing=true;clearTimeout(timer);cancelAnimationFrame(frame);
      channel?.close();
      window.removeEventListener('storage',storage);
      window.removeEventListener('pageshow',catchUp);
      window.removeEventListener('pagehide',leave);
      window.removeEventListener('focus',catchUp);
      render(-1);
    }
    observe();refresh();join();
    return {changed,preview,cancel,refresh,navigate,close,flush};
  }
  globalThis.QnexSync={connect,current:kind=>cached(active(kind))?.data||null};
})();
