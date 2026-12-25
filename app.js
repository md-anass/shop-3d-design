import {layout,build,merge,textures,MATS,DEF,DOORW,treads,cams,eye} from './scene.js';
import {check,HFOV} from './cctv.js';
const $=i=>document.getElementById(i),KEY='crockery-naksha-4';
const S={...DEF,names:false},LIM={w:[15,30],d:[20,50],h:[10,16]};
const take=o=>{for(const k in S)if(o&&typeof o[k]===typeof S[k])S[k]=LIM[k]?Math.min(LIM[k][1],Math.max(LIM[k][0],o[k])):o[k]};
const mats=()=>{S.racks=S.racks===1?1:2;const n=S.island?S.racks:0;for(const b of $('count').children){b.setAttribute('aria-pressed',+b.dataset.n===n);b.disabled=b.dataset.n==='2'&&S.w<18}document.querySelector('[data-v=sofa]').hidden=!layout(S).some(i=>i.id==='sofa');if(S.rack!=='iron')S.rack='wood';for(const b of $('mat').children){b.setAttribute('aria-pressed',b.dataset.m===S.rack);b.disabled=!S.island}};
try{take(JSON.parse(localStorage.getItem(KEY)))}catch(e){}
const ft=n=>{let f=Math.floor(n+1e-6),i=Math.round((n-f)*12);if(i===12){f++;i=0}return i?f+"' "+i+'"':f+"'"};

/* stills */
const PICS=[['bahar','Bahar se'],['andar','Gate se andar'],['seerhi','Seerhi se'],['kona','Daayan kona'],['counter','Counter'],['sofa','Baithne ki jagah'],['beech','Double rack, lakri'],['loha','Double rack, loha'],['rack','Daayan rack'],['baayan','Baayan rack'],['wapis','Andar se bahar'],['upar','Upar se'],...cams(DEF).map(c=>['cam'+c.n,'Camera '+c.n+', '+c.name])];
$('thumbs').innerHTML=PICS.map(([i,n],q)=>`<button data-p="${i}" aria-pressed="${!q}"><img src="img/${i}.jpg" alt="" loading="lazy">${n}</button>`).join('');
$('thumbs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$('big').src=`img/${b.dataset.p}.jpg`;$('big').alt=b.textContent;for(const c of $('thumbs').children)c.setAttribute('aria-pressed',c===b)});

{const b=$('big'),off=()=>{$('shot').hidden=$('thumbs').hidden=true;$('thumbs').style.display='none'};b.complete&&!b.naturalWidth?off():b.addEventListener('error',off,{once:true})}

/* 2D plan */
function plan(L){
  const {w:W,d:D}=S,y=f=>D-f,o=[],T=(x,yy,s,z=.72,r=0,a='middle')=>o.push(`<text x="${x}" y="${yy}" font-size="${z}" text-anchor="${a}" dominant-baseline="central"${r?` transform="rotate(${r} ${x} ${yy})"`:''}>${s}</text>`),
  R=(x,yy,w,h,fill,ex='')=>o.push(`<rect x="${x}" y="${yy}" width="${w}" height="${h}" fill="${fill}" ${ex}/>`),l=(a,b,c,d,ex='')=>o.push(`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="var(--ink)" stroke-width=".05" ${ex}/>`),B='stroke="var(--ink)" stroke-width=".06"';
  R(0,0,W,D,'var(--floor)');R(-.6,-.6,W+1.2,.6,'var(--wall)');R(-.6,0,.6,D+.3,'var(--wall)');
  if(S.door){R(W,0,.6,D-5.5,'var(--wall)');R(W,D-2.1,.6,2.4,'var(--wall)');T(W+.32,D-3.8,'Side darwaza',.5,90)}else R(W,0,.6,D+.3,'var(--wall)');
  for(const i of L){if(i.id==='counter')o.push(`<path d="M${i.x} 3a1.9 1.9 0 0 0 1.9 1.9H${i.x+i.w}V3.4H${i.x+1.9}V3z" fill="var(--glass)" ${B}/>`);else R(i.x,y(i.f+i.d),i.w,i.d,`var(--${i.c})`,B);const cx=i.x+i.w/2,cy=y(i.f+i.d/2);
    if(i.id==='stairs'){const N=treads(S),r=(W-3)/N;for(let n=0;n<N;n++)l(3+n*r,0,3+n*r,3);R(3.4,.35,6.6,1,'var(--steel)');T(6.7,.85,'Seerhi upar →');T(1.5,1.5,'Landing',.68);R(W/2+1.2,1.4,W/2-1.4,1.2,'var(--steel)');T(W*.75+.5,2.05,'Staff ki jagah',.7);for(let n=0;n<3;n++)R(0,3+n*.75,2.6,.75,'var(--steel)','stroke="var(--ink)" stroke-width=".05"')}
    else if(i.id==='steps'){T(i.x+.62,cy,'Display step',.68,90)}
    else if(i.id==='cubes'){for(let n=1;n<3;n++)l(0,y(i.f+i.d*n/3),.3,y(i.f+i.d*n/3));T(cx+.12,cy,i.name,.7,90)}
    else if(i.id==='sofa'){T(1.32,cy,'Bench',.62,90);const c=(x,yy,r,k)=>o.push(`<circle cx="${x}" cy="${yy}" r="${r}" fill="var(--${k})" ${B}/>`);c(3.05,cy,.55,'glass');if(W>=18){c(4.65,cy-1.35,.6,'seat');c(4.65,cy+1.35,.6,'seat')}T(3.1,cy+2.7,'Baithak',.62)}
    else if(/^t\d/.test(i.id))T(cx,cy,'Table',.62);else if(i.id==='kit'&&S.seat)T(.48,cy,'Upar shelf',.62,90);else T(cx,cy,i.name,.72,i.w>i.d?0:90)}
  const dx=W/2-DOORW/2,g=(W-DOORW)/2,h=DOORW/2;R(0,D,dx,.3,'var(--glass)',B);R(dx+DOORW,D,g,.3,'var(--glass)',B);T(g/2,D+.95,'Sheesha '+ft(g),.7);T(W-g/2,D+.95,'Sheesha '+ft(g),.7);T(W/2,D+.95,'Sheeshay ka gate',.62);
  o.push(`<path d="M${dx} ${D}v-${h}a${h} ${h} 0 0 1 ${h} ${h}M${dx+DOORW} ${D}v-${h}a${h} ${h} 0 0 0 -${h} ${h}" fill="none" stroke="var(--red)" stroke-width=".09"/>`);
  R(0,D+.3,W,3.2,'none',B);T(1,D+2.5,"Thara 3'",.72,0,'start');for(let n=0;n<3;n++)R(W/2-3.2,D+3.5+n*.7,6.4,.7,'none',B);
  l(0,-1.4,W,-1.4);l(0,-1.65,0,-1.15);l(W,-1.65,W,-1.15);T(W/2,-2.05,ft(W),.95);l(-2.9,0,-2.9,D);l(-3.15,0,-2.65,0);l(-3.15,D,-2.65,D);T(-3.6,D/2,ft(D),.95,-90);
  /* wall-by-wall measurements */
  const by=Object.fromEntries(L.map(i=>[i.id,i])),chain=(x,a)=>{a=a.filter((v,n)=>!n||v-a[n-1]>.05);l(x,a[0],x,a[a.length-1]);a.forEach((v,n)=>{l(x-.2,v,x+.2,v);if(n&&v-a[n-1]>.55)T(x+(x<0?-.45:.45),(v+a[n-1])/2,ft(v-a[n-1]),.58,x<0?-90:90)})};
  chain(-1.1,[0,3,5.25,y(by.cubes.f+by.cubes.d),y(by.cubes.f),y(1.25),D]);chain(W+1.1,[0,3,4.9,y(by.rack.f+by.rack.d),y(by.rack.f),D]);
  const hd=(a,b,v)=>{o.push(`<path d="M${a+.1} ${v}H${b-.1}M${a+.45} ${v-.25}l-.35 .25l.35 .25M${b-.45} ${v-.25}l.35 .25l-.35 .25" fill="none" stroke="var(--red)" stroke-width=".08"/>`);T((a+b)/2,v-.55,ft(b-a),.75)};
  {const i1=by.island,i2=by.island2,last=i2||i1;if(last){const v=y(last.f+last.d*.72);if(i2)hd(i1.x+i1.w,i2.x,v);hd(last.x+last.w,W-3.2,v)}
  T(by.counter.x+by.counter.w/2+.4,5.55,'Lambai '+ft(by.counter.w),.55);}
  const is=L.find(i=>i.id==='island'),a0=1.25,a1=is?is.x:W-3.2,a=a1-a0,ay=is?y(is.f+is.d*.6):y(D*.36);
  o.push(`<path d="M${a0+.1} ${ay}H${a1-.1}M${a0+.5} ${ay-.3}l-.4 .3l.4 .3M${a1-.5} ${ay-.3}l.4 .3l-.4 .3" fill="none" stroke="var(--red)" stroke-width=".09"/>`);T((a0+a1)/2,ay-.7,ft(a),.9);
  $('plan').setAttribute('viewBox',`-4.3 -2.8 ${W+6.6} ${D+8.8}`);$('plan').innerHTML=o.join('');
  const two=L.some(i=>i.id==='island2');$('aisle').textContent=is?`${two?'Do double rack, har raste ki chaurai':'Ek double rack, dono taraf ka rasta'} ${ft(a)}${a<2.8?', yeh tang hai':''}. Gate se 4 ft khula hai aur peechay counter tak 3 ft 6 inch.`:`Beech mein ${ft(a)} khuli jagah hai.`;
  const ri=(S.h-2.3)/11/((W-3)/11),un=x=>2.3+(x-3)*ri-1.1;$('head').textContent=`Counter ke peechay chhat taqreeban ${ft(un(W/2+2))} se ${ft(un(W-1.5))} unchi hai. Cash wali jagah daayen taraf hai, jahan seedha khara hua ja sakta hai. Asli unchai naap lein.`;
}
function list(L){$('list').innerHTML=L.filter(i=>!/^t[123]$|^island2$/.test(i.id)).map(i=>`<button data-i="${i.id}"><b>${i.name}</b><i>${i.id==='t0'?L.filter(q=>/^t\d/.test(q.id)).length+' × ':i.id==='island'&&L.some(q=>q.id==='island2')?'2 × ':''}${ft(Math.max(i.w,i.d))} × ${ft(Math.min(i.w,i.d))}</i><small>${i.note}</small></button>`).join('')}

/* CCTV plan: shaded cells are seen by one camera, darker by two or more */
function cctv(L){const {w:W,d:D}=S,C=cams(S),r=check(S),o=[],z=i=>D-i.f-i.d;
  o.push(`<rect x="0" y="0" width="${W}" height="${D}" fill="var(--floor)" stroke="var(--wall)" stroke-width=".35"/>`);
  for(const [x,y,c] of r.cells)o.push(`<rect x="${x-.25}" y="${y-.25}" width=".51" height=".51" fill="${c.length?'#2fa39a':'#c9302c'}" opacity="${c.length>1?.55:c.length?.28:.9}"/>`);
  for(const i of L)if(i.id!=='back')o.push(`<rect x="${i.x}" y="${z(i)}" width="${i.w}" height="${i.d}" fill="var(--${i.id==='stairs'?'steel':'wood'})" stroke="var(--ink)" stroke-width=".05" opacity="${i.id==='stairs'?.45:1}"/>`);
  for(const c of C){const a=Math.atan2(c.to[2]-c.at[2],c.to[0]-c.at[0]),h=HFOV*Math.PI/360,q=2.6,p=t=>`${c.at[0]+q*Math.cos(t)} ${c.at[2]+q*Math.sin(t)}`;o.push(`<path d="M${c.at[0]} ${c.at[2]}L${p(a-h)}A${q} ${q} 0 0 1 ${p(a+h)}z" fill="#c9302c" opacity=".35"/><circle cx="${c.at[0]}" cy="${c.at[2]}" r=".72" fill="#c9302c"/><text x="${c.at[0]}" y="${c.at[2]+.05}" font-size="1" text-anchor="middle" dominant-baseline="central" style="fill:#fff">${c.n}</text>`)}
  $('camplan').setAttribute('viewBox',`-1.2 -1 ${W+2.4} ${D+5.4}`);$('camplan').innerHTML=o.join('');
  $('cover').textContent=`Andar ke 4 camera chalne phirne ki ${Math.floor(r.pct*100)}% jagah dekhte hain, aur ${Math.round(r.two*100)}% jagah ek se zyada camera mein aati hai (gehra rang). 2.8 mm lens ke hisaab se.`;
  $('camlist').innerHTML=C.map(c=>`<div><i>${c.n}</i><b>${c.name}, ${ft(c.at[1])} unchai par</b><span>${c.why}</span><button data-c="cam${c.n}">Is camera se dekhein</button></div>`).join('')}

/* live 3D */
let T3=null;
async function boot3(){
  const [THREE,{OrbitControls},{EffectComposer},{RenderPass},{GTAOPass},{OutputPass}]=await Promise.all([import('three'),import('./lib/jsm/controls/OrbitControls.js'),import('./lib/jsm/postprocessing/EffectComposer.js'),import('./lib/jsm/postprocessing/RenderPass.js'),import('./lib/jsm/postprocessing/GTAOPass.js'),import('./lib/jsm/postprocessing/OutputPass.js')]);
  const st=$('stage'),coarse=matchMedia('(pointer:coarse)').matches,r=new THREE.WebGLRenderer({antialias:true});
  r.setPixelRatio(Math.min(devicePixelRatio,coarse?1.75:1.5));r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=.95;r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.shadowMap.autoUpdate=false;
  st.prepend(r.domElement);$('msg').textContent='Lakri aur sheesha lag raha hai…';await new Promise(q=>setTimeout(q,30));
  const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(55,1,.15,250),oc=new OrbitControls(cam,r.domElement);oc.enablePan=false;oc.maxDistance=80;
  sc.background=new THREE.Color('#c9d8e4');
  const tx=textures(),mt={};for(const k in MATS){const m=MATS[k];
    if(m.e&&!m.sign)mt[k]=new THREE.MeshBasicMaterial({color:new THREE.Color(m.c).multiplyScalar(m.e>2?1.6:.8)});
    else if(m.glass)mt[k]=new THREE.MeshStandardMaterial({color:m.c,roughness:.03,transparent:true,opacity:k==='glass'?.13:.25,envMapIntensity:1.4,depthWrite:false});
    else{mt[k]=new THREE.MeshStandardMaterial({color:m.c,roughness:m.r??.8,metalness:m.m||0,side:/porc|inox|nonstick/.test(k)?2:0});
      if(m.t){const t=tx[m.t],d=new THREE.DataTexture(t.data,t.w,t.h);d.colorSpace=THREE.SRGBColorSpace;d.wrapS=d.wrapT=THREE.RepeatWrapping;d.magFilter=THREE.LinearFilter;d.minFilter=THREE.LinearMipmapLinearFilter;d.generateMipmaps=true;d.anisotropy=8;d.needsUpdate=true;mt[k].map=d}}}
  {const c=document.createElement('canvas');c.width=1024;c.height=220;const x=c.getContext('2d');x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';x.font='600 88px "Segoe UI",system-ui,sans-serif';x.fillText('Crockery & Kitchenware',512,62,1000);x.direction='rtl';x.font='600 74px "Segoe UI","Noto Nastaliq Urdu","Noto Naskh Arabic",system-ui,sans-serif';x.fillText('کراکری اینڈ کچن ویئر',512,160,900);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;mt.sign=new THREE.MeshBasicMaterial({map:t,transparent:true,color:new THREE.Color(1.6,1.5,1.3)})}
  const pm=new THREE.PMREMGenerator(r);let root,grp={},env,LAY;
  function make(L){LAY=L;if(root){sc.remove(root);root.traverse(o=>{o.geometry&&o.geometry.dispose();o.isInstancedMesh&&o.dispose()})}
    const {w:W,d:D,h:H}=S,B=build(THREE,S);root=new THREE.Group();sc.add(root);grp={};
    for(const g in B.groups){grp[g]=new THREE.Group();root.add(grp[g]);for(const m in B.groups[g]){const o=new THREE.Mesh(merge(THREE,B.groups[g][m]),mt[m]),z=MATS[m];o.castShadow=!z.e&&!z.glass&&!['top','front','out','near'].includes(g);o.receiveShadow=!z.e&&!z.glass;grp[g].add(o)}}
    grp.items=new THREE.Group();root.add(grp.items);for(const t in B.insts)for(const [g,m,use] of B.P[t].p){const a=B.insts[t],o=new THREE.InstancedMesh(g,mt[m],a.length),c=new THREE.Color();a.forEach((e,i)=>{o.setMatrixAt(i,e[0]);use&&o.setColorAt(i,c.set(e[1]||'#ffffff'))});o.castShadow=m!=='clear';o.receiveShadow=true;o.frustumCulled=false;grp.items.add(o)}
    const add=o=>(root.add(o),o),ax=(W-1.95)/2;
    const sun=add(new THREE.DirectionalLight('#fff1dc',1.1));sun.position.set(W*.35,H*3.2,D*1.05);sun.target.position.set(W*.5,0,D*.5);add(sun.target);sun.castShadow=true;const c=sun.shadow.camera,z=Math.max(W,D)*.8;c.left=c.bottom=-z;c.right=c.top=z;c.far=110;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0005;sun.shadow.normalBias=.03;sun.shadow.radius=5;
    for(const q of[.2,.5,.8]){const p=add(new THREE.PointLight('#ffe2b8',26,0,1.7));p.position.set(ax+1,H-1.6,D*q)}
    /* reflections and soft fill come from a picture of the shop's own interior */
    vis(false);root.position.set(-ax-1,-5,-D*.55);root.updateMatrixWorld(true);sc.environment=null;const amb=add(new THREE.AmbientLight('#fff4e6',1.6));const e2=pm.fromScene(sc,.015,.1,200);root.remove(amb);env&&env.dispose();env=e2;sc.environment=env.texture;root.position.set(0,0,0);root.updateMatrixWorld(true);
    for(const k in mt)if(mt[k].isMeshStandardMaterial)mt[k].envMapIntensity=MATS[k].glass?1.3:MATS[k].m>.5?1.15:.62;
    r.shadowMap.needsUpdate=true;$('tags').innerHTML=L.filter(i=>!/^t[023]$/.test(i.id)).map(i=>`<span data-i="${i.id}">${i.name}</span>`).join('')}
  const vis=up=>{const p=cam.position,W=S.w;grp.top.visible=!up;grp.front.visible=!(up&&p.z>S.d);grp.near.visible=grp.out.visible=!up;grp.left.visible=!up||p.x>-.7;grp.right.visible=!up||p.x<W+.7;grp.back.visible=!up||p.z>-.7};
  /* contact shading is added once the camera rests, so turning stays smooth */
  const cp=new EffectComposer(r),ao=new GTAOPass(sc,cam,8,8);cp.addPass(new RenderPass(sc,cam));cp.addPass(ao);cp.addPass(new OutputPass());cp.renderTarget1.samples=cp.renderTarget2.samples=4;ao.updateGtaoMaterial({radius:1.1,distanceExponent:1.3,thickness:1.2,scale:1.15,samples:16});ao.blendIntensity=1;
  let lens='in';const fov=()=>{const a=cam.aspect,R=Math.PI/360;cam.fov=lens==='cc'?Math.min(98,Math.atan(Math.tan(50*R*2)/a)/R):lens==='in'?(a<1?80:68):a<1?70:55;cam.updateProjectionMatrix()};
  let inside=false,raf=0,anim=0,rest=0,aoOk=!coarse;const v=new THREE.Vector3(),tops={counter:4.2,back:9.4,cubes:8,stairs:6,kit:8.1,rack:8.6,steps:2.8,t1:3.6,island:5,island2:5,sofa:3.6};
  function draw(){raf=0;const {w:W,d:D,h:H}=S,p=cam.position,up=p.y>H;vis(up);r.render(sc,cam);tags(up);clearTimeout(rest);if(aoOk)rest=setTimeout(()=>{try{cp.render()}catch(e){aoOk=false;console.warn(e)}},160)}
  function tags(up){const D=S.d,p=cam.position,hide=!S.names||(p.z>D&&!up);$('tags').style.display=hide?'none':'';if(hide)return;const b=st.getBoundingClientRect(),used=[];
    for(const e of $('tags').children){const i=LAY.find(o=>o.id===e.dataset.i);v.set(i.x+i.w/2,tops[i.id],D-i.f-i.d/2).project(cam);const w=e.offsetWidth,x=(v.x+1)/2*b.width-w/2,y=(1-v.y)/2*b.height-12,ok=v.z<1&&x>2&&y>2&&x+w<b.width-2&&y<b.height-64&&!used.some(u=>x<u[0]+u[2]+4&&x+w+4>u[0]&&Math.abs(y-u[1])<25);e.style.visibility=ok?'':'hidden';if(ok){used.push([x,y,w]);e.style.transform=`translate(${x}px,${y}px)`}}}
  const need=()=>{raf=raf||requestAnimationFrame(draw)};oc.addEventListener('change',need);
  function fly(pos,look,ins,cc){inside=ins;lens=cc?'cc':ins?'in':'out';fov();oc.rotateSpeed=ins?-.4:.8;oc.minDistance=ins?.5:4;oc.maxPolarAngle=ins?2.4:1.54;oc.enableZoom=!ins&&coarse;const P=new THREE.Vector3(...pos),L=new THREE.Vector3(...look);if(ins)L.sub(P).setLength(.5).add(P);cancelAnimationFrame(anim);const p0=cam.position.clone(),l0=oc.target.clone(),t0=performance.now(),ms=matchMedia('(prefers-reduced-motion:reduce)').matches||document.hidden||!T3?0:700;
    const go=t=>{let k=ms?Math.min(1,Math.max(0,(t-t0)/ms)):1;k=k*k*(3-2*k);cam.position.lerpVectors(p0,P,k);oc.target.lerpVectors(l0,L,k);if(k<1){cam.lookAt(oc.target);need();anim=requestAnimationFrame(go)}else{oc.update();need()}};ms?anim=requestAnimationFrame(go):go(0)}
  function view(id){const {w:W,d:D,h:H}=S,a=cam.aspect,k=1/Math.min(a,1.5);
    if(id==='upar'){const R=Math.max(D*1.05,W*1.5/Math.min(a,1.4))+H*.45;fly([W/2,R*.84,D/2+R*.62],[W/2,1,D/2+.3],false)}
    if(id==='bahar')fly([W/2-3.4,5.2,D+Math.max(18,W*1.9*k)],[W/2,5.9,D],false);
    const c=/^cam/.test(id)&&cams(S)[id.slice(3)-1];$('camtag').hidden=!c;if(c){$('camtag').textContent='Camera '+c.n+': '+c.name;return fly(eye(c),c.to,true,true)}
    const i1=LAY.find(i=>i.id==='island'),i2=LAY.find(i=>i.id==='island2'),mx=i2?(i1.x+i1.w+i2.x)/2:W/2;
    if(id==='andar')fly([mx,6,D-.6],[W*.45,3.7,4],true);if(id==='wapis')fly([mx,6,5.5],[W/2,3.7,D],true);if(id==='seerhi')fly([1.7,8,4.5],[W*.57,2.2,D*.75],true);if(id==='kona')fly([W-2.7,6.4,D-.6],[W*.35,2.9,D*.35],true);
    if(id==='counter')fly([mx,5.7,10.8],[W*.635,4,1.5],true);if(id==='sofa'){const i=LAY.find(o=>o.id==='sofa'),z=D-i.f-i.d/2;fly([W/2-.7,5.7,z-3],[1.6,2.3,z+.3],true)};if(id==='beech')fly([2.4,6.3,D-.7],[W*.44,2.3,D/2],true);if(id==='rack')fly([W-5.8,5.7,6],[W-1.9,3.2,D*.7],true);if(id==='baayan')fly([mx-.4,5.9,6.4],[.6,3.4,D*.65],true)}
  function item(id){$('camtag').hidden=true;const {w:W,d:D}=S,i=LAY.find(o=>o.id===id),z=D-i.f-i.d/2;if(id==='sofa')return view('sofa');if(id==='stairs')return fly([W*.4,5.6,D*.62],[W*.42,4.4,1.5],true);if(/^island/.test(id)){return S.island&&view('beech')}if(id==='counter'||id==='back')return fly([W*.5,5.5,10.5],[W*.67,3.4,3],true);
    if(i.x<W/4)return fly([4.9,5.4,Math.max(6,z-3)],[i.x,3.6,z],true);fly([id==='rack'?W*.36:Math.max(3.4,i.x-5),5.6,z-3.5],[i.x+1,id==='rack'?4:2,z],true)}
  function walk(s){const d=new THREE.Vector3();cam.getWorldDirection(d);if(inside){d.y=0;d.normalize().multiplyScalar(1.6*s);const {w:W,d:D}=S,p=cam.position,nx=Math.min(W-1,Math.max(1.6,p.x+d.x))-p.x,nz=Math.min(D+9,Math.max(5.4,p.z+d.z))-p.z;p.x+=nx;p.z+=nz;oc.target.x+=nx;oc.target.z+=nz}else{const l=cam.position.distanceTo(oc.target),k=Math.min(78,Math.max(6,l*(s>0?.85:1.18)))/l;cam.position.sub(oc.target).multiplyScalar(k).add(oc.target)}oc.update();need()}
  const size=()=>{const w=st.clientWidth,h=st.clientHeight;r.setSize(w,h,false);cp.setPixelRatio(r.getPixelRatio());cp.setSize(w,h);cam.aspect=w/h;fov();need()};
  make(layout(S));$('msg').remove();const ro=new ResizeObserver(size);cam.aspect=st.clientWidth/st.clientHeight;ro.observe(st);
  return{make,view,item,walk,need};
}

let LAY;const VIEWS=[['andar','Gate se andar'],['bahar','Bahar se'],['seerhi','Seerhi se'],['kona','Daayan kona'],['counter','Counter'],['sofa','Baithne ki jagah'],['beech','Double rack'],['rack','Daayan rack'],['baayan','Baayan rack'],['wapis','Andar se bahar'],['upar','Upar se']];
$('camviews').innerHTML=[1,2,3,4,5].map(n=>`<button data-v="cam${n}" aria-pressed="false">Camera ${n}</button>`).join('');
$('views').innerHTML=VIEWS.map(([i,n])=>`<button data-v="${i}" aria-pressed="false">${n}</button>`).join('');
const press=id=>{for(const b of document.querySelectorAll('[data-v]'))b.setAttribute('aria-pressed',b.dataset.v===id)};let last='andar';
function go(id){last=id;press(id);T3&&T3.view(id)}
function all(mesh=true){mats();LAY=layout(S);plan(LAY);list(LAY);cctv(LAY);if(T3){mesh&&T3.make(LAY);T3.need()}try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
for(const k of['w','d','h']){$(k).min=LIM[k][0];$(k).max=LIM[k][1];$(k).addEventListener('change',e=>{const n=parseFloat(e.target.value);if(isFinite(n))take({[k]:n});e.target.value=S[k];all();go(last)})}
$('count').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const n=+b.dataset.n;S.island=n>0;if(n)S.racks=n;all();go(last)});
for(const k of['door','seat','names'])$(k).addEventListener('change',e=>{S[k]=e.target.checked;all(k!=='names')});
$('mat').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.dataset.m===S.rack)return;S.rack=b.dataset.m;all();go('beech')});
for(const q of['views','camviews'])$(q).addEventListener('click',e=>{const b=e.target.closest('button');b&&go(b.dataset.v)});
$('list').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!T3)return;press('');T3.item(b.dataset.i);$('stage').scrollIntoView({behavior:'smooth',block:'start'})});
$('camlist').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!T3)return;go(b.dataset.c);$('stage').scrollIntoView({behavior:'smooth',block:'start'})});
$('fwd').addEventListener('click',()=>T3&&T3.walk(1));$('back').addEventListener('click',()=>T3&&T3.walk(-1));
const start=async d=>{take(d);for(const k of['w','d','h'])$(k).value=S[k];for(const k of['door','seat','names'])$(k).checked=S[k];all();
  try{const t=await boot3();T3=null;t.view(last);T3=t;press(last)}catch(e){console.error(e);const m=$('msg');if(m)m.textContent='3D yahan load nahi hua. Upar ki tasveerein aur neechay ka 2D naksha dekhein.'}};
const hot=window.claude&&window.claude.hot;if(hot&&hot.snapshot)hot.snapshot(()=>({...S}));hot&&hot.ready?hot.ready(start):start(hot&&hot.data||{});
