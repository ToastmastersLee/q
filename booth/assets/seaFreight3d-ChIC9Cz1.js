const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./dubai-show-DJ_z0ZcC.js","./wiring-BUQc74zx.js","./wp55-BV71m9Eh.js","./i18n-B61fq7QR.js"])))=>i.map(i=>d[i]);
import{t as _,n as le,b as zt,i as Mt}from"./i18n-B61fq7QR.js";import{G as Q,B as Et,a as At,U as ve,X as Lt,c as xe,M as _t,P as et,a2 as tt,N as Se,a3 as kt,a4 as Pt,z as Fe,l as Ie,a5 as Dt,F as qe,a6 as Be,a7 as K,a8 as Bt,r as ze,a9 as nt,V as z,aa as Ct,ab as fe,ac as it,ad as ue,ae as re,af as Ut,f as Tt,w as Ot,y as ne,u as Le,g as Ft,I as It,s as Rt,J as st,A as at,h as Nt,i as Wt,j as jt,n as ot,ag as qt,H as Gt,W as Ht,ah as Vt,ai as $t,m as Xt,R as Yt}from"./wiring-BUQc74zx.js";const Jt="modulepreload",Qt=function(s,e){return new URL(s,e).href},Ge={},Zt=function(e,t,i){let n=Promise.resolve();if(t&&t.length>0){let c=function(d){return Promise.all(d.map(h=>Promise.resolve(h).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const r=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=o?.nonce||o?.getAttribute("nonce");n=c(t.map(d=>{if(d=Qt(d,i),d in Ge)return;Ge[d]=!0;const h=d.endsWith(".css"),f=h?'[rel="stylesheet"]':"";if(i)for(let w=r.length-1;w>=0;w--){const S=r[w];if(S.href===d&&(!h||S.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${f}`))return;const g=document.createElement("link");if(g.rel=h?"stylesheet":Jt,h||(g.as="script"),g.crossOrigin="",g.href=d,l&&g.setAttribute("nonce",l),document.head.appendChild(g),h)return new Promise((w,S)=>{g.addEventListener("load",w),g.addEventListener("error",()=>S(new Error(`Unable to preload CSS for ${d}`)))})}))}function a(r){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=r,window.dispatchEvent(o),!o.defaultPrevented)throw r}return n.then(r=>{for(const o of r||[])o.status==="rejected"&&a(o.reason);return e().catch(a)})},Kt={plaster:"#f2eee5",wallBand:"#d3e1de",fascia:"#f5f2ec",plinth:"#4c6062",floor:"#a6a9a7",counter:"#d5dfdb",top:"#b78c65",seat:"#3f797a",lightTop:"#e9e6d8",steel:"#66797b",screen:"#22333b",glass:"#326b85",zone:"#a4c5b4",block:"#9cb4b5",screenAccent:"#67b0c6"};function en(){const s=new Et(1,1,1),e=new At(.5,.5,1,40),t=new Map;function i(a,r,o,l){t.has(o)||t.set(o,new Lt({color:Kt[o],roughness:o==="glass"?.36:.84,metalness:o==="steel"?.45:0}));const c=new xe(r,t.get(o));return c.name=l,c.castShadow=!0,c.receiveShadow=!0,a.add(c),c}function n(a,r,o,l,c,d,h,f=0,g=0,w=!1){const S=i(a,w?e:s,h,r);return S.scale.set(o,l,c),S.position.set(f,d+l/2,g),S}return{mesh:i,solid:n}}function rt(s,e){const t=new tt(s.map(([i,n])=>new Se(i,n)));return new kt(t,{depth:e,bevelEnabled:!1,steps:1})}const lt={south:0,east:Math.PI/2,north:Math.PI,west:-Math.PI/2};function Me(s,e){const t=e.width>=e.depth,i=e.facing||(t?"south":"east"),n=i==="north"||i==="south",a=new Q;return a.rotation.y=lt[i],s.add(a),{local:a,w:n?e.width:e.depth,d:n?e.depth:e.width,h:e.height}}function dt(s,e){if(s.kind!=="wall"&&s.kind!=="overhead")return null;const{x:t,y:i,width:n,depth:a}=s,r=1e-5;if(n>=a){if(i<=r)return"north";if(i+a>=e.depth-r)return"south"}else{if(t<=r)return"west";if(t+n>=e.width-r)return"east"}return null}function tn(s,e,t){const{width:i,height:n,depth:a}=e,r=e.shape==="ellipse";t(s,"foot",i*.59,n*.045,a*.59,0,"steel",0,0,r),t(s,"pedestal",i*.11,n*.91,a*.11,n*.045,"steel",0,0,r),t(s,"tabletop",i,n*.045,a,n*.955,"lightTop",0,0,r)}function nn(s,e,t){const{local:i,w:n,h:a,d:r}=Me(s,e),o=a>=.9?a*.72:a*.57;t(i,"base-lateral",n*.81,a*.036,r*.09,0,"steel"),t(i,"base-longitudinal",n*.09,a*.036,r*.81,0,"steel"),t(i,"seat-post",n*.11,o-a*.11,r*.11,a*.036,"steel",0,0,!0),t(i,"seat",n,a*.075,r,o-a*.075,"seat"),t(i,"back-spine",n*.2,(a-o)*.55,r*.1,o,"steel",0,-r*.4),t(i,"backrest",n*.96,(a-o)*.73,r*.14,o+(a-o)*.27,"seat",0,-r*.43)}function sn(s,e,t){const{local:i,w:n,h:a,d:r}=Me(s,e),o=Math.min(n,a)*.037;t.solid(i,"bezel",n,a,r*.94,0,"screen",0,-r*.03),t.solid(i,"display-face",n-2*o,a-2*o,r*.06,o,"glass",0,r*.47);const l=new tt;l.moveTo(-.5,-.31),l.bezierCurveTo(-.12,-.48,.06,.32,.5,.2),l.lineTo(.5,.06),l.bezierCurveTo(.08,.25,-.13,-.49,-.5,-.42),l.closePath();const c=t.mesh(i,new Pt(l),"screenAccent","display-graphic");c.scale.set(n-2*o,a-2*o,1),c.position.set(0,a/2,r/2),c.material.polygonOffset=!0,c.material.polygonOffsetFactor=-2,c.material.polygonOffsetUnits=-2,c.castShadow=!1}function an(s,e,t){const{width:i,height:n,depth:a}=e;t(s,"toe-kick",i*.9,n*.09,a*.9,0,"plinth"),t(s,"cabinet",i*.98,n*.86,a*.98,n*.09,"counter"),t(s,"worktop",i,n*.05,a,n*.95,"top")}function on(s,e,t){const{local:i,w:n,h:a,d:r}=Me(s,e);t(i,"foot",n*.92,a*.06,r*.9,0,"plinth"),t(i,"lectern-body",n*.64,a*.83,r*.63,a*.06,"counter"),t(i,"lectern-top",n,a*.07,r,a*.89,"plinth"),t(i,"console",n*.57,a*.04,r*.56,a*.96,"glass")}function rn(s,e){const t=globalThis.document?.createElement("canvas"),i=t?.getContext("2d");if(!i)return null;t.width=1536,t.height=Math.max(32,Math.min(1024,Math.round(t.width/e)));const n=t.width*.018,a=t.height/2,[r,...o]=s.split(/\s{3,}/u),l=o.join("   "),c=Math.floor(t.height*.8);i.textBaseline="middle",i.font="600 "+c+'px "Segoe UI", sans-serif';const d=(l?t.width*.69:t.width)-n*2,h=Math.max(1,Math.min(c,Math.floor(c*d/Math.max(1,i.measureText(r).width))));i.font="600 "+h+'px "Segoe UI", sans-serif';const f=r.indexOf("|");if(f>0){const w=r.slice(0,f);i.fillStyle="#a83140",i.fillText(w,n,a),i.fillStyle="#21485d",i.fillText(r.slice(f),n+i.measureText(w).width,a)}else i.fillStyle="#21485d",i.fillText(r,n,a);l&&(i.font="600 "+Math.floor(t.height*.54)+'px "Segoe UI", sans-serif',i.textAlign="right",i.fillStyle="#354751",i.fillText(l,t.width-n,a,t.width*.28));const g=new Fe(t);return g.colorSpace=Ie,g}function ln(s,e,t){const{local:i,w:n,h:a,d:r}=Me(s,e);let o=0;if(e.frontProfile){const g=e.frontProfile.map(([w,S])=>[w-n/2,S]);t.mesh(i,rt(g,r),"fascia","fascia-profile").position.z=-r/2;for(const[,w]of g)w<a&&(o=Math.max(o,w))}else t.solid(i,"fascia-beam",n,a,r,0,"fascia");if(!e.signText)return;const l=Math.min((a-o)*.8,n*.25),c=n*.93,d=rn(e.signText,c/l),h=new _t({map:d,transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),f=new xe(new et(c,l),h);f.visible=!!d,f.name="fascia-sign",f.userData.text=e.signText,f.position.set(0,(a+o)/2,r/2),i.add(f)}function dn(s,e,t){const{width:i,height:n,depth:a}=e,{solid:r,mesh:o}=t;if(e.model==="fascia"&&(e.frontProfile||!e.polygon)){ln(s,e,t);return}if(e.polygon){const l=e.x+i/2,c=e.y+a/2,d=rt(e.polygon.map(([f,g])=>[f-l,c-g]),n);d.rotateX(-Math.PI/2);const h={wall:"plaster",fascia:"fascia",zone:"zone"}[e.model]||"block";o(s,d,h,"footprint");return}switch(e.model){case"table":tn(s,e,r);break;case"chair":nn(s,e,r);break;case"display":sn(s,e,t);break;case"counter":an(s,e,r);break;case"podium":on(s,e,r);break;case"wall":r(s,"skirting",i,n*.022,a,0,"plinth"),r(s,"panel",i,n*.8,a,n*.022,"plaster"),r(s,"upper-panel",i,n*.178,a,n*.822,"wallBand");break;default:{const l={fascia:"fascia",zone:"zone"}[e.model]||"block";r(s,e.model,i,n,a,0,l,0,0,e.shape==="ellipse")}}}function ct(s,e,t,i,n=!1){const a=new Q;a.name=e.id,a.position.set(e.x+e.width/2-t.width/2,e.elevation,e.y+e.depth/2-t.depth/2),a.rotation.y=-ve.degToRad(e.rotationDeg||0),a.userData={itemId:n?null:e.id,role:e.model,height:e.height,baseHeight:e.elevation,boundarySide:dt(e,t),inferred:n},dn(a,e,i),s.add(a)}function cn(s,e,t,i){const{width:n,depth:a,height:r}=e,o=Math.min(.12,n*.018,a*.018),l=Object.keys(lt).filter(h=>!e.openSides.includes(h)),c=l.includes("north")?o:0,d=l.includes("south")?o:0;for(const h of l){if(t.has(h))continue;const f=h==="north"||h==="south";ct(s,{id:"perimeter-"+h,kind:"wall",model:"wall",x:h==="east"?n-o:0,y:f?h==="south"?a-o:0:c,width:f?n:o,depth:f?o:a-c-d,height:r,elevation:0},e,i,!0)}}function ht(s){const e=new Q;e.name=s.id||"booth";const{booth:t,items:i}=s,n=en(),a=Math.min(.065,t.width/60,t.depth/60);n.solid(e,"floor",t.width,a,t.depth,-a,"floor");const r=new Set;for(const o of i)o.kind==="wall"&&r.add(dt(o,t)),ct(e,o,t,n);return cn(e,t,r,n),e}function se(s){const e=new Set,t=new Set,i=new Set;s.traverse(n=>{if(n.geometry&&e.add(n.geometry),n.material)for(const a of[].concat(n.material))t.add(a)});for(const n of e)n.dispose();for(const n of t){for(const a of Object.values(n))a?.isTexture&&i.add(a);n.dispose()}for(const n of i)n.dispose()}const Ee={version:1,id:"dubai-sea-2026",unit:"m",booth:{width:5,depth:5,openSides:["south"],height:4},items:[{id:"rear-wall",kind:"wall",model:"wall",x:0,y:0,width:5,depth:.2,height:4,elevation:0,label:{zh:"后墙",en:"Rear wall"}},{id:"left-wall",kind:"wall",model:"wall",x:0,y:.2,width:.2,depth:4.8,height:4,elevation:0,label:{zh:"左墙",en:"Left wall"}},{id:"right-wall",kind:"wall",model:"wall",x:4.8,y:.2,width:.2,depth:4.8,height:4,elevation:0,label:{zh:"右墙",en:"Right wall"}},{id:"entry-fascia",kind:"overhead",model:"fascia",x:.2,y:4.9,width:4.6,depth:.1,height:4,elevation:0,facing:"south",signText:"IQ  |  Q-NEX     H3-A42",frontProfile:[[0,3],[3.9,3.45],[4.6,0],[4.6,4],[0,4]],label:{zh:"入口上部门头",en:"Entrance fascia overhead"}},{id:"left-cabinet",kind:"furniture",model:"counter",x:.2,y:1.5,width:.45,depth:2,height:.8,elevation:0,label:{zh:"左侧展柜",en:"Left display counter"},number:1},{id:"right-cabinet",kind:"furniture",model:"counter",x:4.2,y:1.5,width:.6,depth:2,height:.8,elevation:0,label:{zh:"右侧展柜",en:"Right display counter"},number:2},{id:"podium",kind:"furniture",model:"podium",x:2.42,y:1.37,width:.6,depth:.59,height:1.1,elevation:0,label:{zh:"演示讲台",en:"Demo podium"},number:3,estimatedFields:["x","y","width","depth","height"]},{id:"rear-screen-left",kind:"furniture",model:"display",x:1,y:.2,width:1.49,depth:.04,height:.93,elevation:1,facing:"south",label:{zh:"后墙左屏",en:"Rear display, left"},estimatedFields:["x","y","width","depth"]},{id:"rear-screen-right",kind:"furniture",model:"display",x:2.51,y:.2,width:1.49,depth:.04,height:.93,elevation:1,facing:"south",label:{zh:"后墙右屏",en:"Rear display, right"},estimatedFields:["x","y","width","depth"]},{id:"left-display",kind:"furniture",model:"display",x:.2,y:1.76,width:.05,depth:1.5,height:.93,elevation:1,facing:"east",label:{zh:"左墙显示屏",en:"Left wall display"},estimatedFields:["x","y","width","depth"]},{id:"right-display",kind:"furniture",model:"display",x:4.75,y:.78,width:.05,depth:1.5,height:.93,elevation:1,facing:"west",label:{zh:"右墙显示屏",en:"Right wall display"},estimatedFields:["x","y","width","depth"]},{id:"back-table",kind:"furniture",model:"table",x:1.24,y:.96,width:.6,depth:.6,shape:"ellipse",height:1.02,elevation:0,label:{zh:"内侧洽谈桌（四席）",en:"Rear discussion table (4 seats)"},number:4,estimatedFields:["x","y","width","depth","height"]},{id:"front-table",kind:"furniture",model:"table",x:2.52,y:2.95,width:.6,depth:.6,shape:"ellipse",height:1.02,elevation:0,label:{zh:"入口侧洽谈桌（四席）",en:"Front discussion table (4 seats)"},number:5,estimatedFields:["x","y","width","depth","height"]},{id:"back-chair-nw",kind:"furniture",model:"chair",x:.96,y:.68,width:.4,depth:.4,rotationDeg:-45,height:.95,elevation:0,facing:"south",label:{zh:"洽谈椅",en:"Discussion chair"},estimatedFields:["x","y","width","depth","height","rotationDeg"]},{id:"back-chair-ne",kind:"furniture",model:"chair",x:1.72,y:.68,width:.4,depth:.4,rotationDeg:45,height:.95,elevation:0,facing:"south",label:{zh:"洽谈椅",en:"Discussion chair"},estimatedFields:["x","y","width","depth","height","rotationDeg"]},{id:"back-chair-sw",kind:"furniture",model:"chair",x:.96,y:1.44,width:.4,depth:.4,rotationDeg:45,height:.95,elevation:0,facing:"north",label:{zh:"洽谈椅",en:"Discussion chair"},estimatedFields:["x","y","width","depth","height","rotationDeg"]},{id:"back-chair-se",kind:"furniture",model:"chair",x:1.72,y:1.44,width:.4,depth:.4,rotationDeg:-45,height:.95,elevation:0,facing:"north",label:{zh:"洽谈椅",en:"Discussion chair"},estimatedFields:["x","y","width","depth","height","rotationDeg"]},{id:"front-chair-nw",kind:"furniture",model:"chair",x:2.24,y:2.67,width:.4,depth:.4,rotationDeg:-45,height:.95,elevation:0,facing:"south",label:{zh:"洽谈椅",en:"Discussion chair"},estimatedFields:["x","y","width","depth","height","rotationDeg"]},{id:"front-chair-ne",kind:"furniture",model:"chair",x:3,y:2.67,width:.4,depth:.4,rotationDeg:45,height:.95,elevation:0,facing:"south",label:{zh:"洽谈椅",en:"Discussion chair"},estimatedFields:["x","y","width","depth","height","rotationDeg"]},{id:"front-chair-sw",kind:"furniture",model:"chair",x:2.24,y:3.43,width:.4,depth:.4,rotationDeg:45,height:.95,elevation:0,facing:"north",label:{zh:"洽谈椅",en:"Discussion chair"},estimatedFields:["x","y","width","depth","height","rotationDeg"]},{id:"front-chair-se",kind:"furniture",model:"chair",x:3,y:3.43,width:.4,depth:.4,rotationDeg:-45,height:.95,elevation:0,facing:"north",label:{zh:"洽谈椅",en:"Discussion chair"},estimatedFields:["x","y","width","depth","height","rotationDeg"]}],title:{zh:"迪拜海运展",en:"Dubai sea freight booth"}},He=new ze,de=new z;class ft extends Dt{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new qe(e,3)),this.setAttribute("uv",new qe(t,2))}applyMatrix4(e){const t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=new Be(t,6,1);return this.setAttribute("instanceStart",new K(i,3,0)),this.setAttribute("instanceEnd",new K(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=new Be(t,6,1);return this.setAttribute("instanceColorStart",new K(i,3,0)),this.setAttribute("instanceColorEnd",new K(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new Bt(e.geometry)),this}fromLineSegments(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ze);const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),He.setFromBufferAttribute(t),this.boundingBox.union(He))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nt),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let n=0;for(let a=0,r=e.count;a<r;a++)de.fromBufferAttribute(e,a),n=Math.max(n,i.distanceToSquared(de)),de.fromBufferAttribute(t,a),n=Math.max(n,i.distanceToSquared(de));this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}ue.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Se(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};fe.line={uniforms:it.merge([ue.common,ue.fog,ue.line]),vertexShader:`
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
		`};class me extends Ct{constructor(e){super({type:"LineMaterial",uniforms:it.clone(fe.line.uniforms),vertexShader:fe.line.vertexShader,fragmentShader:fe.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const _e=new re,Ve=new z,$e=new z,E=new re,A=new re,I=new re,ke=new z,Pe=new Tt,L=new Ut,Xe=new z,ce=new ze,he=new nt,R=new re;let W,X;function Ye(s,e,t){return R.set(0,0,-e,1).applyMatrix4(s.projectionMatrix),R.multiplyScalar(1/R.w),R.x=X/t.width,R.y=X/t.height,R.applyMatrix4(s.projectionMatrixInverse),R.multiplyScalar(1/R.w),Math.abs(Math.max(R.x,R.y))}function hn(s,e){const t=s.matrixWorld,i=s.geometry,n=i.attributes.instanceStart,a=i.attributes.instanceEnd,r=Math.min(i.instanceCount,n.count);for(let o=0,l=r;o<l;o++){L.start.fromBufferAttribute(n,o),L.end.fromBufferAttribute(a,o),L.applyMatrix4(t);const c=new z,d=new z;W.distanceSqToSegment(L.start,L.end,d,c),d.distanceTo(c)<X*.5&&e.push({point:d,pointOnLine:c,distance:W.origin.distanceTo(d),object:s,face:null,faceIndex:o,uv:null,uv1:null})}}function fn(s,e,t){const i=e.projectionMatrix,a=s.material.resolution,r=s.matrixWorld,o=s.geometry,l=o.attributes.instanceStart,c=o.attributes.instanceEnd,d=Math.min(o.instanceCount,l.count),h=-e.near;W.at(1,I),I.w=1,I.applyMatrix4(e.matrixWorldInverse),I.applyMatrix4(i),I.multiplyScalar(1/I.w),I.x*=a.x/2,I.y*=a.y/2,I.z=0,ke.copy(I),Pe.multiplyMatrices(e.matrixWorldInverse,r);for(let f=0,g=d;f<g;f++){if(E.fromBufferAttribute(l,f),A.fromBufferAttribute(c,f),E.w=1,A.w=1,E.applyMatrix4(Pe),A.applyMatrix4(Pe),E.z>h&&A.z>h)continue;if(E.z>h){const x=E.z-A.z,m=(E.z-h)/x;E.lerp(A,m)}else if(A.z>h){const x=A.z-E.z,m=(A.z-h)/x;A.lerp(E,m)}E.applyMatrix4(i),A.applyMatrix4(i),E.multiplyScalar(1/E.w),A.multiplyScalar(1/A.w),E.x*=a.x/2,E.y*=a.y/2,A.x*=a.x/2,A.y*=a.y/2,L.start.copy(E),L.start.z=0,L.end.copy(A),L.end.z=0;const S=L.closestPointToPointParameter(ke,!0);L.at(S,Xe);const u=ve.lerp(E.z,A.z,S),y=u>=-1&&u<=1,b=ke.distanceTo(Xe)<X*.5;if(y&&b){L.start.fromBufferAttribute(l,f),L.end.fromBufferAttribute(c,f),L.start.applyMatrix4(r),L.end.applyMatrix4(r);const x=new z,m=new z;W.distanceSqToSegment(L.start,L.end,m,x),t.push({point:m,pointOnLine:x,distance:W.origin.distanceTo(m),object:s,face:null,faceIndex:f,uv:null,uv1:null})}}}class un extends xe{constructor(e=new ft,t=new me({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,t=e.attributes.instanceStart,i=e.attributes.instanceEnd,n=new Float32Array(2*t.count);for(let r=0,o=0,l=t.count;r<l;r++,o+=2)Ve.fromBufferAttribute(t,r),$e.fromBufferAttribute(i,r),n[o]=o===0?0:n[o-1],n[o+1]=n[o]+Ve.distanceTo($e);const a=new Be(n,2,1);return e.setAttribute("instanceDistanceStart",new K(a,1,0)),e.setAttribute("instanceDistanceEnd",new K(a,1,1)),this}raycast(e,t){const i=this.material.worldUnits,n=e.camera;n===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const a=e.params.Line2!==void 0&&e.params.Line2.threshold||0;W=e.ray;const r=this.matrixWorld,o=this.geometry,l=this.material;X=l.linewidth+a,o.boundingSphere===null&&o.computeBoundingSphere(),he.copy(o.boundingSphere).applyMatrix4(r);let c;if(i)c=X*.5;else{const h=Math.max(n.near,he.distanceToPoint(W.origin));c=Ye(n,h,l.resolution)}if(he.radius+=c,W.intersectsSphere(he)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),ce.copy(o.boundingBox).applyMatrix4(r);let d;if(i)d=X*.5;else{const h=Math.max(n.near,ce.distanceToPoint(W.origin));d=Ye(n,h,l.resolution)}ce.expandByScalar(d),W.intersectsBox(ce)!==!1&&(i?hn(this,t):fn(this,n,t))}onBeforeRender(e){const t=this.material.uniforms;t&&t.resolution&&(e.getViewport(_e),this.material.uniforms.resolution.value.set(_e.z,_e.w))}}class ut extends ft{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(e){const t=e.length-3,i=new Float32Array(2*t);for(let n=0;n<t;n+=3)i[2*n]=e[n],i[2*n+1]=e[n+1],i[2*n+2]=e[n+2],i[2*n+3]=e[n+3],i[2*n+4]=e[n+4],i[2*n+5]=e[n+5];return super.setPositions(i),this}setColors(e){const t=e.length-3,i=new Float32Array(2*t);for(let n=0;n<t;n+=3)i[2*n]=e[n],i[2*n+1]=e[n+1],i[2*n+2]=e[n+2],i[2*n+3]=e[n+3],i[2*n+4]=e[n+4],i[2*n+5]=e[n+5];return super.setColors(i),this}setFromPoints(e){const t=e.length-1,i=new Float32Array(6*t);for(let n=0;n<t;n++)i[6*n]=e[n].x,i[6*n+1]=e[n].y,i[6*n+2]=e[n].z||0,i[6*n+3]=e[n+1].x,i[6*n+4]=e[n+1].y,i[6*n+5]=e[n+1].z||0;return super.setPositions(i),this}fromLine(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}}class Je extends un{constructor(e=new ut,t=new me({color:Math.random()*16777215})){super(e,t),this.isLine2=!0,this.type="Line2"}}const Ce=[["back-a","rear-screen-left","display"],["back-b","rear-screen-right","display"],["left-ifp","left-display","display"],["right-ifp","right-display","display"],["left-cabinet","left-cabinet","counter"],["right-cabinet","right-cabinet","counter"],["podium","podium","podium"]];function pt(s){if(s?.id!=="dubai-sea-2026"||s.unit!=="m")return null;const{booth:e}=s;if(e.openSides.length!==1||e.openSides[0]!=="south")return null;const t=new Map(s.items.map(d=>[d.id,d])),i=t.get("entry-fascia");if(i?.model!=="fascia"||Ce.some(([,d,h])=>t.get(d)?.model!==h))return null;const n=Le.width/e.width,a=Le.height/e.height,r=Le.depth/e.depth,o=Ft(It),l=new Map(o.map(d=>[d.id,d]));for(const[d,h]of Ce){const f=t.get(h),g=l.get(d),w=g.wall==="left"||g.wall==="right"||g.kind==="cabinet";Object.assign(g,{x:(f.x+f.width/2-e.width/2)*n,z:(f.y+f.depth/2-e.depth/2)*r,bottom:f.elevation*a,height:f.height*a,width:w?f.depth*r:f.width*n,depth:w?f.width*n:f.depth*r})}for(const d of["left","right"])l.get(`${d}-hatch`).z=l.get(`${d}-cabinet`).z;const c=l.get("cpl50");return c.x=(i.x+i.width-e.width/2)*n-c.width/2,c.z=(i.y+i.depth-e.depth/2)*r,Rt(o),l.get("hole-cpl50").z=c.z,{reference:o,byId:l,plan:t,sx:n,sy:a,sz:r}}function Ln(s){const e=pt(s);if(!e)return[];const{byId:t,sx:i,sy:n,sz:a}=e;return["left-small-a","left-small-b","wp55-a","wp55-b","cpl50"].map(r=>{const o=t.get(r);return{id:r,assetId:o.assetId,name:o.name,wall:o.wall,position:[o.x/i,(o.bottom+o.height/2)/n,o.z/a],widthMm:o.width,heightMm:o.height,depthMm:o.depth}})}function pn(s){const e=pt(s);if(!e)return null;const{reference:t,byId:i,plan:n,sx:a,sy:r,sz:o}=e;return{routes:Ot(t).map(c=>{const d=i.get(c.source),h=i.get(c.target),f=Ce.find(([u,,y])=>u===d.id&&y==="display"),g={lan:"LAN / PoE",power:"电源"}[c.type]||ne[c.type].label,w=c.segments.map((u,y)=>{const b=u.points.map(([x,m,O])=>[x/a,m/r,O/o]);if(f&&y===0){const x=i.get(`hole-${d.id}`),m=u.points[0][0]-x.x,O=d.wall==="back",te=O?(x.x-d.x+m)/a:0,F=O?0:(x.z-d.z+m)/o,V=(n.get(f[1]).rotationDeg||0)*Math.PI/180;b[0]=[d.x/a+te*Math.cos(V)-F*Math.sin(V),b[0][1],d.z/o+te*Math.sin(V)+F*Math.cos(V)]}return{...u,points:b}}),S=u=>u.kind==="ldp"?u.name+" · 历史预留":u.name;return{...c,historicalReserve:d.kind==="ldp"||h.kind==="ldp",sourceLabel:S(d),sourcePort:g,targetLabel:S(h),targetPort:g,segments:w}})}}function mn(s){const e=document.createElement("canvas");e.width=e.height=80;const t=e.getContext("2d"),i=s==="A"?70:10;t.fillStyle="#18373a",t.strokeStyle="white",t.lineWidth=5,t.lineJoin="round",t.beginPath(),t.moveTo(30,48),t.lineTo(i,73),t.lineTo(50,48),t.stroke(),t.fill(),t.beginPath(),t.arc(40,32,25,0,Math.PI*2),t.fill(),t.stroke(),t.fillStyle="white",t.font="bold 34px system-ui, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(s,40,32);const n=new Fe(e);return n.colorSpace=Ie,new st({map:n,sizeAttenuation:!1,depthTest:!1,depthWrite:!1,toneMapped:!1})}function gn(s,e){const t=new Q;t.name=s.id,t.userData={routeId:s.id,type:s.type};const i=ne[s.type];for(const r of s.segments){const o=new ut().setPositions(r.points.flat()),l={dashed:r.hidden,dashSize:.065,gapSize:.035,depthTest:!1,depthWrite:!1,transparent:!0,toneMapped:!1};if(i.outline){const d=new Je(o,new me({...l,color:"#514b26",linewidth:4.4}));d.computeLineDistances(),d.renderOrder=30,t.add(d)}const c=new Je(o,new me({...l,color:i.color,linewidth:2.6}));c.computeLineDistances(),c.renderOrder=31,t.add(c)}const n=new Q;n.name="endpoints";const a=[s.segments[0].points[0],s.segments.at(-1).points.at(-1)];return["A","B"].forEach((r,o)=>{const l=new at(e[o]);l.name=r,l.position.fromArray(a[o]),l.center.set((o?10:70)/80,7/80),l.scale.set(.04,.04,1),l.renderOrder=40,n.add(l)}),n.visible=!1,t.add(n),t}function wn(s,e){const t=u=>document.querySelector(u),i=t("#wiring-controls"),n=t("#wiring-panel"),a=t("#wiring-type"),r=t("#wiring-route"),o=document.createElement("button");o.type="button",o.id="wiring-toggle",o.className="wiring-toggle",o.setAttribute("aria-controls",n.id),o.setAttribute("aria-pressed","false"),i.append(o);const l=new Q;l.name="sea-freight-wiring",l.visible=!1,s.add(l);const c=["A","B"].map(mn);let d=[],h=[];function f(){const u=d.find(m=>m.id===r.value);n.hidden=!l.visible,o.setAttribute("aria-pressed",String(l.visible)),o.setAttribute("aria-expanded",String(l.visible)),t("#wiring-endpoints").hidden=!u,u&&(t("#wiring-source").textContent=le(u.sourceLabel)+" · "+_(u.sourcePort),t("#wiring-target").textContent=le(u.targetLabel)+" · "+_(u.targetPort));const y=u?[u]:h,b=new Set(y.map(m=>m.id));for(const m of l.children)m.visible=b.has(m.name),m.getObjectByName("endpoints").visible=m.name===u?.id;const x=y.flatMap(m=>m.segments);n.querySelector(".wiring-solid").hidden=!x.some(m=>!m.hidden),n.querySelector(".wiring-dashed").hidden=!x.some(m=>m.hidden),e()}function g(){const u=r.value;h=d.filter(b=>!a.value||b.type===a.value);const y=h.map(b=>new Option(le(b.sourceLabel)+" → "+le(b.targetLabel)+" · "+_(ne[b.type].name),b.id));r.replaceChildren(new Option(_("全部线路")+" ("+h.length+")",""),...y),h.some(b=>b.id===u)&&(r.value=u),f()}function w(){o.textContent=_("走线");const u=a.value,y=[...new Set(d.map(b=>b.type))].map(b=>new Option(_(ne[b].name),b));a.replaceChildren(new Option(_("全部"),""),...y),a.value=u,g()}function S(){const u=new Set;l.traverse(y=>{y.isLine2&&(u.add(y.geometry),y.material.dispose())});for(const y of u)y.dispose();l.clear()}return o.addEventListener("click",()=>{l.visible=!l.visible&&d.length>0,f()}),a.addEventListener("change",g),r.addEventListener("change",f),{setScene(u){S(),d=pn(u)?.routes||[],i.hidden=!d.length,l.visible=!1,a.value=r.value="";for(const y of d)l.add(gn(y,c));w()},localize:w,exportCanvas(u){if(!l.visible)return u;const y=h.find(Ae=>Ae.id===r.value),b=y?_(ne[y.type].name):a.selectedOptions[0].text+" ("+h.length+")",x=[_("走线")+" · "+b];y&&x.push("A   "+t("#wiring-source").textContent,"B   "+t("#wiring-target").textContent),x.push(t("#wiring-reference").textContent);const m=document.createElement("canvas"),O=Math.max(14,Math.round(u.width/78)),te=Math.ceil(O*1.5);m.width=u.width,m.height=u.height+x.length*te+O;const F=m.getContext("2d");F.fillStyle="white",F.fillRect(0,u.height,m.width,m.height-u.height),F.drawImage(u,0,0);const V=document.documentElement.dir==="rtl";return F.direction=V?"rtl":"ltr",F.textAlign="start",F.textBaseline="middle",F.fillStyle="#18373a",x.forEach((Ae,je)=>{F.font=(je===0?"600 ":"")+O+"px system-ui, sans-serif",F.fillText(Ae,V?m.width-O:O,u.height+O/2+(je+.5)*te,m.width-2*O)}),m},dispose(){S();for(const u of c)u.map.dispose(),u.dispose();l.removeFromParent()}}}const p=s=>document.querySelector(s),B=p("#scene"),mt=[...document.querySelectorAll("[data-view]")],U=new Nt;U.background=new Wt("#e8eeec");const k=new jt(36,1,.01,150),T=new ot(16775405,1.5);T.castShadow=!0;T.shadow.mapSize.set(1024,1024);T.shadow.intensity=.38;T.shadow.radius=3.5;T.shadow.bias=-25e-5;const H=new xe(new et(1,1),new qt({opacity:.11,depthWrite:!1}));H.rotation.x=-Math.PI/2;H.receiveShadow=!0;const Re=new ot(15792127,.75);Re.position.set(2,1.8,3);const gt=new Gt(16776698,12700102,1.5);U.add(gt,T,Re,H);const yn=zt(document),N=new ze,pe=new z;let M,C,P,ae,v=Ee,ge,j,Y,$=0,G=!1,q="overview",we,D=1,Ue="",ie=null,oe="";const Te=new Q;U.add(Te);function wt(s){const e=p("#language").value;return s.label?.[e]||s.label?.en||s.label?.zh||s.id}function bn(){for(const s of[...Te.children])s.material.map.dispose(),s.material.dispose(),s.removeFromParent();for(const s of v.items.filter(e=>e.kind==="zone")){const e=wt(s),t=document.createElement("canvas"),i=t.getContext("2d");i.font="600 40px system-ui,sans-serif",t.width=Math.ceil(i.measureText(e).width)+28,t.height=62,i.fillStyle="#f4f8f4",i.fillRect(0,0,t.width,t.height),i.fillStyle="#294944",i.font="600 40px system-ui,sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(e,t.width/2,t.height/2);const n=new Fe(t);n.colorSpace=Ie;const a=new at(new st({map:n,depthWrite:!1})),r=Math.min(s.width*.85,v.booth.width*.26);a.scale.set(r,r*t.height/t.width,1),a.position.set(s.x+s.width/2-v.booth.width/2,s.elevation+s.height+a.scale.y*.65,s.y+s.depth/2-v.booth.depth/2),Te.add(a)}}function yt(){yn();const s=p("#language").value;p("#plan-link").href="../?lang="+s,p("#scene-title").textContent=v.title?.[s]||v.title?.en||v.title?.zh||v.id,document.title=p("#scene-title").textContent+" · "+_("展位 3D");const e=new Intl.NumberFormat(s,{maximumFractionDigits:2});p("#size").textContent=[v.booth.width,v.booth.depth].map(i=>e.format(i)).join(" × ")+" m";const t=v.items.some(i=>i.estimatedFields?.length)||v.booth.estimatedFields?.length;p("#height-note").textContent=t?_("部分位置或高度为示意值。"):"",We(),P&&(bn(),Z()),matchMedia("(pointer:coarse)").matches&&(p("#help").textContent=_("单指旋转 · 双指缩放")),Ue&&(p("#file-status").textContent=_(Ue)),p("#renderer-status").hidden||(p("#renderer-status").textContent=_(bt))}const bt="当前浏览器无法创建 WebGL 场景。请开启浏览器硬件加速后重新打开。";Mt(()=>{yt(),ae?.localize()});function J(s){Ue=s,p("#file-status").textContent=s?_(s):"",p("#file-status").hidden=!s}function vn(){we=void 0,!(!M||!P||M.getContext().isContextLost())&&(M.render(U,k),B.dataset.ready="true")}function Z(){we===void 0&&(we=requestAnimationFrame(vn))}const ye={south:[0,0,1],east:[1,0,0],north:[0,0,-1],west:[-1,0,0]};function be(s,e=!0){q=s,mt.forEach(a=>a.setAttribute("aria-pressed",String(a.dataset.view===q)));const t=new z(...ye[v.booth.openSides[0]||"south"]),i=new z(t.z,0,-t.x);for(const a of P.children){const{role:r,boundarySide:o}=a.userData,l=ye[o],c=l&&(t.dot(new z(...l))>.9||i.dot(new z(...l))>.9);r==="fascia"&&(a.visible=q==="entrance"),r==="wall"&&(a.scale.y=c&&q==="overview"?.13:1)}let n;q==="top"?n=new z(0,1,1e-4):q==="overview"?n=t.multiplyScalar(1.05).addScaledVector(i,.7).setY(1.13):n=t.setY(.065),e?Ne(n.normalize()):Z(),B.dataset.activeView=q}function Ne(s){const e=new z().crossVectors(k.up,s).normalize(),t=new z().crossVectors(s,e),i=Math.tan(ve.degToRad(k.fov/2)),n=i*k.aspect;let a=0;for(const r of[N.min.x,N.max.x])for(const o of[N.min.y,N.max.y])for(const l of[N.min.z,N.max.z]){const c=new z(r,o,l).sub(pe);a=Math.max(a,c.dot(s)+1.08*Math.max(Math.abs(c.dot(e))/n,Math.abs(c.dot(t))/i))}C.target.copy(pe),k.position.copy(pe).addScaledVector(s,a),k.near=Math.min(D*.005,a*.01),k.far=Math.max(a*5,D*50),C.minDistance=D*.11,C.maxDistance=Math.max(D*12,a*3),k.updateProjectionMatrix(),C.update(),Z()}function vt(){return k.position.clone().sub(C.target).normalize()}function Qe(){if(!M)return;const s=B.clientWidth,e=B.clientHeight;!s||!e||(M.setSize(s,e,!1),k.aspect=s/e,k.updateProjectionMatrix(),P&&Ne(vt()))}function xt(s){U.remove(P),P=s?j:ge,U.add(P),Y&&(Y.rig.visible=s),U.environment=s?Y.environment:null,U.environmentIntensity=s?.29:1,U.background.set(s?"#959693":"#e8eeec"),gt.intensity=s?.63:1.5,Re.intensity=s?.42:.75,T.intensity=s?2.12:1.5,T.position.set(-.62,s?1.75:3.55,s?.94:.75).multiplyScalar(D),T.shadow.intensity=s?.83:.38,H.material.opacity=s?.2:.11,p("#quality-high").setAttribute("aria-pressed",String(s)),B.dataset.quality=s?"high":"standard",s||(oe=""),We(),B.dataset.ready="false",be(q,!1)}function Oe(s){const e=new URL(location.href);s?e.searchParams.set("quality","high"):e.searchParams.delete("quality"),history.replaceState(history.state,"",e)}async function Ze(s){if(v!==Ee)return;const e=++$;let t;G=s&&!j,p("#export-png").disabled=G,p("#quality-high").setAttribute("aria-busy",String(G)),J(G?"正在加载高保真展位…":"");try{if(G){const{furnishShowBooth:i,createShowLighting:n}=await Zt(async()=>{const{furnishShowBooth:a,createShowLighting:r}=await import("./dubai-show-DJ_z0ZcC.js");return{furnishShowBooth:a,createShowLighting:r}},__vite__mapDeps([0,1,2,3]),import.meta.url);if(e!==$||(t=ht(v),await i(t,v,Z),e!==$))return;Y||(Y=n(M),U.add(Y.rig)),j=t,t=null}xt(s),Oe(s),J("")}catch(i){e===$&&(console.error(i),Oe(!1),J("高保真展位加载失败，可重新点击高保真。"))}finally{t&&se(t),e===$&&(G=!1,p("#export-png").disabled=!1,p("#quality-high").setAttribute("aria-busy","false"))}}function St(s){const e=ht(s);++$,G=!1,p("#export-png").disabled=!1,p("#quality-high").setAttribute("aria-busy","false"),P&&(U.remove(P),se(ge),j&&se(j),j=null,Oe(!1)),v=s,ie=null,ge=P=e,p("#quality-high").hidden=v!==Ee,xt(!1),N.setFromObject(P),N.getCenter(pe),D=Math.max(...N.getSize(new z).toArray());const t=N.min.y;H.position.y=t-.001,H.scale.setScalar(D*25),T.position.set(-D*.62,D*3.55,D*.75);const i=T.shadow.camera;i.left=i.bottom=-D,i.right=i.top=D,i.near=D*.05,i.far=D*7,i.updateProjectionMatrix(),T.shadow.normalBias=D*5e-4,B.dataset.ready="false",B.dataset.sceneId=v.id,ae.setScene(v),yt(),J(""),be("overview")}function xn(s){const e=n=>Number.isFinite(n)&&n>0,t=s?.booth?.openSides,i=n=>n===void 0||Array.isArray(n)&&n.length>=3&&n.every(a=>Array.isArray(a)&&a.length===2&&a.every(Number.isFinite));return s?.version===1&&s.unit==="m"&&typeof s.id=="string"&&s.id.length>0&&e(s.booth?.width)&&e(s.booth?.depth)&&e(s.booth?.height)&&Array.isArray(t)&&t.every(n=>Object.hasOwn(ye,n))&&Array.isArray(s.items)&&s.items.every(n=>n&&typeof n.id=="string"&&["table","chair","display","counter","podium","wall","zone","fascia","block"].includes(n.model)&&Number.isFinite(n.x)&&Number.isFinite(n.y)&&Number.isFinite(n.elevation)&&e(n.width)&&e(n.depth)&&e(n.height)&&(n.rotationDeg===void 0||Number.isFinite(n.rotationDeg))&&(n.facing===void 0||Object.hasOwn(ye,n.facing))&&i(n.polygon)&&i(n.frontProfile))}let De=0;p("#open-scene").addEventListener("click",()=>p("#scene-file").click());p("#scene-file").addEventListener("change",async s=>{const e=s.target.files[0];if(s.target.value="",!e)return;const t=++De;try{const i=JSON.parse((await e.text()).replace(/^\uFEFF/,""));if(t!==De)return;if(!xn(i))throw new Error("Invalid scene");St(i)}catch{t===De&&J("无法打开方案，请选择由展位生成器导出的 3D JSON。")}});async function Sn(){const s=p("#export-png");s.disabled=!0;try{const e=M.getPixelRatio(),t=M.getSize(new Se);let i;try{M.setPixelRatio(Math.min(3,Math.max(e,1920/Math.max(t.x,t.y)))),M.render(U,k);const l=ae.exportCanvas(B);i=new Promise(c=>l.toBlob(c,"image/png"))}finally{M.setPixelRatio(e),Z()}const n=await i;if(!n)throw new Error("No image");const a=document.createElement("a"),r=URL.createObjectURL(n);a.href=r;const o=P===j?"3d-high-":"3d-";a.download=v.id.replace(/[^a-zA-Z0-9_-]/g,"-")+"-"+o+q+".png",a.click(),setTimeout(()=>URL.revokeObjectURL(r),1500),J("")}catch{J("图片导出失败，请重试。")}finally{s.disabled=!1}}function Ke(s){const e=k.position.clone().sub(C.target),t=ve.clamp(e.length()*s,C.minDistance,C.maxDistance);k.position.copy(C.target).addScaledVector(e.normalize(),t),C.update()}let ee;function We(){const s=ie?wt(ie):_("点击物件查看名称");p("#picked-name").textContent=ie&&oe?s+" · "+oe:s}function zn(s){if(!ee||s.pointerId!==ee.id||Math.hypot(s.clientX-ee.x,s.clientY-ee.y)>5)return;const e=B.getBoundingClientRect(),t=new Se(2*(s.clientX-e.left)/e.width-1,1-2*(s.clientY-e.top)/e.height),i=new Yt;i.setFromCamera(t,k);let a=i.intersectObjects(P.children,!0).find(({object:r})=>{for(let o=r;o!==P;o=o.parent)if(!o.visible)return!1;return!0})?.object;for(oe="";a&&a.parent!==P;)a.userData.productFamily&&(oe=a.userData.productFamily),a=a.parent;ie=v.items.find(r=>r.id===a?.userData.itemId),We()}function Mn(){try{M=new Ht({canvas:B,antialias:!0})}catch{p("#renderer-status").hidden=!1,p("#renderer-status").textContent=_(bt),p(".toolbar").querySelectorAll("button").forEach(e=>{e.disabled=!0}),p("#open-scene").disabled=!0;return}M.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),M.shadowMap.enabled=!0,M.shadowMap.type=Vt,M.toneMapping=$t,M.toneMappingExposure=.97,C=new Xt(k,B),ae=wn(U,Z),C.maxPolarAngle=Math.PI/2,C.addEventListener("change",Z),B.addEventListener("pointerdown",e=>{ee=e.isPrimary&&e.button===0?{id:e.pointerId,x:e.clientX,y:e.clientY}:null}),B.addEventListener("pointerup",zn),B.addEventListener("pointercancel",()=>{ee=null}),Qe(),St(Ee),p("#quality-high").addEventListener("click",()=>Ze(!G&&P!==j)),new URL(location.href).searchParams.get("quality")==="high"&&(be("entrance"),Ze(!0));const s=new ResizeObserver(Qe);s.observe(p("#stage")),mt.forEach(e=>e.addEventListener("click",()=>be(e.dataset.view))),p("#fit-view").addEventListener("click",()=>Ne(vt())),p("#zoom-in").addEventListener("click",()=>Ke(.83)),p("#zoom-out").addEventListener("click",()=>Ke(1.2)),p("#export-png").addEventListener("click",Sn),window.addEventListener("pagehide",e=>{e.persisted||(s.disconnect(),cancelAnimationFrame(we),C.dispose(),ae.dispose(),++$,se(ge),j&&se(j),Y?.dispose(),H.geometry.dispose(),H.material.dispose(),T.shadow.dispose(),M.dispose())})}Mn();export{Zt as _,Ln as g};
