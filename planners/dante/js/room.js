(function (App) {
    const state = App.state;
    const PPM = App.PPM;
    const EAR_HEIGHT = App.EAR_HEIGHT;
    const svgCanvas = App.svgCanvas;
    const renderAuxiliaryDisplays = (...args) => App.renderAuxiliaryDisplays(...args);
    const renderDevices = (...args) => App.renderDevices(...args);
    const calculateCoverage = (...args) => App.calculateCoverage(...args);

    function renderSeating(width, hall) {
        const layer = document.getElementById('tiered-seating');
        layer.replaceChildren();
        if (!hall) return;
        layer.setAttribute('transform', `scale(${PPM})`);
        function rectangle(x, y, w, h, fill, opacity, radius = 0) {
            const rect = document.createElementNS(svgCanvas.namespaceURI, 'rect');
            for (const [attribute,value] of Object.entries({x,y,width:w,height:h,fill,opacity,rx:radius}))
                rect.setAttribute(attribute,value);
            layer.append(rect);
        }
        for (const tier of hall.tiers) rectangle(.06,tier.start,width-.12,.028,'var(--room-stroke)',.48);
        for (const seat of hall.seats) {
            rectangle(seat.x-.26,seat.y-.25,.52,.50,'#77939b',.52,.06);
            rectangle(seat.x-.27,seat.y+.16,.54,.10,'#476870',.85,.035);
        }
    }

    function renderRoom() {
        if (state.smart) { App.renderSmartPlan(); return; }
        App.fitConfiguration();
        const len = state.roomLength;
        const wid = state.roomWidth;
        const pxLen = len * PPM;
        const pxWid = wid * PPM;
        const hall = (!state.tracking || state.caseId) && TieredSeating.hallLayout({width:len,depth:wid,height:state.height});
        renderSeating(len, hall);
        const stage = document.getElementById('stageBounds');
        const stageWidth = state.displayPlan ? state.displayPlan.stageMm/1000 : len;
        stage.setAttribute('x',(len-stageWidth)*PPM/2);stage.setAttribute('width',stageWidth*PPM);

        // Update bounds rect
        const bounds = document.getElementById('roomBounds');
        bounds.setAttribute('width', pxLen);
        bounds.setAttribute('height', pxWid);
        const desks=document.getElementById('student-desk-footprints');
        const style=FurnitureCatalog.classroom(state.furnitureStyle);
        const positions=hall || state.tracking || state.caseId ? [] : App.classroomDeskPositions(len,wid,style);
        desks.replaceChildren(...positions.map(([x,,z])=>{
            const rect=document.createElementNS(svgCanvas.namespaceURI,'rect');
            const width=style.widthMm/1000, depth=style.depthMm/1000;
            for (const [key,value] of Object.entries({x:(x-width/2)*PPM,y:(z-depth/2)*PPM,
                width:width*PPM,height:depth*PPM,rx:2,fill:style.topColor,'data-furniture':style.id})) rect.setAttribute(key,value);
            return rect;
        }));
        App.syncFurniture?.();
        const splitLine = document.getElementById('overlay-heightSplit');
        splitLine.setAttribute('x2', pxLen);
        splitLine.setAttribute('y1', state.heightProfile.split * PPM);
        splitLine.setAttribute('y2', state.heightProfile.split * PPM);

        // Update dimension lines
        // Length Dim Line (Top)
        const lengthDimLine = document.getElementById('lengthDimLine');
        lengthDimLine.setAttribute('x2', pxLen);
        const lengthDimText = document.getElementById('lengthDimText');
        lengthDimText.setAttribute('x', pxLen / 2);
        lengthDimText.textContent = (state.tracking ? len.toFixed(2) : len.toFixed(1)) + ' m';

        // Width Dim Line (Left)
        const widthDimLine = document.getElementById('widthDimLine');
        widthDimLine.setAttribute('y2', pxWid);
        const widthDimText = document.getElementById('widthDimText');
        widthDimText.setAttribute('y', pxWid / 2);
        widthDimText.textContent = (state.tracking ? wid.toFixed(2) : wid.toFixed(1)) + ' m';
        widthDimText.setAttribute('transform', `rotate(-90 -28 ${pxWid / 2})`);

        const doors = App.sideWallDoors(wid);
        const left=state.doorSide==='left';
        const scheduler = App.hallScheduler(state,state.doorSide);
        const marker = document.getElementById('scheduler-marker');
        marker.setAttribute('display', scheduler ? 'inline' : 'none');
        if (scheduler) marker.setAttribute('transform', `translate(${scheduler.x * PPM} ${scheduler.y * PPM})`);
        const doorSize = doors.width * PPM;
        document.querySelectorAll('#doorGroup > g').forEach((door, index) => {
            const hingeY = doors.centers[index] * PPM - doorSize / 2;
            door.setAttribute('transform', `translate(${left?0:pxLen} ${hingeY})`);
            door.querySelector('use').setAttribute('transform', `scale(${left?-doorSize:doorSize} ${doorSize})`);
            const label = door.querySelector('text');
            label.setAttribute('x', (left?1:-1)*doorSize / 2);
            label.setAttribute('y', doorSize / 2);
        });

        // Update SVG viewBox and sizes for responsiveness
        const padding = 45;
        const svgW = pxLen + padding * 2;
        const svgH = pxWid + padding * 2;
        svgCanvas.setAttribute('viewBox', `-${padding} -${padding} ${svgW} ${svgH}`);
        
        renderAuxiliaryDisplays();
        renderDevices();
        calculateCoverage();
        App.drawVoicePlan?.();
    }

    // --- Acoustic Calculations ---
    function updateRadiiFromHeight(ceilingHeight) {
        const profile = state.heightProfile;
        Object.assign(state.radii, App.radiiForHeight(profile.front, profile.drop));
        if (profile.manualPickup !== null) state.radii.m100Pickup = profile.manualPickup;
        if (profile.manualPA !== null) state.radii.m100PA = profile.manualPA;

        // Sync with inputs
        document.getElementById('m100PickupInput').value = state.radii.m100Pickup.toFixed(2);
        document.getElementById('m100PAInput').value = state.radii.m100PA.toFixed(2);
        document.getElementById('m40PickupInput').value = state.radii.m40Pickup.toFixed(2);
        document.getElementById('m40PAInput').value = state.radii.m40PA.toFixed(2);
        document.getElementById('dc20Input').value = state.radii.dc20.toFixed(2);
    }

    App.renderRoom = renderRoom;
    App.updateRadiiFromHeight = updateRadiiFromHeight;
})(window.AISpeech);
