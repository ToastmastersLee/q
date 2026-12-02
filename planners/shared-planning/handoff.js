// Classic entry for standalone HTML and bundled planners. Only opaque handles cross page URLs.
(() => {
    const prefix='qnex:handoff:';
    const lifetime=24*60*60*1000;
    const pattern=/^#(ref|draft)=([a-z-]+)\.([a-z0-9]+)\.([0-9a-f]{24})$/;
    function makeRef(scope,kind) {
        const random=Array.from(crypto.getRandomValues(new Uint8Array(12)),n=>n.toString(16).padStart(2,'0')).join('');
        return '#'+scope+'='+kind+'.'+Date.now().toString(36)+'.'+random;
    }
    function share(kind,text) {
        const ref=makeRef('ref',kind);
        // Remove only expired transit records owned by these planners, never live drafts.
        for (const key of Object.keys(localStorage)) {
            if (!key.startsWith(prefix)) continue;
            const match=pattern.exec(key.slice(prefix.length));
            if (match && Date.now()-parseInt(match[3],36)>lifetime) localStorage.removeItem(key);
        }
        localStorage.setItem(prefix+ref,text);
        return ref;
    }
    function draft(kind,text,previous) {
        const match=pattern.exec(previous);
        const ref=match?.[1]==='draft' && match[2]===kind ? previous : makeRef('draft',kind);
        sessionStorage.setItem(prefix+ref,text);
        return ref;
    }
    function read(ref,kind) {
        const match=pattern.exec(ref);
        if (!match || match[2]!==kind) throw new Error('Invalid project reference / 工程引用无效');
        const key=prefix+ref;
        const text=sessionStorage.getItem(key) ?? (match[1]==='ref' ? localStorage.getItem(key) : null);
        if (text===null) throw new Error('Open the plan again or import its JSON / 请从规划器重新打开或导入工程 JSON');
        return text;
    }
    function referenced(hash) {return hash.startsWith('#ref=') || hash.startsWith('#draft=');}
    // Validate a legacy payload in the consumer first. Keep the current page reloadable.
    function retain(kind,text) {
        const ref=draft(kind,text,location.hash);
        if(location.hash!==ref) history.replaceState(history.state,'',ref);
        return ref;
    }
    globalThis.QnexHandoff={share,read,draft,retain,referenced};
})();
