(function (App) {
    function updateBOM() {
        const list = document.getElementById('bomList');
        if (!list || !window.Quotation) return;
        const s = App.state, e = s.equipment, b = App.configuredBOM();
        const lang = document.getElementById('langSelect').value;
        // Reuse the mounted display editor across list redraws, including the fixed smart room.
        const editor=document.getElementById('display-layout');
        if (editor && list.contains(editor)) list.before(editor);
        if (s.smart) { App.renderSmartBOM(list,lang); return; }
        const copy = App.configurationCopy(lang);
        const display = App.getDisplayCopy(lang);
        list.replaceChildren();
        if (s.tracking?.hall === 'small') {
            const heading = document.createElement('strong');
            heading.textContent = App.voice.forTracking(s.tracking).configurationName(s.tracking, lang);
            list.append(heading);
        }
        function row(key, model, count, choices, onModel, onCount, note, choiceText = String, fieldLabel = copy.model) {
            const wrap = document.createElement('div'); wrap.className = 'editable-bom-row'; wrap.dataset.bomKey = key;
            let name;
            if (choices) {
                name = document.createElement('select'); if (key === 'qnex') name.id = 'qnex-model'; name.setAttribute('aria-label', `${fieldLabel}: ${choiceText(model)}`);
                choices.forEach(v => name.add(new Option(choiceText(v), v))); name.value = model;
                name.onchange = () => onModel(name.value);
            } else { name = document.createElement('span'); name.textContent = model; }
            const input = document.createElement('input'); input.type = 'number'; input.min = 0; input.max = 99; input.step = 1; input.value = count;
            input.setAttribute('aria-label', `${copy.quantity}: ${choiceText(model)}`); input.disabled = !onCount;
            input.onchange = () => { if (!App.validQuantity(input.value)) { input.value = count; return; } onCount(Number(input.value)); };
            if (key === 'qnex') {
                const label = document.createElement('label');
                label.htmlFor = name.id; label.textContent = copy.podiumModel;
                name.removeAttribute('aria-label'); wrap.append(label);
            }
            wrap.append(name, input);
            if (note) { const small = document.createElement('small'); small.textContent = note; wrap.append(small); }
            list.append(wrap);
        }
        const set = (key, value) => { e[key] = value; App.renderRoom(); };
        row('qnex', e.qnexModel, e.qnexCount, App.qnexModels, v => set('qnexModel', v), v => set('qnexCount', v));
        const zh=lang==='zh';
        if (e.qnexModel === 'NDP600') {
            const desks = TeachingStandCatalog;
            const label = id => id ? (zh && desks[id].labelZh) || desks[id].label :
                (zh?desks['hanyang-1600'].labelZh:desks['hanyang-1600'].label) + (zh?'（默认）':' (default)');
            row('stand', e.standId || '', e.qnexCount, ['', ...Object.keys(desks)],
                id => set('standId',id || undefined), null, copy.linked, label, zh ? '讲桌' : 'Teaching desk');
        }
        if (editor) list.append(editor);
        const podiumQuantity=list.querySelector('[data-bom-key="qnex"] input');
        const caption=document.createElement('label'); caption.textContent=zh?'讲台数量':'Podium count'; podiumQuantity.before(caption); caption.append(podiumQuantity);
        for (const {screen,count} of App.selectedScreenGroups()) row('screen-'+screen.id,
            (screen.zone==='front' ? (zh?'主屏':'Main screen') : display.title)+' · '+DisplayFit.label(screen),count);
        for (const type of ['m100', 'm40', 'dc20']) {
            row(type, App.audioName(type, document.getElementById('langSelect').value, s.showModels) +
                (type === 'm100' ? ' · A' : type === 'm40' ? ' · B' : ''), b.counts[type], null, null, null);
        }
        row('du11', App.audioName('du11',lang), b.du11, null, null, v => set('du11Count', v));
        row('processor', e.processorModel, b.processor?.count || 0, ['DP88', 'DP44'], v => set('processorModel', v), v => set('processorCount', v),null,v=>App.audioName(v,lang));
        if (!App.displayEditor && !s.displayPlan) for (const size of [55, 65, 75]) row(`aux-${size}`, size, b.counts[size],
            [55,65,75], value => {
                const nextSize = Number(value);
                const rule = App.DISPLAY_RULES.find(r => r.size === nextSize);
                s.manualAux = true;
                s.auxDisplays.filter(d => d.size === size).forEach(d => {
                    d.size = nextSize; d.maxDistance = rule.maxDistance;
                    d.coverageEnd = Math.min(s.roomWidth, d.y + rule.maxDistance);
                }); App.renderRoom();
            }, v => App.setAuxCount(size, v), null, n => `${display.title} · ${n}″`, display.size);
        if (e.lcsEnabled) {
            row('lcs', 'LCS810 GEN2', e.lcsCount, null, null, s.tracking ? null : v => {App.setStationOption('lcsCount', v);App.renderRoom();});
            if (s.tracking) for (const d of App.voice.inventory(s.tracking)) row('voice-'+d.role, App.voice.label(d,lang), d.quantity);
            else row('camera', 'CV870', e.cameraCount, null, null, v => set('cameraCount', v));
        }
        if (b.scheduler) row('cpl50', RoomScheduler.label(lang), 1);
        const warning = document.getElementById('processor-warning');
        if (warning) { warning.textContent = copy.capacity; warning.hidden = b.channels <= (b.processor?.count || 0) * (e.processorModel === 'DP44' ? 4 : 8); }
        App.refreshConfigurationUI?.();
        App.refreshAudioUI?.();
    }
    App.updateBOM = updateBOM;
})(window.AISpeech);
