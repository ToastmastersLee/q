// Keep the drawing controls and their handlers alive when tabs or viewport size change.
(function (App) {
    const words = {
        en: ['2D classroom planner','Room','Length X','Depth Y','Reset','Setup','Devices','Coverage','Display','Hide sidebar','Show sidebar','Export','Restore demo defaults','Light','Dark'],
        zh: ['二维教室规划','房间预设','宽度 X','深度 Y','重置','配置','设备','覆盖','显示','收起侧栏','展开侧栏','导出','恢复演示默认值','浅色','深色'],
        es: ['Planificador 2D','Sala','Largo X','Fondo Y','Reiniciar','Ajustes','Equipos','Cobertura','Vista','Ocultar panel','Mostrar panel','Exportar','Restaurar demostración','Claro','Oscuro'],
        ja: ['教室プランナー 2D','教室','幅 X','奥行 Y','リセット','設定','機器','範囲','表示','パネルを閉じる','パネルを開く','出力','デモの初期値に戻す','ライト','ダーク'],
        ko: ['2D 강의실 설계','강의실','너비 X','깊이 Y','재설정','설정','장비','범위','표시','패널 숨기기','패널 열기','내보내기','데모 기본값 복원','밝게','어둡게'],
        it: ['Progetto aula 2D','Aula','Larg. X','Prof. Y','Ripristina','Imposta','Dispositivi','Copertura','Vista','Nascondi pannello','Mostra pannello','Esporta','Ripristina demo','Chiaro','Scuro'],
        hu: ['2D teremtervező','Terem','Szél. X','Mélys. Y','Alaphelyzet','Beállítás','Eszközök','Lefedettség','Nézet','Panel elrejtése','Panel mutatása','Exportálás','Bemutató alaphelyzetbe','Világos','Sötét'],
        ar: ['مخطط القاعة ثنائي الأبعاد','القاعة','الطول X','العمق Y','إعادة ضبط','إعداد','أجهزة','تغطية','عرض','إخفاء اللوحة','إظهار اللوحة','تصدير','استعادة الإعدادات الافتراضية','فاتح','داكن']
    };
    const $ = selector => document.querySelector(selector);
    const node = (tag, cls, id) => {
        const el = document.createElement(tag);
        if (cls) el.className = cls;
        if (id) el.id = id;
        return el;
    };
    function menu(cls, ...children) {
        const host = node('details', cls);
        const heading = node('summary'), content = node('div', 'dropdown');
        content.append(...children);
        host.append(heading, content);
        document.addEventListener('pointerdown', event => { if (!host.contains(event.target)) host.open = false; });
        host.addEventListener('focusout', e => { if (e.relatedTarget && !host.contains(e.relatedTarget)) host.open = false; });
        host.addEventListener('keydown', e => { if (e.key === 'Escape') { host.open = false; heading.focus(); } });
        content.addEventListener('click', e => { if (e.target.closest('button,a')) host.open = false; });
        return host;
    }
    window.addEventListener('DOMContentLoaded', () => {
        const sidebar = $('.sidebar'), nav = $('.top-nav'), main = $('.main-area'), s = App.state;
        const lang = $('#langSelect'), preset = $('#presetSelect'), toggle = $('#dante-options-toggle');
        const brand = node('div', 'workspace-brand');
        brand.innerHTML = '<span aria-hidden="true">◉</span><div><strong>Dante</strong><small></small></div>';
        const room = node('div','room-controls');
        const inputs = [preset];
        for (const key of ['length','width']) {
            const slider = $('#' + key + 'Slider');
            slider.max = 40;
            const input = node('input', '', 'room-' + key);
            Object.assign(input,{type:'number',min:2,max:40,step:0.1,required:true});
            input.onchange = () => {
                if (!input.checkValidity()) { input.reportValidity(); App.refreshWorkspace(); return; }
                slider.step = '0.01';
                slider.value = input.value;
                slider.dispatchEvent(new Event('input'));
                App.refreshWorkspace();
            };
            input.onkeydown = event => { if (event.key === 'Enter') input.blur(); };
            inputs.push(input);
        }
        for (const input of inputs) {
            const label = node('label');
            label.append(node('span'),input);
            room.append(label);
        }
        $('#t_scenarioLabel').parentElement.hidden=true;
        const reset = $('#t_reset');
        room.append($('#t_recalculate'),reset);
        const metrics = node('strong','room-metric','room-metric');
        const tools = node('div','plan-tools'), actions = node('div','view-actions');
        toggle.className = 'workspace-close';
        actions.append($('#t_themeBtn'),toggle);
        tools.append(metrics,actions);
        main.prepend(tools);
        const instruction = $('.instruction'), specs = $('#specsPanel');
        instruction.querySelector('summary').after($('#t_h1').parentElement);
        const home = nav.querySelector('a');
        const extras = menu('workspace-more',$('#t_open3d'),home);
        const exports = menu('workspace-export',node('button','','export-png'),$('#export-quotation'));
        const sync = node('div','view-switch','dante-views');
        nav.replaceChildren(brand,room,sync,lang,exports,extras);
        const legend = $('.coverage-legend');
        const notice = $('#handoff-error');
        main.prepend(notice);
        $('.planner-views').remove();
        const tabs = node('nav','settings-categories'), contents = node('div','workspace-panels');
        tabs.setAttribute('role','tablist');
        const panels = [
            ['workspace-settings','room',...sidebar.querySelectorAll('[data-settings-category=audio], [data-settings-category=room]')],
            ['workspace-bom','devices',$('#voice-panel'),$('#include-lcs').parentElement,$('#bomPanel'),$('#t_auxDisplaysLabel').closest('.control-group'),specs],
            ['settings-coverage-button','coverage',legend,...sidebar.querySelectorAll('[data-settings-category=coverage]')],
            ['settings-display-button','display',$('#display-options'),instruction]
        ];
        const defaults = node('button','reset-demo','reset-demo');
        const footer = node('footer','sidebar-footer');
        footer.append(defaults);
        sidebar.replaceChildren(tabs,contents,footer);
        sidebar.setAttribute('aria-label','Dante');
        const pages = panels.map(([id,key,...items]) => {
            const button = node('button','',id), pane = node('section','settings-category','settings-' + key);
            button.setAttribute('role','tab'); button.setAttribute('aria-controls',pane.id);
            pane.setAttribute('role','tabpanel'); pane.setAttribute('aria-labelledby',id); pane.tabIndex=0;
            pane.append(...items); contents.append(pane); tabs.append(button);
            button.onclick = () => activate(button);
            return {button,pane};
        });
        function activate(chosen) {
            for (const {button,pane} of pages) {
                button.setAttribute('aria-selected',String(chosen===button));
                button.tabIndex = chosen===button ? 0 : -1;
                pane.hidden = chosen!==button;
            }
        }
        tabs.onkeydown = event => {
            const buttons = pages.map(p=>p.button).filter(b=>!b.hidden);
            const i = buttons.indexOf(event.target), n=buttons.length;
            const direction = document.documentElement.dir==='rtl' ? -1 : 1;
            const index = {Home:0,End:n-1,ArrowRight:i+direction,ArrowLeft:i-direction}[event.key];
            if (index===undefined) return;
            event.preventDefault();
            const next = buttons[(index+n)%n];
            activate(next); next.focus();
        };
        const collapse = hidden => {
            sidebar.hidden = hidden;
            document.body.classList.toggle('workspace-open',!hidden);
            toggle.setAttribute('aria-expanded',String(!hidden));
            App.refreshWorkspace();
        };
        toggle.onclick = () => collapse(!sidebar.hidden);
        sidebar.addEventListener('keydown',e=>{
            if (e.key==='Escape') { collapse(true);toggle.focus(); }
        });
        const show = key => { collapse(false);activate($('#'+key)); };
        App.openTab = show;
        const help = node('button','','workspace-instructions'), reference = node('button','','workspace-reference');
        for (const [button,tab,details] of [[help,'settings-display-button',instruction],[reference,'workspace-bom',specs]]) {
            button.onclick = () => { show(tab); details.open=true; details.querySelector('summary').focus(); };
        }
        extras.lastChild.prepend(help,reference);
        $('#restore-recommended').hidden = true;
        $('#export-png').onclick = async event => {
            const button=event.currentTarget;
            button.disabled=true;
            try { await App.exportPlanPng(); }
            catch (error) { notice.hidden=false;notice.textContent=error.message; }
            finally {button.disabled=false;}
        };
        defaults.onclick = () => {
            if(s.smart || s.tracking) return;
            Object.assign(s,{equipment:App.defaultEquipment(),teachingDevices:[],manualAux:false,displayPlan:null,doorSide:'right',mainHeight:1.5,auxDrop:.7,podium:null,
                showAuxDisplays:true,showIFP:true,furnitureStyle:FurnitureCatalog.standard.id,audioDraft:null,audioLayout:{mode:'auto'}});
            preset.value='medium';
            App.applyScenario('medium'); App.syncFurniture(); App.toggleVisibility('all',false);
        };
        App.refreshWorkspace = () => {
            const code = lang.value, t = words[code] || words.en, audio = App.audioUIWords(code);
            document.documentElement.dir = code==='ar' ? 'rtl' : 'ltr';
            brand.querySelector('small').textContent=t[0];
            room.querySelectorAll('label span').forEach((span,i)=>span.textContent=t[i+1]);
            for (const [index,value,key] of [[1,s.roomLength,'length'],[2,s.roomWidth,'width']]) {
                const input=inputs[index];
                input.disabled=Boolean(s.smart || s.tracking);
                if (document.activeElement!==input || Number(input.value)!==value) input.value=value;
                $('#'+key+'Val').textContent=value+' m';
            }
            const p=s.heightProfile;
            metrics.textContent=s.roomLength+' × '+s.roomWidth+' × '+(p.mode==='split'?p.front+' / '+p.rear:p.front)+' m';
            pages.forEach(({button},i)=>button.textContent=t[i+5]);
            reset.textContent=t[4]; toggle.textContent=t[sidebar.hidden?10:9];
            exports.firstChild.textContent=t[11]+' ▾'; extras.firstChild.textContent=audio[11]+' ▾';
            const copy=$('#t_open3d');
            copy.textContent=copy.title=({zh:'独立打开 3D 副本',en:'Open a 3D copy'}[code] || App.presentationCopy(code).open3d)+' ↗';
            copy.setAttribute('aria-label',copy.textContent);
            help.textContent=audio[8]; reference.textContent=audio[9];
            $('#export-png').textContent=t[11]+' PNG';
            defaults.textContent=t[12]; defaults.disabled=Boolean(s.smart||s.tracking);
            $('#t_themeBtn').textContent=t[document.body.classList.contains('light-mode')?14:13];
            main.setAttribute('aria-label','Dante 2D');
            App.link?.refresh();
        };
        App.refreshAudioUI = App.createAudioControls($('#audio-count-controls'), {
            state:() => s, language:() => lang.value,
            name:type => App.audioName(type,lang.value),
            restore:() => App.restoreRecommended(), clear:() => App.clearAllDevices()
        });
        lang.addEventListener('change',() => { App.refreshWorkspace(); App.refreshAudioUI(); });
        activate(pages[0].button);
        collapse(false);
    });
})(window.AISpeech);
