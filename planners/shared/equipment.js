// Public room pages load the five-device viewer only on request. Its canvas,
// camera and controls belong to the dialog, independent of the active plan.
(()=>{
  const entry=document.currentScript;
  const pane=document.querySelector('#sidebar-devices, #pane-devices');
  if(!pane || document.querySelector('#equipment-preview'))return;
  const words={
    en:'3D equipment preview',zh:'设备 3D 预览',ja:'機器の3Dプレビュー',ko:'장비 3D 미리보기',
    mn:'Төхөөрөмжийг 3D-ээр харах',es:'Vista 3D de equipos',fr:'Aperçu 3D des équipements',ar:'عرض الأجهزة ثلاثي الأبعاد'
  };
  const language=()=>document.documentElement.lang.split('-')[0];
  const button=document.createElement('button');
  button.type='button';
  button.id='equipment-preview';
  button.setAttribute('aria-haspopup','dialog');
  button.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M12 2 22 7.5v9L12 22 2 16.5v-9ZM2 7.5 12 13l10-5.5M12 13v9M7 5l10 5.5"/></svg><span></span>';
  const label=()=>button.lastElementChild.textContent=words[language()]||words.en;
  label();
  new MutationObserver(label).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  const style=document.createElement('style');
  style.textContent=`
    #equipment-preview{display:flex;align-items:center;justify-content:center;gap:9px;width:100%;
      font-size:13px;line-height:1.3;font-weight:600;color:#00696a;background:#eef8f7;
      padding:9px 12px;min-height:38px;height:auto;border-radius:8px;border:1px solid #acd7d4;cursor:pointer}
    #equipment-preview:hover{background:#d8f1ee}
    [data-theme=dark] #equipment-preview{background:#183b42;color:#99f1e1;border-color:#30656c}
    [data-theme=dark] #equipment-preview:hover{background:#20515a}
    #equipment-dialog{border:0;padding:0;border-radius:16px;overflow:hidden;width:min(1060px,96vw);max-width:96vw;
      height:min(785px,92dvh);max-height:94dvh;box-shadow:0 18px 78px #071c3066}
    #equipment-dialog::backdrop{background:#081d32a6}
    #equipment-dialog iframe{width:100%;height:100%;display:block;border:0}
  `;
  document.head.append(style);
  pane.prepend(button);
  button.addEventListener('click',()=>{
    const url=new URL('equipment.html',entry.src);
    url.search=new URL(entry.src).search;
    url.searchParams.set('model',entry.dataset.start);
    url.searchParams.set('lang',language());
    url.searchParams.set('theme',document.documentElement.dataset.theme==='dark'?'dark':'light');
    const dialog=document.createElement('dialog'),frame=document.createElement('iframe');
    dialog.id='equipment-dialog';
    dialog.setAttribute('aria-label',button.textContent);
    frame.title=button.textContent;
    frame.src=url.href;
    dialog.append(frame);
    document.body.append(dialog);
    function close(e){
      const local=location.protocol==='file:' && e.origin==='null';
      if(e.source===frame.contentWindow && (local||e.origin===location.origin) && e.data==='equipment-close')dialog.close();
    }
    window.addEventListener('message',close);
    dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
    dialog.addEventListener('close',()=>{
      window.removeEventListener('message',close);
      dialog.remove();
      button.focus({preventScroll:true});
    },{once:true});
    dialog.showModal();
    frame.focus();
  });
})();
