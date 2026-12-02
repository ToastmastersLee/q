// Shared by the standalone Dante planner and the bundled LCS workspace.
(() => {
// Orthogonal routes use the gaps around cards. A grid point on an existing wire
// may only be crossed straight through. Bends and terminal leads stay exclusive.
const pitch = 14;
const horizontal = 3, vertical = 12;
const distance = (a,b) => Math.abs(a.x-b.x)+Math.abs(a.y-b.y);
const lead = p => ({x:p.x+p.side*pitch,y:p.y});

function coordinates(required, borders, lanes) {
    const values = new Set(required);
    // Keep optional tracks far enough apart for a printed crossing to be legible.
    const extra = borders.flatMap(([edge,side])=>Array.from({length:lanes},(_,i)=>edge+side*(i+1)*pitch));
    for (const value of extra) {
        if (![...values].some(v=>Math.abs(v-value)<9)) values.add(value);
    }
    return [...values].sort((a,b)=>a-b);
}

// A small min-heap keeps path searches responsive as users move cards.
function enqueue(heap,item) {
    let i=heap.length;
    while(i>0) {
        const parent=(i-1)>>1;
        if(heap[parent].rank<=item.rank)break;
        heap[i]=heap[parent];i=parent;
    }
    heap[i]=item;
}
function dequeue(heap) {
    const first=heap[0],last=heap.pop();
    if(heap.length) {
        let i=0;
        while(2*i+1<heap.length) {
            let j=2*i+1;
            if(j+1<heap.length && heap[j+1].rank<heap[j].rank)j++;
            if(last.rank<=heap[j].rank)break;
            heap[i]=heap[j];i=j;
        }
        heap[i]=last;
    }
    return first;
}

function simplify(points) {
    const result=[];
    for(const p of points) {
        const a=result[result.length-2], b=result[result.length-1];
        if(b && b.x===p.x && b.y===p.y)continue;
        if(a && ((a.x===b.x && b.x===p.x) || (a.y===b.y && b.y===p.y)))result.pop();
        result.push({x:p.x,y:p.y});
    }
    return result;
}

function routeOnGrid(boxes,wires,lanes) {
    const pins=wires.flatMap(w=>[w.from,w.to]);
    const xb=boxes.flatMap(b=>[[b.x,-1],[b.x+b.width,1]]);
    const yb=boxes.flatMap(b=>[[b.y,-1],[b.y+b.height,1]]);
    const xs=coordinates([...xb.map(v=>v[0]),...pins.map(p=>lead(p).x)],xb,lanes);
    const ys=coordinates([...yb.map(v=>v[0]),...pins.map(p=>p.y)],yb,lanes);
    const cols=xs.length;
    const index=(x,y)=>ys.indexOf(y)*cols+xs.indexOf(x);
    const point=n=>({x:xs[n%cols],y:ys[Math.floor(n/cols)]});
    const blocked=new Uint8Array(cols*ys.length), occupied=new Uint8Array(blocked.length);
    for(const b of boxes) {
        const left=xs.findIndex(x=>x>b.x-8), stop=xs.findIndex(x=>x>=b.x+b.width+8);
        const right=stop<0?cols:stop;
        for(let y=0;y<ys.length;y++) {
            if(ys[y]>b.y-8 && ys[y]<b.y+b.height+8)blocked.fill(1,y*cols+left,y*cols+right);
        }
    }
    const reserved=new Set();
    for(const pin of pins) {
        const outer=lead(pin);
        // Reserve the whole lead, even if another card adds a grid column in it.
        for(let col=Math.min(xs.indexOf(pin.x),xs.indexOf(outer.x));col<=Math.max(xs.indexOf(pin.x),xs.indexOf(outer.x));col++)
            reserved.add(index(xs[col],pin.y));
    }
    const paths=new Map();
    for(const wire of wires) {
        const start=lead(wire.from), end=lead(wire.to);
        const begin=index(start.x,start.y), goal=index(end.x,end.y);
        const heap=[], cost=new Map(), prev=new Map();
        // State includes the incoming axis. A turn costs enough to favour readable paths.
        const initial=begin*2;
        if(!blocked[begin] && !blocked[goal]) {
            cost.set(initial,0);
            enqueue(heap,{key:initial,cost:0,rank:distance(start,end)});
        }
        let finish;
        while(heap.length) {
            const item=dequeue(heap);
            if(item.cost!==cost.get(item.key))continue;
            const n=Math.floor(item.key/2),col=n%cols, row=Math.floor(n/cols);
            if(n===goal){finish=item.key;break;}
            const p={x:xs[col],y:ys[row]};
            const neighbors=[col>0?n-1:-1,col+1<cols?n+1:-1,row>0?n-cols:-1,row+1<ys.length?n+cols:-1];
            for(let dir=0;dir<4;dir++) {
                const next=neighbors[dir],axis=dir>>1, mask=axis?vertical:horizontal;
                if(next<0 || blocked[next] || (next!==goal && reserved.has(next)))continue;
                if((occupied[n]&mask) || (occupied[next]&mask))continue;
                const q=point(next),key=next*2+axis;
                const score=item.cost+distance(p,q)+(axis!==(item.key%2)?24:0)+(occupied[next]?90:0);
                if(score>=(cost.get(key)??Infinity))continue;
                cost.set(key,score);prev.set(key,item.key);
                enqueue(heap,{key,cost:score,rank:score+distance(q,end)});
            }
        }
        if(finish===undefined)continue;
        const nodes=[];
        for(let k=finish;k!==undefined;k=prev.get(k))nodes.push(Math.floor(k/2));
        nodes.reverse();
        for(let i=1;i<nodes.length;i++) {
            const a=nodes[i-1],b=nodes[i],mask=a%cols===b%cols?vertical:horizontal;
            for(const n of [a,b]) {
                occupied[n]|=mask;
                // Dragged cards can introduce tracks only a pixel apart. Reserve
                // neighbouring parallel tracks within the width of a crossing.
                const across=mask===vertical?xs:ys, step=mask===vertical?1:cols;
                const origin=mask===vertical?n%cols:Math.floor(n/cols);
                for(const delta of [-1,1]) {
                    for(let j=origin+delta;Math.abs(across[j]-across[origin])<8;j+=delta)
                        occupied[n+(j-origin)*step]|=mask;
                }
            }
        }
        paths.set(wire.key,simplify([wire.from,...nodes.map(point),wire.to]));
    }
    return paths;
}

// Crossing humps are part of the SVG path, so the same geometry survives
// PNG conversion, SVG export and monochrome printing.
function drawPath(points,previous) {
    let path='M '+points[0].x+' '+points[0].y;
    const segments=[];
    for(let i=1;i<points.length;i++) {
        const a=points[i-1],b=points[i],flat=a.y===b.y;
        const axis=flat?'x':'y',other=flat?'y':'x';
        const sign=Math.sign(b[axis]-a[axis]), length=distance(a,b);
        const hits=[];
        for(const s of previous) {
            if(s.flat===flat)continue;
            const at=sign*(s.a[axis]-a[axis]);
            if(at>0 && at<length && (a[other]-s.a[other])*(a[other]-s.b[other])<0)hits.push(at);
        }
        hits.sort((u,v)=>u-v);
        for(let j=0;j<hits.length;j++) {
            const at=hits[j],r=Math.min(4,(at-(hits[j-1]??0))/2,((hits[j+1]??length)-at)/2);
            const start=a[axis]+sign*(at-r), sweep=(flat?sign>0:sign<0)?1:0;
            path+=(flat?' H':' V')+start+' a '+r+' '+r+' 0 0 '+sweep+' '+(flat?sign*2*r:0)+' '+(flat?0:sign*2*r);
        }
        path+=(flat?' H':' V')+b[axis];
        segments.push({a,b,flat});
    }
    previous.push(...segments);
    return path;
}

function routeTopology(boxes,wires) {
    if(!wires.length)return new Map();
    let paths=routeOnGrid(boxes,wires,4);
    if(paths.size<wires.length) {
        const retry=routeOnGrid(boxes,wires,Math.max(8,Math.min(24,wires.length+2)));
        if(retry.size>paths.size)paths=retry;
    }
    const previous=[],result=new Map();
    for(const wire of wires) {
        let points=paths.get(wire.key);
        const obstructed=!points;
        // Intersecting hand-placed cards can physically cover a socket. Keep
        // its wire selectable while the user moves a card or restores auto layout.
        if(!points) {
            const a=lead(wire.from),b=lead(wire.to), y=Math.min(a.y,b.y)-pitch;
            points=simplify([wire.from,a,{x:a.x,y},{x:b.x,y},b,wire.to]);
        }
        result.set(wire.key,{points,path:drawPath(points,previous),obstructed});
    }
    return result;
}

function cableNumber(index) { return 'C'+(index+1); }
function cableStrokes(style,selected) {
    const strokes=[{color:'#fbfcfc',width:selected?6.5:5.5}];
    if(style.outline)strokes.push({color:'#69727a',width:selected?4.7:3.6});
    strokes.push({color:style.color,width:selected?3.1:2});
    return strokes;
}
globalThis.QnexCableRouting = {routeTopology,cableNumber,cableStrokes};
})();
