const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./dubai-show-BXJU0yAF.js","./wiring--a36KDX1.js","./model-CEzFYkKT.js","./i18n-BHuosRWK.js"])))=>i.map(i=>d[i]);
import{t as G,n as Pt,b as ti,i as ni}from"./i18n-BHuosRWK.js";import{G as ve,o as ii,N as oi,y as Qe,z as si,M as je,t as Xe,F as ai,J as en,K as ri,r as Nt,Z as bn,x as ze,_ as li,$ as ci,q as bt,b as xt,j as di,l as Ge,h as kt,c as fi,I as hi,s as ui,a0 as pi,a1 as Dt,a2 as Ct,a3 as Re,a4 as mi,e as et,a5 as xn,V as B,a6 as gi,a7 as dt,a8 as vn,a9 as ft,aa as tt,ab as wi,ac as yi,k as bi,U as xi,m as vi,ad as Si,R as jt,ae as Sn,v as kn,u as En,T as ki,f as Ei,B as Mi,C as Mn,S as zi,P as Ai,D as zn,af as Li,H as Pi,W as Di,ag as Ci,ah as Oi,O as Bi}from"./wiring--a36KDX1.js";const Wt=document.querySelector("#editor-panel"),ut=document.querySelector("#open-inspector"),Ii=document.querySelector("#close-inspector"),vt=document.querySelector("#properties-panel"),Ye=document.querySelector("#tab-properties"),Fe=document.querySelector("#tab-wiring"),Ot=document.querySelector("#wiring-controls"),$e=document.querySelector("#wiring-panel"),An=matchMedia("(max-width: 760px)");function nt(t){Wt.hidden=!t,ut.hidden=t,ut.setAttribute("aria-expanded",String(t))}function it(t){Wt.dataset.tab=t?"wiring":"properties",vt.hidden=t,Ye.setAttribute("aria-selected",String(!t)),Fe.setAttribute("aria-selected",String(t)),Ye.tabIndex=t?-1:0,Fe.tabIndex=t?0:-1}function qt(t){t&&$e.hidden&&document.querySelector("#wiring-toggle")?.click(),it(t&&!$e.hidden)}ut.addEventListener("click",()=>{nt(!0),(vt.hidden?Fe:Ye).focus()});Ii.addEventListener("click",()=>{nt(!1),ut.focus()});Ye.addEventListener("click",()=>qt(!1));Fe.addEventListener("click",()=>qt(!0));Wt.querySelector("[role=tablist]").addEventListener("keydown",t=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(t.key)||Fe.hidden)return;t.preventDefault();const e=t.key==="Home"?!1:t.key==="End"||vt.hidden===!1;qt(e),(e?Fe:Ye).focus()});document.addEventListener("sea-wiring-change",()=>{it(!$e.hidden),$e.hidden||nt(!0)});document.addEventListener("sea-item-selected",()=>{(!vt.hidden||$e.hidden)&&it(!1)});function Ln(){Fe.hidden=Ot.hidden,Ot.hidden&&it(!1)}new MutationObserver(Ln).observe(Ot,{attributes:!0,attributeFilter:["hidden"]});it(!1);Ln();const Ti=new URL(location.href).searchParams.get("quality")==="high";nt(!An.matches&&!Ti);An.addEventListener("change",t=>nt(!t.matches));const _i="modulepreload",Ui=function(t,e){return new URL(t,e).href},tn={},Fi=function(e,i,o){let n=Promise.resolve();if(i&&i.length>0){let l=function(f){return Promise.all(f.map(d=>Promise.resolve(d).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const a=document.getElementsByTagName("link"),r=document.querySelector("meta[property=csp-nonce]"),c=r?.nonce||r?.getAttribute("nonce");n=l(i.map(f=>{if(f=Ui(f,o),f in tn)return;tn[f]=!0;const d=f.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(o)for(let v=a.length-1;v>=0;v--){const S=a[v];if(S.href===f&&(!d||S.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${h}`))return;const m=document.createElement("link");if(m.rel=d?"stylesheet":_i,d||(m.as="script"),m.crossOrigin="",m.href=f,c&&m.setAttribute("nonce",c),document.head.appendChild(m),d)return new Promise((v,S)=>{m.addEventListener("load",v),m.addEventListener("error",()=>S(new Error(`Unable to preload CSS for ${f}`)))})}))}function s(a){const r=new Event("vite:preloadError",{cancelable:!0});if(r.payload=a,window.dispatchEvent(r),!r.defaultPrevented)throw a}return n.then(a=>{for(const r of a||[])r.status==="rejected"&&s(r.reason);return e().catch(s)})},Ri={plaster:"#f2eee5",wallBand:"#d3e1de",fascia:"#f5f2ec",plinth:"#4c6062",floor:"#a6a9a7",counter:"#d5dfdb",top:"#b78c65",seat:"#3f797a",lightTop:"#e9e6d8",steel:"#66797b",screen:"#22333b",glass:"#326b85",zone:"#a4c5b4",block:"#9cb4b5",screenAccent:"#67b0c6",network:"#35464c",port:"#a9c6c2",socket:"#f6f4e6"};function Ni(){const t=new ii(1,1,1),e=new oi(.5,.5,1,40),i=new Map;function o(s,a,r,c){i.has(r)||i.set(r,new si({color:Ri[r],roughness:r==="glass"?.36:.84,metalness:r==="steel"?.45:0}));const l=new je(a,i.get(r));return l.name=c,l.castShadow=!0,l.receiveShadow=!0,s.add(l),l}function n(s,a,r,c,l,f,d,h=0,m=0,v=!1){const S=o(s,v?e:t,d,a);return S.scale.set(r,c,l),S.position.set(h,f+c/2,m),S}return{mesh:o,solid:n}}function Pn(t,e){const i=new bn(t.map(([o,n])=>new ze(o,n)));return new li(i,{depth:e,bevelEnabled:!1,steps:1})}const Dn={south:0,east:Math.PI/2,north:Math.PI,west:-Math.PI/2};function ot(t,e){const i=e.width>=e.depth,o=e.facing||(i?"south":"east"),n=o==="north"||o==="south",s=new ve;return s.rotation.y=Dn[o],t.add(s),{local:s,w:n?e.width:e.depth,d:n?e.depth:e.width,h:e.height}}function Cn(t,e){if(t.kind!=="wall"&&t.kind!=="overhead")return null;const{x:i,y:o,width:n,depth:s}=t,a=1e-5;if(n>=s){if(o<=a)return"north";if(o+s>=e.depth-a)return"south"}else{if(i<=a)return"west";if(i+n>=e.width-a)return"east"}return null}function ji(t,e,i){const{width:o,height:n,depth:s}=e,a=e.shape==="ellipse";i(t,"foot",o*.59,n*.045,s*.59,0,"steel",0,0,a),i(t,"pedestal",o*.11,n*.91,s*.11,n*.045,"steel",0,0,a),i(t,"tabletop",o,n*.045,s,n*.955,"lightTop",0,0,a)}function Wi(t,e,i){const{local:o,w:n,h:s,d:a}=ot(t,e),r=s>=.9?s*.72:s*.57;i(o,"base-lateral",n*.81,s*.036,a*.09,0,"steel"),i(o,"base-longitudinal",n*.09,s*.036,a*.81,0,"steel"),i(o,"seat-post",n*.11,r-s*.11,a*.11,s*.036,"steel",0,0,!0),i(o,"seat",n,s*.075,a,r-s*.075,"seat"),i(o,"back-spine",n*.2,(s-r)*.55,a*.1,r,"steel",0,-a*.4),i(o,"backrest",n*.96,(s-r)*.73,a*.14,r+(s-r)*.27,"seat",0,-a*.43)}function qi(t,e,i){const{local:o,w:n,h:s,d:a}=ot(t,e),r=Math.min(n,s)*.037;i.solid(o,"bezel",n,s,a*.94,0,"screen",0,-a*.03),i.solid(o,"display-face",n-2*r,s-2*r,a*.06,r,"glass",0,a*.47);const c=new bn;c.moveTo(-.5,-.31),c.bezierCurveTo(-.12,-.48,.06,.32,.5,.2),c.lineTo(.5,.06),c.bezierCurveTo(.08,.25,-.13,-.49,-.5,-.42),c.closePath();const l=i.mesh(o,new ci(c),"screenAccent","display-graphic");l.scale.set(n-2*r,s-2*r,1),l.position.set(0,s/2,a/2),l.material.polygonOffset=!0,l.material.polygonOffsetFactor=-2,l.material.polygonOffsetUnits=-2,l.castShadow=!1;const f=e.productFamily||e.kind==="equipment"&&e.label?.en;if(f&&typeof document<"u"){const d=document.createElement("canvas");d.width=512,d.height=96;const h=d.getContext("2d");h.fillStyle="#fff",h.font='600 62px "Segoe UI", sans-serif',h.textAlign="center",h.textBaseline="middle",h.fillText(f,256,48,490);const m=new bt(d);m.colorSpace=xt;const v=Math.min(n*.84,s*1.5),S=new je(new Nt(v,v*96/512),new Xe({map:m,transparent:!0,depthWrite:!1,toneMapped:!1}));S.name="screen-model-label",S.position.set(0,s*.63,a/2+.003),o.add(S)}}function Hi(t,e,i){const{width:o,height:n,depth:s}=e;i(t,"toe-kick",o*.9,n*.09,s*.9,0,"plinth"),i(t,"cabinet",o*.98,n*.86,s*.98,n*.09,"counter"),i(t,"worktop",o,n*.05,s,n*.95,"top")}function Gi(t,e,i){const{local:o,w:n,h:s,d:a}=ot(t,e);i(o,"foot",n*.92,s*.06,a*.9,0,"plinth"),i(o,"lectern-body",n*.64,s*.83,a*.63,s*.06,"counter"),i(o,"lectern-top",n,s*.07,a,s*.89,"plinth"),i(o,"console",n*.57,s*.04,a*.56,s*.96,"glass")}function Vi(t,e){const i=globalThis.document?.createElement("canvas"),o=i?.getContext("2d");if(!o)return null;i.width=1536,i.height=Math.max(32,Math.min(1024,Math.round(i.width/e)));const n=i.width*.018,s=i.height/2,[a,...r]=t.split(/\s{3,}/u),c=r.join("   "),l=Math.floor(i.height*.8);o.textBaseline="middle",o.font="600 "+l+'px "Segoe UI", sans-serif';const f=(c?i.width*.69:i.width)-n*2,d=Math.max(1,Math.min(l,Math.floor(l*f/Math.max(1,o.measureText(a).width))));o.font="600 "+d+'px "Segoe UI", sans-serif';const h=a.indexOf("|");if(h>0){const v=a.slice(0,h);o.fillStyle="#a83140",o.fillText(v,n,s),o.fillStyle="#21485d",o.fillText(a.slice(h),n+o.measureText(v).width,s)}else o.fillStyle="#21485d",o.fillText(a,n,s);c&&(o.font="600 "+Math.floor(i.height*.54)+'px "Segoe UI", sans-serif',o.textAlign="right",o.fillStyle="#354751",o.fillText(c,i.width-n,s,i.width*.28));const m=new bt(i);return m.colorSpace=xt,m}function Xi(t,e,i){const{local:o,w:n,h:s,d:a}=ot(t,e);let r=0;if(e.frontProfile){const m=e.frontProfile.map(([v,S])=>[v-n/2,S]);i.mesh(o,Pn(m,a),"fascia","fascia-profile").position.z=-a/2;for(const[,v]of m)v<s&&(r=Math.max(r,v))}else i.solid(o,"fascia-beam",n,s,a,0,"fascia");if(!e.signText)return;const c=Math.min((s-r)*.8,n*.25),l=n*.93,f=Vi(e.signText,l/c),d=new Xe({map:f,transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),h=new je(new Nt(l,c),d);h.visible=!!f,h.name="fascia-sign",h.userData.text=e.signText,h.position.set(0,(s+r)/2,a/2),o.add(h)}function Yi(t,e,i){const{width:o,height:n,depth:s}=e,{solid:a,mesh:r}=i;if(e.id==="cpl50"&&e.kind==="equipment"){const c=globalThis.document?void 0:new Xe({color:"#12383e"}),l=ai(en,c,void 0,{widthMm:o*1e3,heightMm:n*1e3,depthMm:s*1e3},"CPL50");l.position.y=n/2,l.userData.productFamily="CPL50",t.add(l);return}if(e.kind==="equipment"&&e.model==="block"){const c=ot(t,e),l=c.w,f=c.d,d=c.local;switch(e.fixture){case"device":{if(!e.id.startsWith("wp55-")){a(d,"enclosure",l,n,f,0,"network");break}const m=ri(en,{widthMm:l*1e3,heightMm:n*1e3,depthMm:f*1e3});m.position.y=n/2,d.add(m);break}case"hatch":{const m=Math.min(.022,n/6,l/6);for(const v of[-1,1])a(d,"access-frame",m,n,f,0,"steel",v*(l-m)/2);for(const v of[0,n-m])a(d,"access-frame",l-m*2,m,f,v,"steel");break}case"network":case"strip":case"socket":a(d,"enclosure",l,n,f,0,e.fixture==="network"?"network":"socket");const h=e.fixture==="socket"?2:5;for(let m=0;m<h;m++){const v=((m+.5)/h-.5)*l*.9;e.fixture==="strip"?a(d,"receptacle",l*.09,.002,f*.46,n,"network",v):a(d,"port",l*.09,n*.34,.003,n*.3,"port",v,f/2)}break;case"camera":a(d,"mount",l*.86,n*.13,f,0,"steel"),a(d,"camera-head",l*.65,n*.72,f*.65,n*.13,"network",0,f*.15),a(d,"lens",l*.34,n*.4,f*.12,n*.29,"glass",0,f*.44);break;case"laptop":a(d,"computer-base",l,n*.12,f,0,"steel"),a(d,"computer-screen",l,n*.88,f*.07,n*.12,"glass",0,-f*.45);break;default:a(d,"enclosure",l,n,f,0,e.fixture==="speaker"?"counter":"network");break}return}if(e.model==="fascia"&&(e.frontProfile||!e.polygon)){Xi(t,e,i);return}if(e.polygon){const c=e.x+o/2,l=e.y+s/2,f=Pn(e.polygon.map(([h,m])=>[h-c,l-m]),n);f.rotateX(-Math.PI/2);const d={wall:"plaster",fascia:"fascia",zone:"zone"}[e.model]||"block";r(t,f,d,"footprint");return}switch(e.model){case"table":ji(t,e,a);break;case"chair":Wi(t,e,a);break;case"display":qi(t,e,i);break;case"counter":Hi(t,e,a);break;case"podium":Gi(t,e,a);break;case"wall":a(t,"skirting",o,n*.022,s,0,"plinth"),a(t,"panel",o,n*.8,s,n*.022,"plaster"),a(t,"upper-panel",o,n*.178,s,n*.822,"wallBand");break;default:{const c={fascia:"fascia",zone:"zone"}[e.model]||"block";a(t,e.model,o,n,s,0,c,0,0,e.shape==="ellipse")}}}function On(t,e,i,o,n=!1){const s=new ve;s.name=e.id,s.position.set(e.x+e.width/2-i.width/2,e.elevation,e.y+e.depth/2-i.depth/2),s.rotation.y=-Qe.degToRad(e.rotationDeg||0),s.userData={itemId:n?null:e.id,role:e.model,height:e.height,baseHeight:e.elevation,boundarySide:Cn(e,i),inferred:n,engineeringOnly:e.engineeringOnly===!0},s.visible=!s.userData.engineeringOnly,Yi(s,e,o),t.add(s)}function $i(t,e,i,o){const{width:n,depth:s,height:a}=e,r=Math.min(.12,n*.018,s*.018),c=Object.keys(Dn).filter(d=>!e.openSides.includes(d)),l=c.includes("north")?r:0,f=c.includes("south")?r:0;for(const d of c){if(i.has(d))continue;const h=d==="north"||d==="south";On(t,{id:"perimeter-"+d,kind:"wall",model:"wall",x:d==="east"?n-r:0,y:h?d==="south"?s-r:0:l,width:h?n:r,depth:h?r:s-l-f,height:a,elevation:0},e,o,!0)}}function Bn(t){const e=new ve;e.name=t.id||"booth";const{booth:i,items:o}=t,n=Ni(),s=Math.min(.065,i.width/60,i.depth/60);n.solid(e,"floor",i.width,s,i.depth,-s,"floor");const a=new Set;for(const r of o)r.kind==="wall"&&a.add(Cn(r,i)),On(e,r,i,n);return $i(e,i,a,n),e}function Je(t){const e=new Set,i=new Set,o=new Set;t.traverse(n=>{if(n.geometry&&e.add(n.geometry),n.material)for(const s of[].concat(n.material))i.add(s)});for(const n of e)n.dispose();for(const n of i){for(const s of Object.values(n))s?.isTexture&&o.add(s);n.dispose()}for(const n of o)n.dispose()}const pt={version:1,id:"dubai-sea-2026",unit:"m",booth:{width:5,depth:5,openSides:["south"],height:4},items:[{id:"rear-wall",kind:"wall",model:"wall",x:0,y:0,width:5,depth:.2,height:4,elevation:0,label:{zh:"后墙",en:"Rear wall"}},{id:"left-wall",kind:"wall",model:"wall",x:0,y:.2,width:.2,depth:4.8,height:4,elevation:0,label:{zh:"左墙",en:"Left wall"}},{id:"right-wall",kind:"wall",model:"wall",x:4.8,y:.2,width:.2,depth:4.8,height:4,elevation:0,label:{zh:"右墙",en:"Right wall"}},{id:"entry-fascia",kind:"overhead",model:"fascia",x:.2,y:4.9,width:4.6,depth:.1,height:4,elevation:0,facing:"south",signText:"IQ  |  Q-NEX     H3-A42",frontProfile:[[0,3],[3.9,3.45],[4.6,0],[4.6,4],[0,4]],label:{zh:"入口上部门头",en:"Entrance fascia overhead"}},{id:"left-cabinet",kind:"furniture",model:"counter",x:.2,y:1.5,width:.45,depth:2,height:.8,elevation:0,label:{zh:"左侧展柜",en:"Left display counter"},number:1},{id:"right-cabinet",kind:"furniture",model:"counter",x:4.2,y:1.5,width:.6,depth:2,height:.8,elevation:0,label:{zh:"右侧展柜",en:"Right display counter"},number:2},{id:"podium",kind:"furniture",model:"podium",x:2.42,y:1.37,width:.6,depth:.59,height:1.1,elevation:0,label:{zh:"演示讲台",en:"Demo podium"},number:3,estimatedFields:["x","y","width","depth","height"]},{id:"rear-screen-left",kind:"furniture",model:"display",x:1,y:.2,width:1.49,depth:.04,height:.93,elevation:1,facing:"south",label:{zh:"后墙左屏",en:"Rear display, left"},estimatedFields:["x","y","width","depth"]},{id:"rear-screen-right",kind:"furniture",model:"display",x:2.51,y:.2,width:1.49,depth:.04,height:.93,elevation:1,facing:"south",label:{zh:"后墙右屏",en:"Rear display, right"},estimatedFields:["x","y","width","depth"]},{id:"left-display",kind:"furniture",model:"display",x:.2,y:1.76,width:.05,depth:1.5,height:.93,elevation:1,facing:"east",label:{zh:"左墙显示屏",en:"Left wall display"},estimatedFields:["x","y","width","depth"]},{id:"right-display",kind:"furniture",model:"display",x:4.75,y:.78,width:.05,depth:1.5,height:.93,elevation:1,facing:"west",label:{zh:"右墙显示屏",en:"Right wall display"},estimatedFields:["x","y","width","depth"]},{id:"back-table",kind:"furniture",model:"table",x:1.24,y:.96,width:.6,depth:.6,shape:"ellipse",height:1.02,elevation:0,label:{zh:"内侧洽谈桌（四席）",en:"Rear discussion table (4 seats)"},number:4,estimatedFields:["x","y","width","depth","height"]},{id:"front-table",kind:"furniture",model:"table",x:2.52,y:2.95,width:.6,depth:.6,shape:"ellipse",height:1.02,elevation:0,label:{zh:"入口侧洽谈桌（四席）",en:"Front discussion table (4 seats)"},number:5,estimatedFields:["x","y","width","depth","height"]},{id:"back-chair-nw",kind:"furniture",model:"chair",x:.96,y:.68,width:.4,depth:.4,rotationDeg:-45,height:.95,elevation:0,facing:"south",label:{zh:"洽谈椅",en:"Discussion chair"},estimatedFields:["x","y","width","depth","height","rotationDeg"]},{id:"back-chair-ne",kind:"furniture",model:"chair",x:1.72,y:.68,width:.4,depth:.4,rotationDeg:45,height:.95,elevation:0,facing:"south",label:{zh:"洽谈椅",en:"Discussion chair"},estimatedFields:["x","y","width","depth","height","rotationDeg"]},{id:"back-chair-sw",kind:"furniture",model:"chair",x:.96,y:1.44,width:.4,depth:.4,rotationDeg:45,height:.95,elevation:0,facing:"north",label:{zh:"洽谈椅",en:"Discussion chair"},estimatedFields:["x","y","width","depth","height","rotationDeg"]},{id:"back-chair-se",kind:"furniture",model:"chair",x:1.72,y:1.44,width:.4,depth:.4,rotationDeg:-45,height:.95,elevation:0,facing:"north",label:{zh:"洽谈椅",en:"Discussion chair"},estimatedFields:["x","y","width","depth","height","rotationDeg"]},{id:"front-chair-nw",kind:"furniture",model:"chair",x:2.24,y:2.67,width:.4,depth:.4,rotationDeg:-45,height:.95,elevation:0,facing:"south",label:{zh:"洽谈椅",en:"Discussion chair"},estimatedFields:["x","y","width","depth","height","rotationDeg"]},{id:"front-chair-ne",kind:"furniture",model:"chair",x:3,y:2.67,width:.4,depth:.4,rotationDeg:45,height:.95,elevation:0,facing:"south",label:{zh:"洽谈椅",en:"Discussion chair"},estimatedFields:["x","y","width","depth","height","rotationDeg"]},{id:"front-chair-sw",kind:"furniture",model:"chair",x:2.24,y:3.43,width:.4,depth:.4,rotationDeg:45,height:.95,elevation:0,facing:"north",label:{zh:"洽谈椅",en:"Discussion chair"},estimatedFields:["x","y","width","depth","height","rotationDeg"]},{id:"front-chair-se",kind:"furniture",model:"chair",x:3,y:3.43,width:.4,depth:.4,rotationDeg:-45,height:.95,elevation:0,facing:"north",label:{zh:"洽谈椅",en:"Discussion chair"},estimatedFields:["x","y","width","depth","height","rotationDeg"]}],title:{zh:"迪拜海运展",en:"Dubai sea freight booth"}},Bt=[["back-a","rear-screen-left","display"],["back-b","rear-screen-right","display"],["left-ifp","left-display","display"],["right-ifp","right-display","display"],["left-cabinet","left-cabinet","counter"],["right-cabinet","right-cabinet","counter"],["podium","podium","podium"]],In=[["cpl50","CPL50","display"],["left-small-a","PD150 A","display"],["left-small-b","PD150 B","display"],["wp55-a","WP55 A","block"],["wp55-b","WP55 B","block"],["socket-a","Socket A","block"],["socket-b","Socket B","block"],["left-strip","Power L","block"],["right-strip","Power R","block"],["back-strip","Power B","block"],["podium-strip","SL100 Power","block"],["poe-node","PoE switch","block"],["router","Router","block"],["server","Server","block"],["left-laptop","NDP600","block"],["left-hatch","Access L","block"],["right-hatch","Access R","block"],["back-hatch","Access B","block"]],It={"rear-screen-left":"QA1400 Pro","rear-screen-right":"QA1400 Ultra","left-display":"TB1400D Pro","right-display":"HN1000 Pro"},Ji=new Set(["strip","network","hatch","socket"]);function nn(t,e,i,o,n,s){const a=t.wall==="left"||t.wall==="right"||t.kind==="cabinet";Object.assign(t,{x:(e.x+e.width/2-i.width/2)*o,z:(e.y+e.depth/2-i.depth/2)*s,bottom:e.elevation*n,height:e.height*n,width:a?e.depth*s:e.width*o,depth:a?e.width*o:e.depth*s})}function Ht(t){if(t?.id!=="dubai-sea-2026"||t.unit!=="m")return null;const{booth:e}=t;if(!Array.isArray(t.items)||!Array.isArray(e?.openSides)||e.openSides.length!==1||e.openSides[0]!=="south")return null;const i=new Map(t.items.map(d=>[d.id,d])),o=i.get("entry-fascia");if(o?.model!=="fascia"||Bt.some(([,d,h])=>i.get(d)?.model!==h))return null;const n=kt.width/e.width,s=kt.height/e.height,a=kt.depth/e.depth,r=fi(hi),c=new Map(r.map(d=>[d.id,d]));for(const[d,h]of Bt)nn(c.get(d),i.get(h),e,n,s,a);for(const d of["left","right"])c.get(`${d}-hatch`).z=c.get(`${d}-cabinet`).z;const l=c.get("cpl50");l.x=(o.x+o.width-e.width/2)*n-l.width/2,l.z=(o.y+o.depth-e.depth/2)*a,ui(r);for(const[d]of In)i.has(d)&&nn(c.get(d),i.get(d),e,n,s,a);const f=c.get("hole-cpl50");return Object.assign(f,{x:l.x,z:l.z,bottom:l.bottom+(l.height-f.height)/2}),{reference:r,byId:c,plan:i,sx:n,sy:s,sz:a}}function Zi(t){const e=Ht(t);if(!e)return t;const{booth:i}=t,{byId:o,plan:n,sx:s,sy:a,sz:r}=e;if(!["left-wall","right-wall","rear-wall"].every(x=>n.get(x)?.model==="wall"))return t;for(const[x,k]of Object.entries(It))n.get(x).productFamily=k;n.get("podium").productFamily="SL100";function c(x,k,p,E,C,M,X,R={}){if(n.has(x))return;const[g,A,O]=X,I={id:x,kind:"equipment",model:E,mount:C,width:g,height:A,depth:O,x:M[0]+i.width/2-g/2,y:M[2]+i.depth/2-O/2,elevation:M[1],facing:{left:"east",right:"west",back:"south",front:"south",floor:"south"}[C],label:{en:k,zh:p},estimatedFields:["x","y","elevation"],...R};t.items.push(I),n.set(x,I)}for(const[x,k,p]of In){const E=o.get(x),C=E.wall==="left"||E.wall==="right",M=[E.x/s,E.bottom/a,E.z/r];x==="cpl50"&&(M[2]+=.024+E.depth/r/2),x==="left-laptop"&&(M[2]+=n.get("left-cabinet").depth*.2);const X=[(C?E.depth:E.width)/s,E.height/a,(C?E.width:E.depth)/r],R={fixture:E.kind,engineeringOnly:Ji.has(E.kind)};E.parentId&&(R.parentId=E.parentId),E.kind==="hatch"&&x!=="back-hatch"&&(R.parentId=x.replace("-hatch","-cabinet")),c(x,k,x==="left-laptop"?"左柜台面 · NDP600":E.name,p,E.wall,M,X,R)}const l=(x,k=.5)=>n.get(x).x+k*n.get(x).width-i.width/2,f=(x,k=.5)=>n.get(x).y+k*n.get(x).depth-i.depth/2,d=n.get("rear-screen-left"),h=d.elevation+d.height,m=f("rear-wall",1),v=l("right-wall",0),S=f("right-display",1);for(const[x,k]of[[-1,"rear-screen-left"],[1,"rear-screen-right"]]){const p=l(k,x<0?0:1)+x*.2;c("ps610-"+(x<0?"left":"right"),"PS610 "+(x<0?"L":"R"),"PS610 "+(x<0?"左":"右"),"block","back",[p,h+.27,m+.1],[.22,.36,.2],{fixture:"speaker"})}for(const[x,k,p]of[["ptz","PTZ",.37],["cv210","CV210",.87]])c(x,k,k,"block","right",[v-.105,h-.28,S+p],[.21,.24,.24],{fixture:"camera"});c("lcs810","LCS810","LCS810","display","right",[v-.026,1.16,S+.52],[.052,.18,.29]),c("s210","S210","S210","block","right",[v-.115,2.37,S+.59],[.23,.08,.22],{fixture:"mic"});const W=n.get("right-cabinet");c("s350","S350","S350","block","floor",[l("right-cabinet"),W.elevation+W.height,f("right-cabinet")],[.18,.044,.13],{fixture:"mic",parentId:"right-cabinet"});const q=globalThis.DisplayAssets.models.le18f80;return c("le18f80","LE18F80","LE18F80","display","back",[(l("rear-screen-right",1)+v)/2,0,m+.08],[q.widthMm/1e3,q.heightMm/1e3,q.depthMm/1e3]),t}function vo(t){const e=Ht(t);if(!e)return[];const{byId:i,sx:o,sy:n,sz:s}=e;return["left-small-a","left-small-b","wp55-a","wp55-b","cpl50"].map(a=>{const r=i.get(a);return{id:a,assetId:r.assetId,name:r.name,wall:r.wall,position:[r.x/o,(r.bottom+r.height/2)/n,r.z/s],widthMm:r.width,heightMm:r.height,depthMm:r.depth}})}function Tn(t){const e=Ht(t);if(!e)return null;const{reference:i,byId:o,plan:n,sx:s,sy:a,sz:r}=e;return{routes:di(i).map(l=>{const f=o.get(l.source),d=o.get(l.target),h=Bt.find(([x,,k])=>x===f.id&&k==="display"),m={lan:"LAN / PoE",power:"电源"}[l.type]||Ge[l.type].label,v=l.segments.map((x,k)=>{const p=x.points.map(([C,M,X])=>[C/s,M/a,X/r]);if(h&&k===0){const C=o.get(`hole-${f.id}`),M=x.points[0][0]-C.x,X=f.wall==="back",R=X?(C.x-f.x+M)/s:0,g=X?0:(C.z-f.z+M)/r,A=(n.get(h[1]).rotationDeg||0)*Math.PI/180;p[0]=[f.x/s+R*Math.cos(A)-g*Math.sin(A),p[0][1],f.z/r+R*Math.sin(A)+g*Math.cos(A)]}const E=t.wiringEdits?.[l.id];p.length===2&&p.splice(1,0,p[0].map((C,M)=>(C+p[1][M])/2));for(let C=1;C<p.length-1;C++){const M=E?.[k+":"+C];_n(M,t.booth)&&(p[C]=[...M])}return{...x,points:p}}),S=x=>x.kind==="ldp"?x.name+" · 历史预留":x.id==="left-laptop"?"NDP600":x.name,W=h?.[1],q=W?Object.fromEntries(Object.entries(n.get(W).label||{}).map(([x,k])=>[x,k+" · "+It[W]])):void 0;return{...l,historicalReserve:f.kind==="ldp"||d.kind==="ldp",sourceLabel:q?.zh||W&&It[W]||S(f),sourceNames:q,sourcePort:m,targetLabel:S(d),targetPort:m,segments:v}})}}function _n(t,e){return Array.isArray(t)&&t.length===3&&t.every(Number.isFinite)&&Math.abs(t[0])<=e.width/2&&t[1]>=-.08&&t[1]<=e.height&&Math.abs(t[2])<=e.depth/2}const on=new et,at=new B;class Un extends pi{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],i=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],o=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(o),this.setAttribute("position",new Dt(e,3)),this.setAttribute("uv",new Dt(i,2))}applyMatrix4(e){const i=this.attributes.instanceStart,o=this.attributes.instanceEnd;return i!==void 0&&(i.applyMatrix4(e),o.applyMatrix4(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let i;e instanceof Float32Array?i=e:Array.isArray(e)&&(i=new Float32Array(e));const o=new Ct(i,6,1);return this.setAttribute("instanceStart",new Re(o,3,0)),this.setAttribute("instanceEnd",new Re(o,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let i;e instanceof Float32Array?i=e:Array.isArray(e)&&(i=new Float32Array(e));const o=new Ct(i,6,1);return this.setAttribute("instanceColorStart",new Re(o,3,0)),this.setAttribute("instanceColorEnd",new Re(o,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new mi(e.geometry)),this}fromLineSegments(e){const i=e.geometry;return this.setPositions(i.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new et);const e=this.attributes.instanceStart,i=this.attributes.instanceEnd;e!==void 0&&i!==void 0&&(this.boundingBox.setFromBufferAttribute(e),on.setFromBufferAttribute(i),this.boundingBox.union(on))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xn),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,i=this.attributes.instanceEnd;if(e!==void 0&&i!==void 0){const o=this.boundingSphere.center;this.boundingBox.getCenter(o);let n=0;for(let s=0,a=e.count;s<a;s++)at.fromBufferAttribute(e,s),n=Math.max(n,o.distanceToSquared(at)),at.fromBufferAttribute(i,s),n=Math.max(n,o.distanceToSquared(at));this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}ft.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ze(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};dt.line={uniforms:vn.merge([ft.common,ft.fog,ft.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};class mt extends gi{constructor(e){super({type:"LineMaterial",uniforms:vn.clone(dt.line.uniforms),vertexShader:dt.line.vertexShader,fragmentShader:dt.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const Et=new tt,sn=new B,an=new B,ne=new tt,ie=new tt,we=new tt,Mt=new B,zt=new yi,oe=new wi,rn=new B,rt=new et,lt=new xn,ye=new tt;let xe,_e;function ln(t,e,i){return ye.set(0,0,-e,1).applyMatrix4(t.projectionMatrix),ye.multiplyScalar(1/ye.w),ye.x=_e/i.width,ye.y=_e/i.height,ye.applyMatrix4(t.projectionMatrixInverse),ye.multiplyScalar(1/ye.w),Math.abs(Math.max(ye.x,ye.y))}function Ki(t,e){const i=t.matrixWorld,o=t.geometry,n=o.attributes.instanceStart,s=o.attributes.instanceEnd,a=Math.min(o.instanceCount,n.count);for(let r=0,c=a;r<c;r++){oe.start.fromBufferAttribute(n,r),oe.end.fromBufferAttribute(s,r),oe.applyMatrix4(i);const l=new B,f=new B;xe.distanceSqToSegment(oe.start,oe.end,f,l),f.distanceTo(l)<_e*.5&&e.push({point:f,pointOnLine:l,distance:xe.origin.distanceTo(f),object:t,face:null,faceIndex:r,uv:null,uv1:null})}}function Qi(t,e,i){const o=e.projectionMatrix,s=t.material.resolution,a=t.matrixWorld,r=t.geometry,c=r.attributes.instanceStart,l=r.attributes.instanceEnd,f=Math.min(r.instanceCount,c.count),d=-e.near;xe.at(1,we),we.w=1,we.applyMatrix4(e.matrixWorldInverse),we.applyMatrix4(o),we.multiplyScalar(1/we.w),we.x*=s.x/2,we.y*=s.y/2,we.z=0,Mt.copy(we),zt.multiplyMatrices(e.matrixWorldInverse,a);for(let h=0,m=f;h<m;h++){if(ne.fromBufferAttribute(c,h),ie.fromBufferAttribute(l,h),ne.w=1,ie.w=1,ne.applyMatrix4(zt),ie.applyMatrix4(zt),ne.z>d&&ie.z>d)continue;if(ne.z>d){const k=ne.z-ie.z,p=(ne.z-d)/k;ne.lerp(ie,p)}else if(ie.z>d){const k=ie.z-ne.z,p=(ie.z-d)/k;ie.lerp(ne,p)}ne.applyMatrix4(o),ie.applyMatrix4(o),ne.multiplyScalar(1/ne.w),ie.multiplyScalar(1/ie.w),ne.x*=s.x/2,ne.y*=s.y/2,ie.x*=s.x/2,ie.y*=s.y/2,oe.start.copy(ne),oe.start.z=0,oe.end.copy(ie),oe.end.z=0;const S=oe.closestPointToPointParameter(Mt,!0);oe.at(S,rn);const W=Qe.lerp(ne.z,ie.z,S),q=W>=-1&&W<=1,x=Mt.distanceTo(rn)<_e*.5;if(q&&x){oe.start.fromBufferAttribute(c,h),oe.end.fromBufferAttribute(l,h),oe.start.applyMatrix4(a),oe.end.applyMatrix4(a);const k=new B,p=new B;xe.distanceSqToSegment(oe.start,oe.end,p,k),i.push({point:p,pointOnLine:k,distance:xe.origin.distanceTo(p),object:t,face:null,faceIndex:h,uv:null,uv1:null})}}}class eo extends je{constructor(e=new Un,i=new mt({color:Math.random()*16777215})){super(e,i),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,i=e.attributes.instanceStart,o=e.attributes.instanceEnd,n=new Float32Array(2*i.count);for(let a=0,r=0,c=i.count;a<c;a++,r+=2)sn.fromBufferAttribute(i,a),an.fromBufferAttribute(o,a),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+sn.distanceTo(an);const s=new Ct(n,2,1);return e.setAttribute("instanceDistanceStart",new Re(s,1,0)),e.setAttribute("instanceDistanceEnd",new Re(s,1,1)),this}raycast(e,i){const o=this.material.worldUnits,n=e.camera;n===null&&!o&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const s=e.params.Line2!==void 0&&e.params.Line2.threshold||0;xe=e.ray;const a=this.matrixWorld,r=this.geometry,c=this.material;_e=c.linewidth+s,r.boundingSphere===null&&r.computeBoundingSphere(),lt.copy(r.boundingSphere).applyMatrix4(a);let l;if(o)l=_e*.5;else{const d=Math.max(n.near,lt.distanceToPoint(xe.origin));l=ln(n,d,c.resolution)}if(lt.radius+=l,xe.intersectsSphere(lt)===!1)return;r.boundingBox===null&&r.computeBoundingBox(),rt.copy(r.boundingBox).applyMatrix4(a);let f;if(o)f=_e*.5;else{const d=Math.max(n.near,rt.distanceToPoint(xe.origin));f=ln(n,d,c.resolution)}rt.expandByScalar(f),xe.intersectsBox(rt)!==!1&&(o?Ki(this,i):Qi(this,n,i))}onBeforeRender(e){const i=this.material.uniforms;i&&i.resolution&&(e.getViewport(Et),this.material.uniforms.resolution.value.set(Et.z,Et.w))}}class Fn extends Un{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(e){const i=e.length-3,o=new Float32Array(2*i);for(let n=0;n<i;n+=3)o[2*n]=e[n],o[2*n+1]=e[n+1],o[2*n+2]=e[n+2],o[2*n+3]=e[n+3],o[2*n+4]=e[n+4],o[2*n+5]=e[n+5];return super.setPositions(o),this}setColors(e){const i=e.length-3,o=new Float32Array(2*i);for(let n=0;n<i;n+=3)o[2*n]=e[n],o[2*n+1]=e[n+1],o[2*n+2]=e[n+2],o[2*n+3]=e[n+3],o[2*n+4]=e[n+4],o[2*n+5]=e[n+5];return super.setColors(o),this}setFromPoints(e){const i=e.length-1,o=new Float32Array(6*i);for(let n=0;n<i;n++)o[6*n]=e[n].x,o[6*n+1]=e[n].y,o[6*n+2]=e[n].z||0,o[6*n+3]=e[n+1].x,o[6*n+4]=e[n+1].y,o[6*n+5]=e[n+1].z||0;return super.setPositions(o),this}fromLine(e){const i=e.geometry;return this.setPositions(i.attributes.position.array),this}}class cn extends eo{constructor(e=new Fn,i=new mt({color:Math.random()*16777215})){super(e,i),this.isLine2=!0,this.type="Line2"}}function to(t){const e=new ve,i=[],o=[];e.name="wiring-floor-grid";const n=t.scale.x,s=t.scale.z,a=.5*Math.max(1,Math.ceil(Math.max(n,s)/200));for(let r=0;r*a<=n;r++){const c=r*a-n/2;(r%2?o:i).push(c,0,-s/2,c,0,s/2)}for(let r=0;r*a<=s;r++){const c=r*a-s/2;(r%2?o:i).push(-n/2,0,c,n/2,0,c)}for(const[r,c]of[[i,.64],[o,.34]]){const l=new bi;l.setAttribute("position",new Dt(r,3)),e.add(new xi(l,new vi({color:5534076,transparent:!0,opacity:c,depthWrite:!1,toneMapped:!1})))}return e.position.set(t.position.x,t.position.y+t.scale.y/2+.002,t.position.z),e}function no(){let t,e;const i=new Map,o=new Map;function n(){if(e){e.removeFromParent();for(const a of e.children)a.geometry.dispose(),a.material.dispose();e=null}if(t)for(const a of t.children)a.userData.engineeringOnly&&(a.visible=!1);for(const[a,r]of i)a.material=r.material,a.castShadow=r.castShadow,delete a.userData.wiringShell;for(const a of o.values())a.dispose();i.clear(),o.clear(),t=null}function s(a,r){const c=a.uuid+":"+r;if(!o.has(c)){const l=a.clone();l.transparent=!0,l.opacity=r,l.depthWrite=!1,o.set(c,l)}return o.get(c)}return{apply(a,r){if(r&&a===t||(n(),!r||!a))return;t=a;const c=t.getObjectByName("floor");c&&(e=to(c),t.add(e));for(const l of t.children){l.userData.engineeringOnly&&(l.visible=!0);const f={wall:.09,fascia:.075,counter:.15,podium:.19}[l.userData.role];f&&l.traverse(d=>{d.isMesh&&(i.set(d,{material:d.material,castShadow:d.castShadow}),d.material=Array.isArray(d.material)?d.material.map(h=>s(h,f)):s(d.material,f),d.castShadow=!1,d.userData.wiringShell=!0)})}},restore:n}}function io({canvas:t,camera:e,controls:i,panel:o,editable:n,active:s,routes:a,select:r,layout:c,preview:l,refresh:f,requestPaint:d,onBeforeEdit:h,onEdit:m,overTransform:v}){const S=new Si(.044,12,8),W=new Xe({color:34683,depthTest:!1,depthWrite:!1,toneMapped:!1}),q=new Xe({color:14965265,depthTest:!1,depthWrite:!1,toneMapped:!1}),x=document.createElement("div");x.className="wiring-bends",x.hidden=!0;const k=document.createElement("p"),p=document.createElement("div");p.className="wiring-fields";const E=document.createElement("select");E.id="wiring-bend";const C=["x","y","z"].map(b=>{const w=document.createElement("input");return w.type="number",w.step="1",w.id="bend-"+b,w}),M=["折点","左右 X","高度 Y","前后 Z"],X=[E,...C].map(b=>{const w=document.createElement("label"),P=document.createElement("span");return w.append(P,b),p.append(w),P}),R=document.createElement("button");R.type="button",R.id="wiring-reset",p.append(R),x.append(k,p),o.append(x);const g=new jt,A=new Sn,O=new B,I=new B,z=new B,H=new ze;let Y,N,$,ce=[],te;function u(b,w){if(te=b,!b.children.length)for(const[P,U]of w.entries())for(let T=1;T<U.points.length-1;T++){const J=new je(S,W);J.userData={segmentIndex:P,waypointIndex:T,key:P+":"+T},J.position.fromArray(U.points[T]),J.renderOrder=38,b.add(J)}}function y(b){$=b,E.value=b;const w=s(),P=ce.find(T=>T.key===b);if(!w||!P)return;const U=w.segments[P.s].points[P.i];C.forEach((T,J)=>{T.value=Math.round(U[J]*1e3)});for(const T of te?.children||[])T.material=T.userData.key===b?q:W;d()}function L(){const b=s();if(x.hidden=!n()||!b,x.hidden)return;ce=b.segments.flatMap((P,U)=>P.points.slice(1,-1).map((T,J)=>({s:U,i:J+1,key:U+":"+(J+1)}))),k.textContent=G("拖动线路上的圆点可调整走向。"),X.forEach((P,U)=>{P.textContent=G(M[U])+(U?" (mm)":"")}),R.textContent=G("恢复自动走线"),R.disabled=!Object.keys(c().wiringEdits?.[b.id]||{}).length,E.replaceChildren(...ce.map((P,U)=>new Option(String(U+1),P.key)));const w=N===b.id&&ce.some(P=>P.key===$)?$:ce[0]?.key;N=b.id,y(w)}function F(b,w,P){const U=c(),T={...U.wiringEdits};P?T[b]={...T[b],[w]:P}:delete T[b],h?.(),Object.keys(T).length?U.wiringEdits=T:delete U.wiringEdits,f(),m?.()}E.onchange=()=>y(E.value);for(const b of C)b.onchange=()=>{const w=s(),P=C.map(U=>U.value===""?NaN:U.valueAsNumber/1e3);n()&&w&&_n(P,c().booth)?F(w.id,$,P):L()};R.onclick=()=>{n()&&s()&&F(s().id,null,null)};function V(b,w){const P=new ze(b.clientX-w.left,b.clientY-w.top),U=De=>(z.fromArray(De).project(e),z.z>=-1&&z.z<=1?new ze((z.x+1)*w.width/2,(1-z.y)*w.height/2):null),T=b.pointerType==="touch"?16:9;let J=null;for(const De of s()?[s()]:a())De.segments.forEach(({points:Ee},ei)=>{const qe=Ee.map(U);if([qe[0],qe.at(-1)].some(Z=>Z&&Z.distanceTo(P)<T))return;const Zt=(Z,me)=>{Z>0&&Z<Ee.length-1&&me<T&&(!J||me<J.distance)&&(J={route:De,s:ei,i:Z,distance:me})};for(let Z=1;Z<Ee.length-1;Z++){const me=qe[Z]?.distanceTo(P)??1/0;me<T&&Zt(Z,me-T)}for(let Z=1;Z<Ee.length;Z++){const me=qe[Z-1],Kt=qe[Z];if(!me||!Kt)continue;const St=Kt.clone().sub(me),Qt=Qe.clamp(P.clone().sub(me).dot(St)/(St.lengthSq()||1),0,1);Zt(Math.max(1,Math.min(Ee.length-2,Qt<.5?Z-1:Z)),me.clone().addScaledVector(St,Qt).distanceTo(P))}});return J}function j(b,w){return H.set(2*(b.clientX-w.left)/w.width-1,1-2*(b.clientY-w.top)/w.height),g.setFromCamera(H,e),g.ray.intersectPlane(A,I)}function pe(b){b.preventDefault(),b.stopImmediatePropagation()}function Pe(b){if(!n()||!b.isPrimary||b.button!==0||Y)return;const w=t.getBoundingClientRect();if(!w.width||!w.height)return;const P=V(b,w);if(!P||P.distance>=0&&v?.(b))return;const{route:U,s:T,i:J}=P,De=T+":"+J,Ee=new B(...U.segments[T].points[J]);e.getWorldDirection(O),A.setFromNormalAndCoplanarPoint(O,Ee),j(b,w)&&(r(U.id),y(De),pe(b),Y={route:U,s:T,i:J,key:De,id:b.pointerId,x:b.clientX,y:b.clientY,origin:Ee,first:I.clone(),controlsEnabled:i.enabled},i.enabled=!1,t.setPointerCapture(b.pointerId))}function We(b){const w=Y;if(!w||b.pointerId!==w.id||(pe(b),!w.point&&Math.hypot(b.clientX-w.x,b.clientY-w.y)<3)||!j(b,t.getBoundingClientRect()))return;const P=c().booth;I.sub(w.first).add(w.origin),I.clamp(new B(-P.width/2,-.08,-P.depth/2),new B(P.width/2,P.height,P.depth/2)),w.point=I.toArray().map(U=>Math.round(U*1e3)/1e3),l(w.route,w.s,w.i,w.point),C.forEach((U,T)=>{U.value=Math.round(w.point[T]*1e3)})}function st(b){const w=Y;w&&(Y=null,i.enabled=w.controlsEnabled,t.hasPointerCapture(w.id)&&t.releasePointerCapture(w.id),b&&w.point?F(w.route.id,w.key,w.point):w.point&&(l(w.route,w.s,w.i,w.origin.toArray()),L()))}function Kn(b){Y?.id===b.pointerId&&(We(b),pe(b),st(!0))}function $t(b){(!b||Y?.id===b.pointerId)&&st(!1)}const Jt={pointerdown:Pe,pointermove:We,pointerup:Kn,pointercancel:$t,lostpointercapture:$t};if(t&&i&&e)for(const[b,w]of Object.entries(Jt))t.addEventListener(b,w,!0);function Qn(){x.hidden||!s()||(R.disabled=!Object.keys(c().wiringEdits?.[s().id]||{}).length,y($))}return{update:L,updatePosition:Qn,addHandles:u,cancel:()=>st(!1),dispose(){st(!1);for(const[b,w]of Object.entries(Jt))t?.removeEventListener(b,w,!0);S.dispose(),W.dispose(),q.dispose(),x.remove()}}}function dn(t){const e=document.documentElement.lang.split("-")[0];return t.sourceNames?.[e]||t.sourceNames?.en||Pt(t.sourceLabel)}function oo(t){const e=document.createElement("canvas");e.width=e.height=80;const i=e.getContext("2d"),o=t==="A"?70:10;i.fillStyle="#18373a",i.strokeStyle="white",i.lineWidth=5,i.lineJoin="round",i.beginPath(),i.moveTo(30,48),i.lineTo(o,73),i.lineTo(50,48),i.stroke(),i.fill(),i.beginPath(),i.arc(40,32,25,0,Math.PI*2),i.fill(),i.stroke(),i.fillStyle="white",i.font="bold 34px system-ui, sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(t,40,32);const n=new bt(e);return n.colorSpace=xt,new kn({map:n,sizeAttenuation:!1,depthTest:!1,depthWrite:!1,toneMapped:!1})}function so(t,e){const i=new ve;i.name=t.id,i.userData={routeId:t.id,type:t.type};const o=Ge[t.type];for(const[r,c]of t.segments.entries()){const l=new Fn().setPositions(c.points.flat()),f={dashed:c.hidden,dashSize:.065,gapSize:.035,depthTest:!1,depthWrite:!1,transparent:!0,toneMapped:!1};if(o.outline){const h=new cn(l,new mt({...f,color:"#514b26",linewidth:4.4}));h.userData.segmentIndex=r,h.computeLineDistances(),h.renderOrder=30,i.add(h)}const d=new cn(l,new mt({...f,color:o.color,linewidth:2.6}));d.userData.segmentIndex=r,d.computeLineDistances(),d.renderOrder=31,i.add(d)}const n=new ve;n.name="endpoints";const s=[t.segments[0].points[0],t.segments.at(-1).points.at(-1)];["A","B"].forEach((r,c)=>{const l=new En(e[c]);l.name=r,l.position.fromArray(s[c]),l.center.set((c?10:70)/80,7/80),l.scale.set(.04,.04,1),l.renderOrder=40,n.add(l)}),n.visible=!1,i.add(n);const a=new ve;return a.name="waypoints",a.visible=!1,i.add(a),i}function fn(t,e,i){const o=t.children.find(a=>a.isLine2&&a.userData.segmentIndex===e),n=o.geometry.attributes;let s=0;for(let a=1;a<i.length;a++){const r=i[a-1],c=i[a];n.instanceStart.setXYZ(a-1,...r),n.instanceEnd.setXYZ(a-1,...c),n.instanceDistanceStart.setX(a-1,s),s+=Math.hypot(c[0]-r[0],c[1]-r[1],c[2]-r[2]),n.instanceDistanceEnd.setX(a-1,s)}n.instanceStart.needsUpdate=!0,n.instanceDistanceStart.needsUpdate=!0,o.geometry.computeBoundingBox(),o.geometry.computeBoundingSphere()}function ao(t,e,i={}){const o=g=>document.querySelector(g),n=o("#wiring-controls"),s=o("#wiring-panel"),a=o("#wiring-type"),r=o("#wiring-route"),c=document.createElement("button");c.type="button",c.id="wiring-toggle",c.className="wiring-toggle",c.setAttribute("aria-controls",s.id),c.setAttribute("aria-pressed","false"),n.append(c);const l=new ve;l.name="sea-freight-wiring",l.visible=!1,t.add(l);const f=["A","B"].map(oo);let d=[],h=[],m,v,S=!1,W=!1,q=!1;const x=no(),p=io({...i,panel:s,requestPaint:e,active:()=>d.find(g=>g.id===r.value),routes:()=>h,layout:()=>m,editable:()=>l.visible&&!S,select(g){r.value!==g&&(r.value=g,E())},preview(g,A,O,I){const z=l.getObjectByName(g.id),H=g.segments[A].points.map((N,$)=>$===O?I:N);fn(z,A,H);const Y=z.getObjectByName("waypoints").children.find(N=>N.userData.segmentIndex===A&&N.userData.waypointIndex===O);Y&&Y.position.fromArray(I),e()},refresh:()=>X(m)});function E(){p.cancel();const g=d.find(z=>z.id===r.value);x.apply(v,l.visible&&!S),s.hidden=!l.visible,c.setAttribute("aria-pressed",String(l.visible)),c.setAttribute("aria-expanded",String(l.visible)),o("#wiring-endpoints").hidden=!g,g&&(o("#wiring-source").textContent=dn(g)+" · "+G(g.sourcePort),o("#wiring-target").textContent=Pt(g.targetLabel)+" · "+G(g.targetPort));const A=g?[g]:h,O=new Set(A.map(z=>z.id));for(const z of l.children){z.visible=O.has(z.name),z.getObjectByName("endpoints").visible=z.name===g?.id;const H=z.getObjectByName("waypoints");H.visible=l.visible&&z.name===g?.id&&!S,H.visible&&p.addHandles(H,g.segments)}const I=A.flatMap(z=>z.segments);s.querySelector(".wiring-solid").hidden=!I.some(z=>!z.hidden),s.querySelector(".wiring-dashed").hidden=!I.some(z=>z.hidden),p.update(),W!==l.visible&&(W=l.visible,document.dispatchEvent(new Event("sea-wiring-change"))),e()}function C(){const g=r.value;h=d.filter(O=>!a.value||O.type===a.value);const A=h.map(O=>new Option(dn(O)+" → "+Pt(O.targetLabel)+" · "+G(Ge[O.type].name),O.id));r.replaceChildren(new Option(G("全部线路")+" ("+h.length+")",""),...A),h.some(O=>O.id===g)&&(r.value=g),E()}function M(){c.textContent=G("走线");const g=a.value,A=[...new Set(d.map(O=>O.type))].map(O=>new Option(G(Ge[O].name),O));a.replaceChildren(new Option(G("全部"),""),...A),a.value=g,C()}function X(g,A=!1){if(!A&&m===g&&!l.visible){q=!0;return}p.cancel(),q=!1;const O=Tn(g)?.routes||[];if(!A&&m===g&&O.length===d.length){O.forEach((I,z)=>{const H=l.children[z],Y=d[z];I.segments.forEach(({points:N},$)=>{const ce=Y.segments[$].points;if(!N.some((u,y)=>u.some((L,F)=>L!==ce[y][F])))return;fn(H,$,N);for(const u of H.getObjectByName("waypoints").children)u.userData.segmentIndex===$&&u.position.fromArray(N[u.userData.waypointIndex]);const te=H.getObjectByName("endpoints");$===0&&te.children[0].position.fromArray(N[0]),$===I.segments.length-1&&te.children[1].position.fromArray(N.at(-1))})}),d=O,h=d.filter(I=>!a.value||I.type===a.value),p.updatePosition(),e();return}m=g,R(),d=O,n.hidden=!d.length,d.length||(l.visible=!1);for(const I of d)l.add(so(I,f));M()}function R(){const g=new Set;l.traverse(A=>{A.isLine2&&(g.add(A.geometry),A.material.dispose())});for(const A of g)A.dispose();l.clear()}return c.addEventListener("click",()=>{l.visible=!l.visible&&d.length>0,l.visible&&q&&X(m),E()}),a.addEventListener("change",C),r.addEventListener("change",E),{setScene(g){p.cancel(),l.visible=!1,a.value=r.value="",X(g,!0)},refresh:X,setPresentation(g,A){p.cancel(),v=g,S=A,E()},localize:M,exportCanvas(g){if(!l.visible)return g;const A=h.find(ce=>ce.id===r.value),O=A?G(Ge[A.type].name):a.selectedOptions[0].text+" ("+h.length+")",I=[G("走线")+" · "+O];A&&I.push("A   "+o("#wiring-source").textContent,"B   "+o("#wiring-target").textContent),I.push(o("#wiring-reference").textContent);const z=document.createElement("canvas"),H=Math.max(14,Math.round(g.width/78)),Y=Math.ceil(H*1.5);z.width=g.width,z.height=g.height+I.length*Y+H;const N=z.getContext("2d");N.fillStyle="white",N.fillRect(0,g.height,z.width,z.height-g.height),N.drawImage(g,0,0);const $=document.documentElement.dir==="rtl";return N.direction=$?"rtl":"ltr",N.textAlign="start",N.textBaseline="middle",N.fillStyle="#18373a",I.forEach((ce,te)=>{N.font=(te===0?"600 ":"")+H+"px system-ui, sans-serif",N.fillText(ce,$?z.width-H:H,g.height+H/2+(te+.5)*Y,z.width-2*H)}),z},dispose(){p.dispose(),x.restore(),R();for(const g of f)g.map.dispose(),g.dispose();l.removeFromParent()}}}const Tt=["x","y","elevation"],ro=(t,e,i)=>Math.min(Math.max(e,i),Math.max(e,t)),lo=t=>Math.round(t*1e3)/1e3;function ge(t){if(!t||["wall","fascia","zone"].includes(t.model))return[];const e=t.mount||(t.model==="display"?{south:"back",north:"front",east:"left",west:"right"}[t.facing]:"floor");return e==="back"||e==="front"?["x","elevation"]:e==="left"||e==="right"?["y","elevation"]:["x","y"]}function Rn(t,e){return{x:t.x+(t.width-e.width)/2,y:t.elevation,z:t.y+(t.depth-e.depth)/2}}function Nn(t,e){t.polygon&&(e.x||e.y)&&(t.polygon=t.polygon.map(([i,o])=>[i+(e.x||0),o+(e.y||0)]));for(const[i,o]of Object.entries(e))t[i]+=o}function hn(t,e,i){const o={x:t.booth.width-e.width,y:t.booth.depth-e.depth,elevation:t.booth.height-e.height},n={};for(const c of ge(e)){if(!Number.isFinite(i[c]))continue;const l=lo(ro(i[c],0,o[c]));l!==e[c]&&(n[c]=l-e[c])}if(Object.keys(n).length===0)return!1;const s=new Map;for(const c of t.items)s.has(c.parentId)||s.set(c.parentId,[]),s.get(c.parentId).push(c);const a=new Set,r=[e];for(;r.length;){const c=r.pop();a.has(c.id)||(a.add(c.id),Nn(c,n),r.push(...s.get(c.id)||[]))}return!0}function He(t){return{positions:Object.fromEntries(t.items.filter(e=>ge(e).length).map(e=>[e.id,Tt.map(i=>e[i])])),wiringEdits:structuredClone(t.wiringEdits||{})}}function At(t,e){for(const i of t.items){const o=e?.positions?.[i.id];if(!Array.isArray(o)||o.length!==3||!o.every(Number.isFinite))continue;const n={};Tt.forEach((s,a)=>{i[s]!==o[a]&&(n[s]=o[a]-i[s])}),Nn(i,n),Tt.forEach((s,a)=>{i[s]=o[a]})}t.wiringEdits=structuredClone(e?.wiringEdits||{})}const ct="iq-booth-sea-layout-v1";function co({changed:t,status:e}){let i,o=null,n=[],s=[],a;function r(f=!1){try{const d=He(i);if(i.id==="dubai-sea-2026"){const h=Object.fromEntries(Object.entries(d.positions).filter(([m,v])=>v.some((S,W)=>S!==a.positions[m]?.[W])));localStorage.setItem(ct,JSON.stringify({...d,positions:h}))}else{const h=new URL(location.href),m=h.searchParams.get("draft")||crypto.randomUUID();localStorage.setItem(ct+":"+m,JSON.stringify(i)),h.searchParams.set("draft",m),history.replaceState(history.state,"",h)}f&&e("已保存到此浏览器")}catch{e("保存失败，请导出方案")}}function c(){document.querySelector("#undo").disabled=!n.length,document.querySelector("#redo").disabled=!s.length}function l(f){const d=f?n:s,h=f?s:n;!d.length||o||(h.push(He(i)),At(i,d.pop()),t(),r(),c())}return{reset(f,d,h){if(i=f,n=[],s=[],o=null,a=He(d||i),h&&i.id==="dubai-sea-2026")try{const m=localStorage.getItem(ct);m&&At(i,JSON.parse(m))}catch{}c()},loadImportedDraft(){const f=new URL(location.href).searchParams.get("draft");if(!f||!/^[a-z0-9-]{1,64}$/i.test(f))return null;try{return JSON.parse(localStorage.getItem(ct+":"+f))}catch{return null}},begin(){o||(o=He(i))},commit(){o&&(JSON.stringify(o)!==JSON.stringify(He(i))&&(n.push(o),n.length>60&&n.shift(),s=[],r()),o=null,c())},cancel(){o&&(At(i,o),o=null,t())},undo:()=>l(!0),redo:()=>l(!1),save:r}}const un={x:"左右位置 X",y:"前后位置 Z",elevation:"下沿离地"},Ce=t=>document.querySelector(t),pn=(t,e)=>{const i=t.productFamily,o=e(t);return i&&!o.includes(i)?o+" · "+i:o};function fo({world:t,camera:e,canvas:i,controls:o,history:n,itemName:s,pick:a,changed:r,onSelection:c,requestPaint:l}){const f=Ce("#item-select"),d=Ce("#edit-fields"),h=new ki(e,i);h.disconnect(),i.style.touchAction="none",h.setSize(.69);const m=new Ei,v=h.getHelper(),S=new Mi(new et,new Mn("#06897c"));S.material.depthTest=!1,S.renderOrder=23,t.add(m,v,S),S.visible=!1,h.addEventListener("change",l);const W=new jt,q=new ze,x=new AbortController,k=(u,y,L,F=!1)=>u.addEventListener(y,L,{capture:F,signal:x.signal});let p,E,C=!1,M;const X=new Map;function R(u){const y=Rn(u,E.booth);return{x:y.x,y:y.z,elevation:y.y}}function g(){const u=ge(p),y=p&&u.length>0&&!C;if(y){const L=R(p);m.position.set(L.x,L.elevation+p.height/2,L.y),S.box.setFromCenterAndSize(m.position,new B(p.width+.012,p.height+.012,p.depth+.012)),h.showX=u.includes("x"),h.showY=u.includes("elevation"),h.showZ=u.includes("y"),h.object!==m&&h.attach(m)}else h.object&&h.detach();if(S.visible=!!y,p){const L=R(p);for(const[F,V]of X)V.value=String(Math.round(L[F]*1e3))}i.dataset.selectedItem=p?.id||"",l()}function A(u,y){if(!p||C||!Number.isFinite(y)){g();return}const L=p[u]+y/1e3-R(p)[u];n.begin(),hn(E,p,{[u]:L})?r():g(),n.commit()}function O(){if(X.clear(),d.replaceChildren(),Ce("#selection-title").textContent=p?pn(p,s):"",Ce("#selection-title").hidden=!p,p){const u=ge(p);for(const y of u){const L=document.createElement("label"),F=document.createElement("span"),V=document.createElement("span"),j=document.createElement("input");F.textContent=G(un[y]),V.textContent="mm",j.type="number",j.step="1",j.dataset.field=y,j.setAttribute("aria-label",G(un[y])),j.readOnly=C,L.append(F,j,V),d.append(L),X.set(y,j)}if(u.includes("elevation")&&!C){const y=document.createElement("div");y.className="nudge-actions";for(const[L,F]of[[-50,"↓ 下移 50 mm"],[50,"↑ 上移 50 mm"]]){const V=document.createElement("button");V.type="button",V.dataset.nudge=L,V.textContent=G(F),y.append(V)}d.append(y)}}g()}function I(u,y="",L=!1){const F=u!==p;p=u,f.value=ge(u).length?u.id:"",c(u,y),F&&O(),L&&p&&document.dispatchEvent(new CustomEvent("sea-item-selected",{detail:{id:p.id}}))}function z(){const u=E.items.filter(j=>ge(j).length),y=u.map(j=>pn(j,s)),L=new Map,F=new Map;for(const j of y)L.set(j,(L.get(j)||0)+1);const V=u.map((j,pe)=>{const Pe=y[pe],We=(F.get(Pe)||0)+1;return F.set(Pe,We),new Option(L.get(Pe)>1?Pe+" "+We:Pe,j.id)});f.replaceChildren(new Option(G("选择物件查看位置"),""),...V),f.value=p&&ge(p).length?p.id:"",O()}function H(u){const y=i.getBoundingClientRect();return!y.width||!y.height?!1:(q.set((u.clientX-y.left)/y.width*2-1,1-(u.clientY-y.top)/y.height*2),q.button=u.button,W.setFromCamera(q,e),!0)}function Y(u){u.stopImmediatePropagation(),u.cancelable&&u.preventDefault()}function N(u){return C||!h.object||!H(u)?!1:(t.updateMatrixWorld(),h.pointerHover(q),!!h.axis)}function $(u){if(C||!E||M||!u.isPrimary||u.button!==0||!H(u))return;t.updateMatrixWorld();const y=N(u),L=y?null:a(u);if(!y&&!ge(L?.item).length)return;Y(u),y||I(L.item,L.family);const F=ge(p),V=F.includes("elevation")?F.includes("x")?new B(0,0,1):new B(1,0,0):new B(0,1,0),j=new Sn().setFromNormalAndCoplanarPoint(V,L?.point||m.position),pe=W.ray.intersectPlane(j,new B);M={id:u.pointerId,clientX:u.clientX,clientY:u.clientY,useHandle:y,plane:j,origin:pe,initial:R(p),moved:!1},o.enabled=!1,i.setPointerCapture(u.pointerId),n.begin(),y&&h.pointerDown(q)}function ce(u){if(C||!E||!H(u))return;if(!M){!u.buttons&&u.pointerType!=="touch"&&h.pointerHover(q);return}if(M.id!==u.pointerId||(Y(u),!M.moved&&Math.hypot(u.clientX-M.clientX,u.clientY-M.clientY)<(u.pointerType==="touch"?6:3)))return;M.moved=!0;let y;if(M.useHandle)q.button=-1,h.pointerMove(q),y={x:m.position.x,y:m.position.z,elevation:m.position.y-p.height/2};else{const V=W.ray.intersectPlane(M.plane,new B);if(!M.origin||!V)return;const j=V.sub(M.origin),pe=M.initial;y={x:pe.x+j.x,y:pe.y+j.z,elevation:pe.elevation+j.y}}const L=R(p),F={};for(const V of ge(p))F[V]=p[V]+y[V]-L[V];hn(E,p,F)?r():g()}function te(u,y){if(!M||y&&y.pointerId!==M.id)return;!u&&y&&ce(y);const{id:L,useHandle:F}=M;M=null,y&&Y(y),F&&h.pointerUp(null),o.enabled=!0,i.hasPointerCapture(L)&&i.releasePointerCapture(L),u?n.cancel():(n.commit(),document.dispatchEvent(new CustomEvent("sea-item-selected",{detail:{id:p.id}}))),g()}return k(i,"pointerdown",$,!0),k(i,"pointermove",ce,!0),k(i,"pointerup",u=>te(!1,u),!0),k(i,"pointercancel",u=>te(!0,u),!0),k(i,"lostpointercapture",u=>te(!0,u),!0),k(window,"blur",()=>te(!0)),k(f,"change",()=>I(E.items.find(u=>u.id===f.value),"",!0)),k(d,"change",u=>{X.has(u.target.dataset.field)&&A(u.target.dataset.field,u.target.valueAsNumber)}),k(d,"click",u=>{const y=u.target.closest("[data-nudge]");y&&p&&A("elevation",R(p).elevation*1e3+Number(y.dataset.nudge))}),k(Ce("#undo"),"click",()=>n.undo()),k(Ce("#redo"),"click",()=>n.redo()),k(Ce("#save-layout"),"click",()=>n.save(!0)),k(document,"keydown",u=>{if(u.key==="Escape"){te(!0);return}if(u.target.closest?.("input,select,textarea,[contenteditable]")||!(u.ctrlKey||u.metaKey)||u.altKey)return;const y=u.key.toLowerCase();(y==="z"||y==="y")&&(u.preventDefault(),y==="y"||u.shiftKey?n.redo():n.undo())}),{setScene(u){p=null,E=u,z()},setHigh(u){te(!0),C=u,E&&O()},select:I,refresh:g,overTransform:N,localize(){E&&z()},cancel:()=>te(!0),omitGuides(u){const y=v.visible,L=S.visible;v.visible=S.visible=!1;try{return u()}finally{v.visible=y,S.visible=L}},dispose(){te(!0),x.abort(),v.removeFromParent(),m.removeFromParent(),h.dispose(),S.dispose(),S.removeFromParent()}}}const D=t=>document.querySelector(t),K=D("#scene"),jn=[...document.querySelectorAll("[data-view]")],de=new zi;de.background=new Mn("#e8eeec");const Q=new Ai(36,1,.01,150),fe=new zn(16775405,1.5);fe.castShadow=!0;fe.shadow.mapSize.set(1024,1024);fe.shadow.intensity=.38;fe.shadow.radius=3.5;fe.shadow.bias=-25e-5;const Le=new je(new Nt(1,1),new Li({opacity:.11,depthWrite:!1}));Le.rotation.x=-Math.PI/2;Le.receiveShadow=!0;const Gt=new zn(15792127,.75);Gt.position.set(2,1.8,3);const Wn=new Pi(16776698,12700102,1.5);de.add(Wn,fe,Gt,Le);const ho=ti(document),be=new et,ht=new B;let ee,ae,se,ke,_=pt,he,Te=!1,Ne=!1,Ze,ue,Ue,Oe=0,Me=!1,re="overview",gt,le=1,_t="",Ve=null,Ke="";const Ut=new ve;de.add(Ut);function Vt(t){const e=D("#language").value;return t.label?.[e]||t.label?.en||t.label?.zh||t.id}function uo(){for(const t of[...Ut.children])t.material.map.dispose(),t.material.dispose(),t.removeFromParent();for(const t of _.items.filter(e=>e.kind==="zone")){const e=Vt(t),i=document.createElement("canvas"),o=i.getContext("2d");o.font="600 40px system-ui,sans-serif",i.width=Math.ceil(o.measureText(e).width)+28,i.height=62,o.fillStyle="#f4f8f4",o.fillRect(0,0,i.width,i.height),o.fillStyle="#294944",o.font="600 40px system-ui,sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillText(e,i.width/2,i.height/2);const n=new bt(i);n.colorSpace=xt;const s=new En(new kn({map:n,depthWrite:!1})),a=Math.min(t.width*.85,_.booth.width*.26);s.scale.set(a,a*i.height/i.width,1),s.position.set(t.x+t.width/2-_.booth.width/2,t.elevation+t.height+s.scale.y*.65,t.y+t.depth/2-_.booth.depth/2),Ut.add(s)}}function qn(){ho();const t=D("#language").value;D("#plan-link").href="../?lang="+t,D("#scene-title").textContent=_.title?.[t]||_.title?.en||_.title?.zh||_.id,document.title=D("#scene-title").textContent+" · "+G("展位 3D");const e=new Intl.NumberFormat(t,{maximumFractionDigits:2});D("#size").textContent=[_.booth.width,_.booth.depth].map(o=>e.format(o)).join(" × ")+" m";const i=_.items.some(o=>o.estimatedFields?.length)||_.booth.estimatedFields?.length;D("#height-note").textContent=i?G("部分位置或高度为示意值。"):"",Yt(),se&&(uo(),Se()),he?.localize(),Hn(),_t&&(D("#file-status").textContent=G(_t)),D("#renderer-status").hidden||(D("#renderer-status").textContent=G(Gn))}function Hn(){const t=K.dataset.quality==="high";let e="拖动物件调整位置 · 拖动空白处旋转";t&&(e=matchMedia("(pointer:coarse)").matches?"单指旋转 · 双指缩放":"拖动旋转 · 滚轮缩放 · 右键平移"),D("#help").textContent=G(e)}const Gn="当前浏览器无法创建 WebGL 场景。请开启浏览器硬件加速后重新打开。";ni(()=>{qn(),ke?.localize()});function Ae(t){_t=t,D("#file-status").textContent=t?G(t):"",D("#file-status").hidden=!t}function po(){gt=void 0,!(!ee||!se||ee.getContext().isContextLost())&&(Ne&&(Ne=!1,ke.refresh(_)),ee.render(de,Q),K.dataset.ready="true")}function Se(){gt===void 0&&(gt=requestAnimationFrame(po))}const wt={south:[0,0,1],east:[1,0,0],north:[0,0,-1],west:[-1,0,0]};function yt(t,e=!0){re=t,jn.forEach(s=>s.setAttribute("aria-pressed",String(s.dataset.view===re)));const i=new B(...wt[_.booth.openSides[0]||"south"]),o=new B(i.z,0,-i.x);for(const s of se.children){const{role:a,boundarySide:r}=s.userData,c=wt[r],l=c&&(i.dot(new B(...c))>.9||o.dot(new B(...c))>.9);a==="fascia"&&(s.visible=re==="entrance");const f=re==="left"&&r==="east"||re==="right"&&r==="west";a==="wall"&&(s.scale.y=f||l&&re==="overview"?.13:1)}let n;re==="top"?n=new B(0,1,1e-4):re==="left"||re==="right"?n=o.multiplyScalar(re==="left"?1:-1).setY(.045):re==="overview"?n=i.multiplyScalar(1.05).addScaledVector(o,.7).setY(1.13):n=i.setY(re==="front"?.018:.065),e?Xt(n.normalize()):Se(),K.dataset.activeView=re}function Xt(t){const e=new B().crossVectors(Q.up,t).normalize(),i=new B().crossVectors(t,e),o=Math.tan(Qe.degToRad(Q.fov/2)),n=o*Q.aspect;let s=0;for(const a of[be.min.x,be.max.x])for(const r of[be.min.y,be.max.y])for(const c of[be.min.z,be.max.z]){const l=new B(a,r,c).sub(ht);s=Math.max(s,l.dot(t)+1.08*Math.max(Math.abs(l.dot(e))/n,Math.abs(l.dot(i))/o))}ae.target.copy(ht),Q.position.copy(ht).addScaledVector(t,s),Q.near=Math.min(le*.005,s*.01),Q.far=Math.max(s*5,le*50),ae.minDistance=le*.11,ae.maxDistance=Math.max(le*12,s*3),Q.updateProjectionMatrix(),ae.update(),Se()}function Vn(){return Q.position.clone().sub(ae.target).normalize()}function mn(){if(!ee)return;const t=K.clientWidth,e=K.clientHeight;!t||!e||(ee.setSize(t,e,!1),Q.aspect=t/e,Q.updateProjectionMatrix(),se&&Xt(Vn()))}const Be=co({changed:Xn,status:Ae});function Ft(t){if(!t)return;const e=new Map(t.children.map(i=>[i.userData.itemId,i]));for(const i of _.items){const o=e.get(i.id);if(!o||!ge(i).length)continue;const{x:n,y:s,z:a}=Rn(i,_.booth);o.position.set(n,s,a),o.userData.baseHeight=s}}function Xn(){Ft(Ze),Ft(ue),he?.refresh(),Ne=!0,Se()}function Yn(t){de.remove(se),se=t?ue:Ze,de.add(se),Ue&&(Ue.rig.visible=t),de.environment=t?Ue.environment:null,de.environmentIntensity=t?.29:1,de.background.set(t?"#959693":"#e8eeec"),Wn.intensity=t?.63:1.5,Gt.intensity=t?.42:.75,fe.intensity=t?2.12:1.5,fe.position.set(-.62,t?1.75:3.55,t?.94:.75).multiplyScalar(le),fe.shadow.intensity=t?.83:.38,Le.material.opacity=t?.2:.11,D("#quality-high").setAttribute("aria-pressed",String(t)),K.dataset.quality=t?"high":"standard",Hn(),he?.setHigh(t),ke.setPresentation(se,t),t||(Ke=""),Yt(),K.dataset.ready="false",yt(re,!1)}function Rt(t){const e=new URL(location.href);t?e.searchParams.set("quality","high"):e.searchParams.delete("quality"),history.replaceState(history.state,"",e)}async function gn(t){if(!Te)return;he?.cancel();const e=++Oe;let i;Me=t&&!ue,D("#export-png").disabled=Me,D("#quality-high").setAttribute("aria-busy",String(Me)),Ae(Me?"正在加载高保真展位…":"");try{if(Me){const{furnishShowBooth:o,createShowLighting:n}=await Fi(async()=>{const{furnishShowBooth:s,createShowLighting:a}=await import("./dubai-show-BXJU0yAF.js");return{furnishShowBooth:s,createShowLighting:a}},__vite__mapDeps([0,1,2,3]),import.meta.url);if(e!==Oe||(i=Bn(_),await o(i,_,Se),e!==Oe))return;Ue||(Ue=n(ee),de.add(Ue.rig)),ue=i,Ft(ue),i=null}Yn(t),Rt(t),Ae("")}catch(o){e===Oe&&(console.error(o),Rt(!1),Ae("高保真展位加载失败，可重新点击高保真。"))}finally{i&&Je(i),e===Oe&&(Me=!1,D("#export-png").disabled=!1,D("#quality-high").setAttribute("aria-busy","false"))}}function wn(t){const e=structuredClone(t);return Zi(e),e}function $n(t,e=!1){he?.cancel();const i=wn(t),o=t.id===pt.id?wn(pt):void 0;Be.reset(i,o,e);const n=Bn(i);++Oe,Me=!1,D("#export-png").disabled=!1,D("#quality-high").setAttribute("aria-busy","false"),se&&(ke.setPresentation(null,!1),de.remove(se),Je(Ze),ue&&Je(ue),ue=null,Rt(!1)),_=i,Ve=null,Ke="",Ne=!1,Ze=se=n,Te=!!Tn(_)&&["rear-wall","left-wall","right-wall"].every(r=>_.items.some(c=>c.id===r&&c.model==="wall")),D("#quality-high").hidden=!Te,ke.setScene(_),he.setScene(_),Yn(!1),be.setFromObject(se),be.getCenter(ht),le=Math.max(...be.getSize(new B).toArray());const s=be.min.y;Le.position.y=s-.001,Le.scale.setScalar(le*25),fe.position.set(-le*.62,le*3.55,le*.75);const a=fe.shadow.camera;a.left=a.bottom=-le,a.right=a.top=le,a.near=le*.05,a.far=le*7,a.updateProjectionMatrix(),fe.shadow.normalBias=le*5e-4,K.dataset.ready="false",K.dataset.sceneId=_.id,qn(),Ae(""),yt(Te?"front":"overview"),Te&&new URL(location.href).searchParams.get("quality")!=="high"&&he.select(_.items.find(r=>r.id==="rear-screen-left"))}function Jn(t){const e=n=>Number.isFinite(n)&&n>0,i=t?.booth?.openSides,o=n=>n===void 0||Array.isArray(n)&&n.length>=3&&n.every(s=>Array.isArray(s)&&s.length===2&&s.every(Number.isFinite));return t?.version===1&&t.unit==="m"&&typeof t.id=="string"&&t.id.length>0&&e(t.booth?.width)&&e(t.booth?.depth)&&e(t.booth?.height)&&Array.isArray(i)&&i.every(n=>Object.hasOwn(wt,n))&&Array.isArray(t.items)&&new Set(t.items.map(n=>n?.id)).size===t.items.length&&t.items.every(n=>n&&typeof n.id=="string"&&["table","chair","display","counter","podium","wall","zone","fascia","block"].includes(n.model)&&Number.isFinite(n.x)&&Number.isFinite(n.y)&&Number.isFinite(n.elevation)&&e(n.width)&&e(n.depth)&&e(n.height)&&(n.rotationDeg===void 0||Number.isFinite(n.rotationDeg))&&(n.facing===void 0||Object.hasOwn(wt,n.facing))&&o(n.polygon)&&o(n.frontProfile))}let Lt=0;D("#open-scene").addEventListener("click",()=>D("#scene-file").click());D("#scene-file").addEventListener("change",async t=>{const e=t.target.files[0];if(t.target.value="",!e)return;const i=++Lt;try{const o=JSON.parse((await e.text()).replace(/^\uFEFF/,""));if(i!==Lt)return;if(!Jn(o))throw new Error("Invalid scene");$n(o);const n=new URL(location.href);n.searchParams.delete("draft"),history.replaceState(history.state,"",n),Te&&Be.save()}catch{i===Lt&&Ae("无法打开方案，请选择由展位生成器导出的 3D JSON。")}});async function mo(){const t=D("#export-png");t.disabled=!0;try{const e=ee.getPixelRatio(),i=ee.getSize(new ze);let o;try{ee.setPixelRatio(Math.min(3,Math.max(e,1920/Math.max(i.x,i.y)))),Ne&&(Ne=!1,ke.refresh(_)),he.omitGuides(()=>ee.render(de,Q));const c=ke.exportCanvas(K);o=new Promise(l=>c.toBlob(l,"image/png"))}finally{ee.setPixelRatio(e),Se()}const n=await o;if(!n)throw new Error("No image");const s=document.createElement("a"),a=URL.createObjectURL(n);s.href=a;const r=se===ue?"3d-high-":"3d-";s.download=_.id.replace(/[^a-zA-Z0-9_-]/g,"-")+"-"+r+re+".png",s.click(),setTimeout(()=>URL.revokeObjectURL(a),1500),Ae("")}catch{Ae("图片导出失败，请重试。")}finally{t.disabled=!1}}function yn(t){const e=Q.position.clone().sub(ae.target),i=Qe.clamp(e.length()*t,ae.minDistance,ae.maxDistance);Q.position.copy(ae.target).addScaledVector(e.normalize(),i),ae.update()}let Ie;function Yt(){const t=Ve?Vt(Ve):G("点击物件查看名称");D("#picked-name").textContent=Ve&&Ke?t+" · "+Ke:t}function Zn(t){const e=K.getBoundingClientRect();if(!e.width||!e.height)return null;const i=new ze(2*(t.clientX-e.left)/e.width-1,1-2*(t.clientY-e.top)/e.height),o=new jt;o.setFromCamera(i,Q);const n=o.intersectObjects(se.children,!0).filter(({object:l})=>{for(let f=l;f!==se;f=f.parent)if(!f.visible)return!1;return!0}),s=n.find(({object:l})=>!l.userData.wiringShell)||n[0];let a=s?.object,r="";for(;a&&a.parent!==se;)a.userData.productFamily&&(r=a.userData.productFamily),a=a.parent;const c=_.items.find(l=>l.id===a?.userData.itemId);return c?{item:c,family:r,point:s.point}:null}function go(t){if(!Ie||t.pointerId!==Ie.id||Math.hypot(t.clientX-Ie.x,t.clientY-Ie.y)>5)return;Ie=null;const e=Zn(t);he.select(e?.item,e?.family,!!e)}function wo(){const t=document.createElement("a"),e=URL.createObjectURL(new Blob([JSON.stringify(_,null,2)],{type:"application/json"}));t.href=e,t.download=_.id.replace(/[^a-zA-Z0-9_-]/g,"-")+"-layout.json",t.click(),setTimeout(()=>URL.revokeObjectURL(e),1500)}function yo(){try{ee=new Di({canvas:K,antialias:!0})}catch{D("#renderer-status").hidden=!1,D("#renderer-status").textContent=G(Gn),D(".toolbar").querySelectorAll("button").forEach(o=>{o.disabled=!0}),D("#open-scene").disabled=!0;return}ee.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),ee.shadowMap.enabled=!0,ee.shadowMap.type=Ci,ee.toneMapping=Oi,ee.toneMappingExposure=.97,ae=new Bi(Q,K),ke=ao(de,Se,{canvas:K,camera:Q,controls:ae,overTransform:o=>he?.overTransform(o),onBeforeEdit:()=>Be.begin(),onEdit:()=>Be.commit(),onCancelEdit:()=>Be.cancel()}),he=fo({world:de,camera:Q,canvas:K,controls:ae,history:Be,itemName:Vt,pick:Zn,changed:Xn,requestPaint:Se,onSelection(o,n){Ve=o,Ke=n,Yt()}}),ae.maxPolarAngle=Math.PI/2,ae.addEventListener("change",Se),K.addEventListener("pointerdown",o=>{Ie=o.isPrimary&&o.button===0?{id:o.pointerId,x:o.clientX,y:o.clientY}:null}),K.addEventListener("pointerup",go),K.addEventListener("pointercancel",()=>{Ie=null}),mn();const t=Be.loadImportedDraft(),e=Jn(t);$n(e?t:pt,!e),D("#quality-high").addEventListener("click",()=>gn(!Me&&se!==ue)),Te&&new URL(location.href).searchParams.get("quality")==="high"&&(yt("entrance"),gn(!0));const i=new ResizeObserver(mn);i.observe(D("#stage")),jn.forEach(o=>o.addEventListener("click",()=>yt(o.dataset.view))),D("#fit-view").addEventListener("click",()=>Xt(Vn())),D("#zoom-in").addEventListener("click",()=>yn(.83)),D("#zoom-out").addEventListener("click",()=>yn(1.2)),D("#export-png").addEventListener("click",mo),D("#export-layout").addEventListener("click",wo),window.addEventListener("pagehide",o=>{o.persisted||(i.disconnect(),cancelAnimationFrame(gt),ae.dispose(),he.dispose(),ke.dispose(),++Oe,Je(Ze),ue&&Je(ue),Ue?.dispose(),Le.geometry.dispose(),Le.material.dispose(),fe.shadow.dispose(),ee.dispose())})}yo();export{Fi as _,vo as g,It as w};
