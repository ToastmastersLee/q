// Classic script so the architecture portal can also open directly from disk.
(function () {
    const cables = {
        lan:   {name:'LAN / Ethernet / PoE+', label:'LAN / Ethernet', color:'#0074D9', media:['ethernet', 'lan', 'poe', 'poe+', 'poe++']},
        hdmi:  {name:'HDMI（视频）', label:'HDMI', color:'#FF4136', media:['hdmi']},
        usb:   {name:'USB', label:'USB', color:'#FFDC00', outline:true, media:['usb', 'usb-a', 'usb-b', 'usb-c']},
        rs232: {name:'RS232 / RS485', label:'RS232 / RS485', color:'#B10DC9', media:['rs232', 'rs485', 'rs-232', 'rs-485']},
        audio: {name:'Audio', label:'Audio', color:'#2ECC40', media:['audio', 'speaker']},
        ir:    {name:'IR 控制线（发射器）', label:'IR emitter', color:'#AAAAAA', media:['ir', 'ir-emitter']},
        relay: {name:'Relay 控制线', label:'Relay', color:'#FF851B', media:['relay']},
        power: {name:'电源', label:'AC / DC Power', color:'#111111', media:['power', 'ac', 'dc']}
    };
    const wireless = {label:'Wireless', color:'#111111', dash:'6 4'};
    const byMedium = new Map();
    for (const [id, style] of Object.entries(cables)) {
        style.id = id;
        for (const medium of [...style.media, style.label, style.name]) byMedium.set(medium.toLowerCase(), style);
    }
    // A colour family describes drawing conventions only. Port compatibility is checked separately.
    function cableStyle(medium) {
        const key = medium.trim().toLowerCase();
        return byMedium.get(key) || {id:'custom:' + key, label:medium, color:'#596776', custom:true};
    }
    globalThis.QnexWiring = {cables, wireless, cableStyle};
})();
