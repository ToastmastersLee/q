// The Smart Classroom schedule owns device instances. These sheets describe proposed
// physical terminations for its Dante audio and teaching/recording subsystems.
(function (App) {
    const routing = globalThis.QnexCableRouting;
    const {cableStyle} = globalThis.QnexWiring;
    const ns = 'http://www.w3.org/2000/svg';
    const label = (zh,en) => document.getElementById('langSelect').value === 'zh' ? zh : en;

    function role(d) {
        const names={
            m100:['天花麦克风','Ceiling microphone'],dc20:['天花扬声器','Ceiling loudspeaker'],
            adapter:['USB 音频接口','USB audio interface'],processor:['音频处理器','Audio processor'],
            ops:['会议主机','Meeting host'],switch:['网络交换机','Network switch'],station:['录播主机','Recorder'],
            ifp:['前方互动屏','Front display'],podium:['讲台','Podium'],s210:['吊麦','Ceiling microphone'],
            'document-camera':['实物展台','Document camera'],
            camera:d.role==='teacher'?['教师摄像机','Teacher camera']:['学生摄像机','Student camera']
        };
        return label(...names[d.type]);
    }

    function sheets(room) {
        const byType = type => room.devices.filter(d=>d.type===type);
        const one = type => {
            const devices=byType(type);
            if(devices.length!==1)throw new Error(label('请核对设备清单','Review the device schedule')+' · '+type);
            return devices[0];
        };
        const sw=one('switch'), dsp=one('processor'), du=one('adapter'), pc=one('ops');
        const mics=byType('m100'), speakers=byType('dc20');
        const panel=one('ifp'), podium=one('podium'), recorder=one('station');
        const doc=one('document-camera'), cams=byType('camera'), mic=one('s210');
        let index=0;
        function cable(a,portA,b,portB,medium) {
            return {key:routing.cableNumber(index++),from:{id:a.id,port:portA},to:{id:b.id,port:portB},medium};
        }
        const network=[...mics,...speakers,dsp,du].map((d,i)=>cable(d,'Dante',sw,'P'+(i+1),'ethernet'));
        return [
            {title:label('Dante 音频','Dante audio'),columns:[[...mics,dsp,du,pc],[sw],speakers],
                cables:[...network,cable(du,'USB',pc,'USB','usb')],
                note:label('交换机 P1–P'+network.length+' 为规划端口。会议主机暂按屏内 OPS，现场核对 USB 接入点。',
                    'Switch P1–P'+network.length+' are proposed assignments. The display OPS is the proposed USB meeting host.')},
            {title:label('教学显示与录播','Display and recording'),columns:[[doc,...cams],[podium,panel,mic],[recorder]],
                cables:[cable(doc,'HDMI OUT',podium,'HDMI IN 1','hdmi'),cable(podium,'HDMI OUT 1',panel,'HDMI IN','hdmi'),
                    cable(panel,'HDMI OUT',recorder,'HDMI IN 1','hdmi'),
                    ...cams.map((d,i)=>cable(d,'LAN',recorder,'PoE '+(i+1),'ethernet')),
                    cable(mic,'MIC OUT',recorder,'MIC 1','audio')],
                note:label('显示屏 HDMI 输出回送课件画面。摄像机网口与录播 PoE 口按方案配对，现场核对端口标识。',
                    'The display HDMI output returns the courseware picture. Verify the proposed camera-to-recorder PoE assignments on site.')}
        ];
    }

    function layout(sheet) {
        const nodes=new Map();
        sheet.columns.forEach((col,i)=>col.forEach(d=>nodes.set(d.id,{device:d,col:i,x:i*334,width:240,left:[],right:[]})));
        for(const c of sheet.cables) {
            for(const [end,other] of [[c.from,c.to],[c.to,c.from]]) {
                const n=nodes.get(end.id),dest=nodes.get(other.id);
                // For same-column runs the left gutter is free on both devices.
                const side=dest.col>n.col?1:-1;
                const row=side===1?n.right:n.left;
                row.push({end,key:c.key,side,medium:c.medium});
            }
        }
        const gap=24;
        const heights=sheet.columns.map(col=>col.reduce((sum,d)=>{
            const n=nodes.get(d.id);
            n.height=61+Math.max(n.left.length,n.right.length)*28;
            return sum+n.height+gap;
        },0)-gap);
        const anchors=new Map();
        sheet.columns.forEach((col,i)=>{
            let y=Math.round((Math.max(...heights)-heights[i])/2);
            for(const d of col) {
                const n=nodes.get(d.id);n.y=y;y+=n.height+gap;
                for(const row of [n.left,n.right])row.forEach((pin,j)=>{
                    pin.y=66+j*28;
                    anchors.set(pin.end,{x:n.x+(pin.side===1?n.width:0),y:n.y+pin.y,side:pin.side});
                });
            }
        });
        const paths=routing.routeTopology([...nodes.values()],sheet.cables.map(c=>({key:c.key,from:anchors.get(c.from),to:anchors.get(c.to)})));
        if([...paths.values()].some(route=>route.obstructed))throw new Error(label('端口间距不足，请复核布局。','Insufficient clearance between ports.'));
        const points=[...paths.values()].flatMap(p=>p.points);
        const left=Math.min(0,...points.map(p=>p.x))-16,top=Math.min(0,...points.map(p=>p.y))-16;
        const right=Math.max(...[...nodes.values()].map(n=>n.x+n.width),...points.map(p=>p.x))+16;
        const bottom=Math.max(...heights,...points.map(p=>p.y))+16;
        return {nodes,paths,viewBox:[left,top,right-left,bottom-top].join(' ')};
    }

    function element(tag,cls,content) {
        const el=document.createElement(tag);
        if(cls)el.className=cls;
        if(content!==undefined)el.textContent=content;
        return el;
    }
    function svg(tag,attrs,parent,content) {
        const el=document.createElementNS(ns,tag);
        for(const [key,value] of Object.entries(attrs))el.setAttribute(key,value);
        if(content!==undefined)el.textContent=content;
        parent.append(el);return el;
    }
    function attachTrace(el,key,isSvg) {
        el.dataset.trace=key;
        if(isSvg) {
            el.setAttribute('tabindex','0');el.setAttribute('role','button');
            el.addEventListener('keydown',e=>{
                if(e.key==='Enter'||e.key===' '){e.preventDefault();el.dispatchEvent(new MouseEvent('click',{bubbles:true}));}
            });
        }
        el.setAttribute('aria-pressed','false');
    }
    function renderSheet(sheet,room) {
        const section=element('section','wiring-sheet');
        const {nodes,paths,viewBox}=layout(sheet);
        const heading=element('header','wiring-sheet-title');
        heading.append(element('h2','',sheet.title),element('span','',room.roomName(document.getElementById('langSelect').value)+' · '+sheet.cables.length+label(' 根线',' cables')));
        const status=element('p','wiring-selection');status.setAttribute('role','status');
        const scroll=element('div','wiring-canvas');
        const diagram=svg('svg',{xmlns:ns,viewBox,role:'group','aria-label':sheet.title},scroll);
        const name=end=>end.id+' · '+App.smartRoom.label(nodes.get(end.id).device,document.getElementById('langSelect').value)+' / '+end.port;
        for(const c of sheet.cables) {
            const group=svg('g',{'data-edge':c.key,'aria-label':c.key+' · '+name(c.from)+' ↔ '+name(c.to)},diagram);
            attachTrace(group,c.key,true);
            svg('title',{},group,group.getAttribute('aria-label'));
            const d=paths.get(c.key).path;
            svg('path',{d,stroke:'transparent','stroke-width':14,fill:'none'},group);
            const strokes=routing.cableStrokes(cableStyle(c.medium),false);
            strokes.forEach((s,i)=>svg('path',{d,stroke:s.color,'stroke-width':s.width,fill:'none',
                class:i===strokes.length-1?'wire-ink':i===0?'wire-halo':'wire-outline'},group));
        }
        for(const n of nodes.values()) {
            const g=svg('g',{'data-device':n.device.id,transform:'translate('+n.x+' '+n.y+')'},diagram);
            svg('rect',{width:n.width,height:n.height,rx:8,class:'wiring-card'},g);
            svg('text',{x:14,y:21,class:'wiring-device-id'},g,n.device.id+'  ·  '+role(n.device));
            svg('text',{x:14,y:43,class:'wiring-model'},g,App.smartRoom.label(n.device,document.getElementById('langSelect').value));
            for(const pin of [...n.left,...n.right]) {
                const left=pin.side===-1, x=left?0:n.width;
                const port=svg('g',{'data-port':pin.end.port,'aria-label':name(pin.end)+' · '+pin.key},g);
                attachTrace(port,pin.key,true);
                svg('rect',{x:left?0:n.width/2,y:pin.y-13,width:n.width/2,height:26,rx:4,class:'wiring-port-area'},port);
                svg('circle',{cx:x,cy:pin.y,r:3.8,fill:cableStyle(pin.medium).color,class:'wiring-socket'},port);
                svg('text',{x:left?10:n.width-10,y:pin.y+4,'text-anchor':left?'start':'end',class:'wiring-port'},port,pin.end.port);
                svg('text',{x:left?112:n.width-112,y:pin.y+4,'text-anchor':left?'end':'start',class:'wiring-number'},port,pin.key);
            }
        }
        const register=element('table','wiring-register'),header=register.createTHead().insertRow();
        for(const h of [label('线号','Cable'),label('端口 A','Port A'),label('端口 B','Port B'),label('介质','Medium')])header.append(element('th','',h));
        const body=register.createTBody();
        for(const c of sheet.cables) {
            const row=body.insertRow(); row.dataset.cable=c.key;
            const btn=element('button','',c.key);btn.type='button';attachTrace(btn,c.key,false);
            row.insertCell().append(btn);
            for(const value of [name(c.from),name(c.to),cableStyle(c.medium).label])row.insertCell().textContent=value;
        }
        function select(key) {
            const c=sheet.cables.find(c=>c.key===key);
            section.dataset.selected=c?c.key:'';
            for(const el of section.querySelectorAll('[data-trace]'))el.setAttribute('aria-pressed',String(el.dataset.trace===c?.key));
            status.textContent=c?c.key+'　'+name(c.from)+'　↔　'+name(c.to):label('点端口或线号，可同时高亮线缆两端。','Select a port or cable number to highlight both ends.');
        }
        section.addEventListener('click',e=>{
            const el=e.target.closest('[data-trace]');
            if(el)select(section.dataset.selected===el.dataset.trace?null:el.dataset.trace);
        });
        section.append(heading,status,scroll,element('p','wiring-note',sheet.note),register);
        select(null);return section;
    }

    window.addEventListener('DOMContentLoaded',()=>{
        const language=document.getElementById('langSelect');
        const entry=element('a','wiring-entry');
        const url=new URL(location.pathname,location.href);
        const active=App.smartRoom.active();
        function updateLink() {
            url.searchParams.set('room',App.smartRoom.key);url.searchParams.set('lang',language.value);url.searchParams.set('view','wiring');
            entry.href=url.href;
            entry.textContent=active?label('端口接线图','Port wiring'):label('智慧教室接线示例','Smart classroom wiring');
        }
        updateLink();language.addEventListener('change',updateLink);
        document.querySelector('.workspace-more .dropdown').append(entry);
        if(!active){entry.target='_blank';entry.rel='noopener';return;}
        const root=element('main','dante-wiring');root.hidden=true;document.body.append(root);
        function open() {
            root.replaceChildren();
            const bar=element('header','wiring-header');
            const nav=element('nav','wiring-tabs');
            const back=element('button','',label('返回 2D','Back to 2D'));
            const print=element('button','',label('打印接线图','Print wiring'));
            const title=element('h1','','Dante · '+label('端口接线图','Port wiring'));
            title.tabIndex=-1;
            bar.append(title,back,print);
            back.onclick=()=>{
                root.hidden=true;document.body.classList.remove('wiring-open');
                const loc=new URL(location.href);loc.searchParams.delete('view');history.replaceState(null,'',loc);
                entry.focus();
            };
            print.onclick=()=>window.print();
            root.append(bar,nav);
            try {
                const diagrams=sheets(App.smartRoom);
                const panels=diagrams.map(sheet=>renderSheet(sheet,App.smartRoom));
                diagrams.forEach((sheet,i)=>{
                    const btn=element('button','',sheet.title);
                    btn.onclick=()=>{
                        panels.forEach((panel,j)=>{panel.hidden=j!==i;nav.children[j].setAttribute('aria-pressed',String(i===j));});
                    };
                    nav.append(btn);root.append(panels[i]);
                });
                nav.firstChild.click();
            } catch(e) {
                const message=element('p','',e.message);message.setAttribute('role','alert');root.append(message);print.disabled=true;
            }
            root.hidden=false;document.body.classList.add('wiring-open');window.scrollTo(0,0);title.focus();
        }
        entry.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();history.replaceState(null,'',entry.href);open();};
        if(new URL(location.href).searchParams.get('view')==='wiring')open();
    });
})(window.AISpeech);
