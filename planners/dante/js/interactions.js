(function (App) {
    const state = App.state;
    const PPM = App.PPM;
    const svgCanvas = App.svgCanvas;
    const renderDevices = (...args) => App.renderDevices(...args);
    const calculateCoverage = (...args) => App.calculateCoverage(...args);

    let draggingDevice = null, before, pointerId;

    function getMousePosition(evt) {
        var CTM = svgCanvas.getScreenCTM();
        return {
            x: (evt.clientX - CTM.e) / CTM.a,
            y: (evt.clientY - CTM.f) / CTM.d
        };
    }

    svgCanvas.addEventListener('pointerdown', (e) => {
        if(e.button !== 0 || draggingDevice) return;
        let target = e.target;
        while (target && target.nodeName !== 'g' && !target.classList?.contains('device')) {
            target = target.parentNode;
            if (target === svgCanvas) return; 
        }
        if (target && target.classList?.contains('device')) {
            const id = target.dataset.id;
            draggingDevice = target.dataset.teachingId ? state.teachingDevices.find(d => d.id === target.dataset.teachingId) : target.dataset.auxId ? state.auxDisplays.find(d => d.id === target.dataset.auxId) : state.devices.find(d => String(d.id) === id);
            if (!draggingDevice) return;
            pointerId=e.pointerId;
            if (e.pointerType!=='mouse') svgCanvas.setPointerCapture(pointerId);
            before=structuredClone({devices:state.devices,teachingDevices:state.teachingDevices,auxDisplays:state.auxDisplays,
                manualAux:state.manualAux,displayPlan:state.displayPlan,audioLayout:state.audioLayout,manualAudio:state.manualAudio});
        }
    });

    svgCanvas.addEventListener('pointermove', (e) => {
        if (draggingDevice && e.pointerId===pointerId) {
            if (!svgCanvas.hasPointerCapture(pointerId)) svgCanvas.setPointerCapture(pointerId);
            if (draggingDevice.side) state.manualAux=true;
            else if (state.devices.includes(draggingDevice)) App.lockAudioCounts(state);
            App.link?.preview();
            const pos = getMousePosition(e);
            let tx = pos.x / PPM;
            let ty = pos.y / PPM;
            
            // Boundary collision prevention
            tx = Math.max(0, Math.min(state.roomLength, tx));
            ty = Math.max(0, Math.min(state.roomWidth, ty));
            
            if (App.checkDisplayMove?.(draggingDevice,tx,ty)) return;
            draggingDevice.x = tx;
            draggingDevice.y = ty;
            
            App.renderRoom();
        }
    });

    svgCanvas.addEventListener('dblclick', (e) => {
        let target = e.target;
        while (target && target.nodeName !== 'g' && !target.classList?.contains('device')) {
            target = target.parentNode;
            if (target === svgCanvas) return; 
        }
        if (target && target.classList?.contains('device')) {
            const id = target.dataset.id;
            const screenId=target.dataset.teachingId || target.dataset.auxId;
            if (state.displayPlan?.screens.some(s=>s.id===screenId)) {
                state.displayPlan={...state.displayPlan,screens:state.displayPlan.screens.filter(s=>s.id!==screenId)};
                App.renderRoom();return;
            }
            if (target.dataset.teachingId) {
                const d = state.teachingDevices.find(v => v.id === target.dataset.teachingId);
                if (state.tracking && d.type === 'station') return;
                const key = {qnex:'qnexCount',ifp:'ifpCount',station:'lcsCount',camera:'cameraCount'}[d.type];
                state.teachingDevices = state.teachingDevices.filter(v => v !== d);
                state.equipment[key]--; App.renderRoom(); return;
            }
            if (target.dataset.auxId) {
                state.manualAux = true;
                state.auxDisplays = state.auxDisplays.filter(d => d.id !== target.dataset.auxId);
                App.renderRoom(); return;
            }
            const idx = state.devices.findIndex(d => String(d.id) === id);
            if (idx > -1) {
                state.manualAudio = true;
                state.devices.splice(idx, 1);
                App.lockAudioCounts(state); state.audioDraft = null;
                renderDevices();
                calculateCoverage();
                document.getElementById('presetSelect').value = 'custom';
            }
        }
    });

    function finish(e) {
        if (!draggingDevice || e.pointerId!==pointerId) return;
        draggingDevice=null;
        if(e.type==='pointerup') App.link?.changed();
        else {Object.assign(state,before);App.renderRoom();App.link?.cancel();}
        before=null;
    }
    for(const type of ['pointerup','pointercancel','lostpointercapture']) svgCanvas.addEventListener(type,finish);

    App.getMousePosition = getMousePosition;
})(window.AISpeech);
