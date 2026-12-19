// Keep camera, theme, coverage overlays and tab selection local to each view.
(function (App) {
    const s = App.state, el = id => document.getElementById(id);
    const lang = () => el('langSelect').value;
    function read() {
        if (s.smart) return {smart:true};
        const snapshot = App.snapshotFromState(s,'en');
        return {snapshot,audioDraft:s.audioDraft||null,preset:el('presetSelect').value,manualAux:s.manualAux,doorSide:s.doorSide || 'right',
            mainHeight:s.mainHeight ?? 1.5,auxDrop:s.auxDrop ?? .7,podium:s.podium,
            screenVisibility:{front:s.showIFP,side:s.showAuxDisplays}};
    }
    function apply(data) {
        if (data.smart && s.smart) return;
        const p=App.validateSnapshot(data.snapshot);
        const visible = data.screenVisibility || p.screenVisibility;
        if (!p.equipment || !p.audioLayout) throw Error('Incomplete Dante plan');
        Object.assign(s,{
            roomLength:p.length,roomWidth:p.width,height:p.height,heightProfile:p.heightProfile,
            devices:p.devices,radii:p.radii,equipment:p.equipment,teachingDevices:p.teachingDevices,
            audioDraft:App.linkedAudioDraft(data.audioDraft,p.devices),audioLayout:p.audioLayout,manualAudio:p.audioLayout.mode==='fixed',
            auxDisplays:p.displays,displayPlan:p.displayPlan||null,manualAux:data.manualAux!==false,
            tracking:p.tracking||null,namedHall:Boolean(p.namedHall),furnitureStyle:p.furnitureStyle,
            doorSide:data.doorSide,mainHeight:data.mainHeight,auxDrop:data.auxDrop,podium:data.podium,
            showIFP:visible?.front!==false,showAuxDisplays:visible?.side!==false,showModels:false
        });
        for (const d of [...s.devices,...s.teachingDevices,...s.auxDisplays]) {
            const n=Number(String(d.id).replace(/^(teaching-|aux-)/,''));
            if(Number.isSafeInteger(n)) App.idCounter=Math.max(App.idCounter,n+1);
        }
        el('presetSelect').value=data.preset||'custom';
        for(const [id,value] of [['lengthSlider',p.length],['widthSlider',p.width]]) {
            el(id).step='.01';el(id).value=value;
        }
        for(const id of ['lengthSlider','widthSlider','t_reset','include-lcs']) el(id).disabled=Boolean(p.tracking);
        for(const [id,key] of Object.entries(App.inputMapping)) el(id).value=p.radii[key].toFixed(2);
        App.refreshHeightUI();App.renderRoom();App.syncFurniture();App.refreshWorkspace();
    }
    window.addEventListener('DOMContentLoaded',()=>{
        const initial=QnexSync.current('dante');
        const language=new URLSearchParams(location.search).get('lang');
        if (initial && language && [...el('langSelect').options].some(o=>o.value===language)) {
            el('langSelect').value=language;
            el('langSelect').dispatchEvent(new Event('change'));
        }
        if(initial) apply(initial);
        App.link=QnexSync.connect({kind:'dante',view:'2d',target:'three-demo/index.html',
            host:el('dante-views'),lang,read,apply});
        // Capture before a control is replaced by its own change handler. The
        // session reads the completed edit after the event dispatch has finished.
        const changed=event=>{
            if(s.smart || event.target.closest('#langSelect,[data-legend],[data-visibility],#dante-views')) return;
            App.link.changed();
        };
        document.addEventListener('change',changed,true);
        document.addEventListener('input',e=>{
            if (e.target.matches('input[type=range]') || Object.hasOwn(App.inputMapping,e.target.id)) changed(e);
        },true);
        document.addEventListener('click',e=>{
            if(e.target.closest('#t_reset,#reset-demo,#t_recalculate,#resetM100Radii,#settings-room button,#display-layout button,#voice-panel button,[data-seat]')) changed(e);
        },true);
        App.svgCanvas.addEventListener('dblclick',changed,true);
    });
    App.exportPlanPng=async ()=>{
        const source=App.svgCanvas, svg=source.cloneNode(true);
        const style=getComputedStyle(source);
        for(const key of style) if(key.startsWith('--')) svg.style.setProperty(key,style.getPropertyValue(key));
        svg.style.fontFamily=style.fontFamily;
        const box=source.viewBox.baseVal, scale=2400/Math.max(box.width,box.height);
        const canvas=document.createElement('canvas');
        canvas.width=Math.round(box.width*scale); canvas.height=Math.round(box.height*scale);
        svg.setAttribute('width',canvas.width);svg.setAttribute('height',canvas.height);
        const url=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)],{type:'image/svg+xml'}));
        try {
            const image=new Image();image.src=url; await image.decode();
            const context=canvas.getContext('2d');
            context.fillStyle=document.body.classList.contains('light-mode')?'#ffffff':'#101f30';
            context.fillRect(0,0,canvas.width,canvas.height); context.drawImage(image,0,0);
            const link=document.createElement('a');
            link.download='dante-'+s.roomLength+'x'+s.roomWidth+'-2d.png';
            link.href=canvas.toDataURL('image/png');link.click();
        } finally {URL.revokeObjectURL(url);}
    };
})(window.AISpeech);
