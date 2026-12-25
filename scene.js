/* The shop itself: layout, geometry, materials. Shared by the live 3D page and the still renderer.
   Units are feet. x = from left wall, y = up, z = from back wall (front glass at z = D). */
export const DEF={w:20,d:20,h:12,door:false,island:true,racks:2,rack:'wood',seat:true};
/* top of the stock cabinets above the wall racks */
export const loft=S=>Math.min(S.h-2.1,9.9)>8.9?Math.min(S.h-2.1,9.9):8.1;
export const DOORW=5, treads=S=>Math.round((S.h-2.3)/.65);

export function layout(S){
  const {w:W,d:D}=S,rs=S.door?5.8:2,re=D-8.3,cut=.35*D,L=[];
  const add=(id,name,x,f,w,d,c,note)=>L.push({id,name,x,f,w,d,c,note});
  add('counter','Counter',W*.5-1.2,D-4.9,W*.5-1.4,1.9,'glass','Baayen taraf golai se seerhi ke panel ke sath band. Staff daayen taraf se andar jata hai');
  add('stairs','Seerhi',0,D-3,W,3,'steel','Pehle se bani hui, baayen se daayen upar jati hai. Neechay store');
  {const t=(W-3)/treads(S),j=Math.ceil((W*.5+.7-3)/t),x=3+j*t;add('back','Seerhi wala rack',x,D-1,W-x,1,'wood','Counter ke peechay deewar par. Har khana seerhi ke step ke sath uncha hota hai')}
  /* seating: a wall bench just inside the gate, kitchenware shelves above head height */
  const bl=Math.min(7,cut-1.25);
  if(S.seat)add('sofa','Baithne ki jagah',0,1.25,1.7,bl,'seat','Gate ke sath hi. Deewar wali bench'+(W<18?'':', 2 stool')+' aur chhoti table, '+(W<18?'3':'5')+' log. Samne khula rasta');
  add('kit',S.seat?'Kitchenware shelf':'Kitchenware rack',0,1.25,S.seat?.95:1.25,cut-1.25,'steel',S.seat?'Bench ke upar, 5.5 ft se shuru, taake sar na lage':'Pateelay, cooker aur fry pan. Purane counter ki jagah');
  add('cubes','Baayan deewar rack',0,cut+.3,1.25,D-5.4-cut-.3,'wood','Neechay cabinet, beech mein LED shelf, upar stock ka cabinet');
  add('rack','Daayan deewar rack',W-2,rs,2,re-rs,'wood','Neechay cabinet, beech mein LED shelf, upar stock ka cabinet');
  add('steps','Display step',W-3.2,rs+.3,1.2,re-rs-.6,'wood','2 patle step, taake rasta khula rahe');
  /* display tables stand behind the glass, both sides of the gate, so the middle of the floor stays free */
  {const g=(W-DOORW)/2,n=1;for(let q=0;q<n;q++)if(!S.seat)add('t'+q,'Display table',g/2-.6,.35,2,1.25,'glass','Sheeshay ke peechay, bahar se bhi nazar aati hain');for(let q=0;q<n;q++)add('t'+(S.seat?q:n+q),'Display table',W-g/2-1.6,.35,2,1.25,'glass','Sheeshay ke peechay, bahar se bhi nazar aati hai')}
  /* double-sided racks: start past the door swing, stop short of the counter, equal aisles between */
  if(S.island){const n=S.racks===1||W<18?1:2,free=W-4.45,w=Math.max(1.8,Math.min(n>1?2:2.4,(free-3*(n+1))/n)),a=(free-n*w)/(n+1);for(let q=0;q<n;q++)add(q?'island2':'island','Double rack',1.25+a+q*(w+a),n>1&&!q&&S.seat?bl+1.85:4,w,n>1&&!q&&S.seat?D-8.4-bl-1.85:D-12.4,S.rack==='iron'?'steel':'wood',(S.rack==='iron'?'Loha, kala powder coat':'Safed aur akhrot lakri, upar safed pathar')+'. Dono taraf shelf, 4 ft 4 inch uncha')}
  return L;
}

/* CCTV: where each camera sits and what it looks at */
export function cams(S){const {w:W,d:D,h:H}=S,t=H-1.3;return[
  {n:1,name:'Gate',at:[W/2,H-1.1,D*.47+.65],to:[W/2,3.6,D],why:'Andar aane wale ka chehra saamne se. Sheeshay ki tez roshni ki wajah se WDR wala camera lein.'},
  {n:2,name:'Cash counter',at:[W-.35,Math.min(8.6,H-2.6),6.2],to:[W*.66,2.6,1.6],why:'Cash, bill aur staff ki jagah. Is mein awaz (mic) bhi rakhein.'},
  {n:3,name:'Samne baayan kona',at:[3.3,t,D-.5],to:[W*.33,2,D*.4],why:'Baithne ki jagah, baayan deewar rack, pehle double rack ka rasta aur seerhi ka shuru.'},
  {n:4,name:'Samne daayan kona',at:[W-2.6,t,D-.5],to:[W*.66,2,D*.42],why:'Daayan deewar rack, step aur doosre double rack ka rasta.'},
  {n:5,name:'Bahar',at:[.2,Math.min(9.4,H-2.5),D+1],to:[W*.62,0,D+4.5],why:'Thara, gate aur poora sheesha, khaas kar raat ke waqt. Waterproof (IP67) lein.',out:1}]}

/* c colour, r roughness, m metalness, t texture, s texture size in feet, e emission */
export const MATS={
  wall:{c:'#f0ebe1',r:.9},ceil:{c:'#f4f2ee',r:.95},floor:{c:'#ffffff',r:.13,t:'marble',s:[8,8]},
  lac:{c:'#f1ede5',r:.22},brass:{c:'#c8a05a',r:.26,m:1},walnut:{c:'#ffffff',r:.42,t:'walnut',s:[5,2.5]},
  iron:{c:'#26282b',r:.42,m:.55},ironback:{c:'#6f747a',r:.5,m:.5},
  fabric:{c:'#8b9c86',r:.95},cushion:{c:'#76503c',r:.55},
  black:{c:'#17181a',r:.38,m:.3},steel:{c:'#b9bcc0',r:.24,m:1},quartz:{c:'#ffffff',r:.16,t:'quartz',s:[6,6]},
  granite:{c:'#ffffff',r:.28,t:'granite',s:[3,3]},pave:{c:'#ffffff',r:.85,t:'conc',s:[6,6]},road:{c:'#4a4a4c',r:.95},
  plaster:{c:'#cfc4b2',r:.95},shutter:{c:'#8d9399',r:.6,m:.2},fascia:{c:'#1d1f22',r:.35,m:.2},
  porc:{c:'#ffffff',r:.1},inox:{c:'#c6c8ca',r:.2,m:1},nonstick:{c:'#ffffff',r:.32},
  glass:{c:'#eef6f4',r:.02,glass:1},clear:{c:'#f4faf9',r:.02,glass:1},
  lamp:{c:'#fff1dc',e:15},led:{c:'#ffd9a3',e:11},bulb:{c:'#ffd9a0',e:24},screen:{c:'#9cc4e8',e:1.2},sign:{c:'#fff3df',e:7,sign:1}
};

/* ---- textures as raw pixels, so both renderers use the same ones ---- */
export function textures(){
  const hash=(x,y,s)=>{let h=Math.imul(x,374761393)+Math.imul(y,668265263)+Math.imul(s,69069)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
  const noise=(x,y,px,py,s)=>{const xi=Math.floor(x),yi=Math.floor(y),f=t=>t*t*(3-2*t),u=f(x-xi),v=f(y-yi),m=(a,b)=>((a%b)+b)%b,g=(i,j)=>hash(m(i,px),m(j,py),s);return(g(xi,yi)*(1-u)+g(xi+1,yi)*u)*(1-v)+(g(xi,yi+1)*(1-u)+g(xi+1,yi+1)*u)*v};
  const fbm=(u,v,px,py,o,s)=>{let a=.5,r=0;for(let i=0;i<o;i++){r+=a*noise(u*px,v*py,px,py,s+i);px*=2;py*=2;a*=.5}return r};
  const mk=(n,fn)=>{const d=new Uint8Array(n*n*4);for(let j=0;j<n;j++)for(let i=0;i<n;i++){const c=fn(i/n,j/n),k=(j*n+i)*4;for(let q=0;q<3;q++)d[k+q]=Math.max(0,Math.min(255,c[q]));d[k+3]=255}return{w:n,h:n,data:d}};
  const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*Math.max(0,Math.min(1,t)));
  const wood=(a,b,c,s)=>mk(512,(u,v)=>{const w=fbm(u,v,2,5,4,s),ring=.5+.5*Math.sin((v*7+w*2.2)*Math.PI*2),fine=fbm(u,v,5,120,3,s+9),pore=noise(u*14,v*256,14,256,s+20);let q=mix(a,b,ring*.55+fine*.55-.1);q=mix(q,c,pore>.84?(pore-.84)*3:0);const l=.93+w*.16;return q.map(x=>x*l)});
  const line=(t,n,w)=>{const f=(t*n)%1;return Math.min(f,1-f)/n<w};
  return{
    walnut:wood([122,84,56],[78,50,32],[44,27,18],41),
    marble:mk(1024,(u,v)=>{const ti=Math.floor(u*4),tj=Math.floor(v*2);const uu=(u+ti*.37+tj*.21)%1,vv=(v+tj*.43+ti*.13)%1;const w=fbm(uu,vv,4,4,5,7),vein=Math.pow(1-Math.abs(2*((fbm(uu,vv,3,3,6,77)*3.2)%1)-1),16);let c=mix([226,221,212],[212,205,194],w*1.1);c=mix(c,[170,160,148],vein*.38);if(line(u,4,.0011)||line(v,2,.0011))c=[160,154,145];return c}),
    quartz:mk(512,(u,v)=>{const w=fbm(u,v,4,4,5,17),vein=Math.pow(1-Math.abs(2*((fbm(u,v,2,2,6,27)*3)%1)-1),20);return mix(mix([244,243,240],[232,230,226],w),[150,150,152],vein*.5)}),
    granite:mk(256,(u,v)=>{const a=noise(u*90,v*90,90,90,5),b=fbm(u,v,12,12,4,6);const g=52+b*34+(a>.8?46:0);return[g,g,g*1.03]}),
    conc:mk(512,(u,v)=>{const b=fbm(u,v,5,5,6,8);let g=132+b*56;if(line(u,3,.002)||line(v,3,.002))g*=.6;return[g,g*.97,g*.92]})};
}

/* ---- geometry ---- */
export function build(THREE,S,opt={}){
  const {w:W,d:D,h:H}=S,L=layout(S),by=Object.fromEntries(L.map(i=>[i.id,i])),Q=Math.PI/2,HD=Math.min(9.6,H-2.3);
  let seed=9176;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
  const groups={},insts={};let G='main',cur=new THREE.Matrix4();
  const at=(x,z,ry=0,y=0)=>{cur=new THREE.Matrix4().makeRotationY(ry).setPosition(x,y,z)};
  function mesh(g,m){g.applyMatrix4(cur);((groups[G]??={})[m]??=[]).push(g.index?g.toNonIndexed():g)}
  function box(x0,y0,z0,w,h,d,m){const g=new THREE.BoxGeometry(w,h,d),t=MATS[m].t;
    if(t){const [su,sv]=MATS[m].s,p=g.attributes.uv,q=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]],o=rnd(),r=rnd(),grain=su!==sv;for(let i=0;i<24;i++){const [a,b]=q[i>>2],sw=grain&&b>a,u=p.getX(i)*a,v=p.getY(i)*b;sw?p.setXY(i,v/su+o,u/sv+r):p.setXY(i,u/su+(grain?o:0),v/sv+(grain?r:0))}}
    g.translate(x0+w/2,y0+h/2,z0+d/2);mesh(g,m)}
  const poly=(pts,depth,m,rot,tx=0,ty=0,tz=0)=>{const s=new THREE.Shape();pts.forEach((p,i)=>i?s.lineTo(...p):s.moveTo(...p));s.closePath();const g=new THREE.ExtrudeGeometry(s,{depth,bevelEnabled:false});if(MATS[m].t){const p=g.attributes.uv,z=MATS[m].s;for(let i=0;i<p.count;i++)p.setXY(i,p.getX(i)/z[0],p.getY(i)/z[1])}if(rot)g.rotateY(rot);g.translate(tx,ty,tz);mesh(g,m)};

  /* products: [geometry, material, takes ink] parts, spacing, height */
  const la=(a,n=26)=>new THREE.LatheGeometry(a.map(p=>new THREE.Vector2(p[0],p[1])),n);
  const tor=(r,t,x,y,arc=Math.PI*2,rz=0)=>new THREE.TorusGeometry(r,t,7,16,arc).rotateZ(rz).translate(x,y,0);
  const cyl=(r0,r1,h,x,y,z,rx=0,rz=0)=>new THREE.CylinderGeometry(r0,r1,h,12).rotateX(rx).rotateZ(rz).translate(x,y,z);
  const br=(w,h,d,x,y,z)=>new THREE.BoxGeometry(w,h,d).translate(x,y,z);
  const P={
    plate:{sp:.95,h:.9,p:[[la([[0,.012],[.2,.012],[.25,.03],[.4,.075],[.4,.09],[.25,.045],[.2,.028],[0,.028]],36),'porc',0],[la([[.36,.076],[.42,.088],[.424,.1],[.36,.0865]],36),'porc',1]]},
    bowl:{sp:.72,h:.32,p:[[la([[0,.02],[.12,.02],[.12,0],[.14,0],[.15,.04],[.25,.13],[.3,.23],[.315,.31],[.3,.31],[.285,.23],[.235,.14],[.12,.06],[0,.05]]),'porc',1],[la([[.311,.295],[.323,.306],[.305,.318]],24),'brass',0]]},
    mug:{sp:.5,h:.36,p:[[la([[0,0],[.13,0],[.145,.015],[.15,.35],[.14,.355],[.133,.34],[.13,.03],[0,.03]]),'porc',1],[tor(.085,.02,.16,.18,Math.PI,-Q),'porc',1],[la([[.146,.325],[.154,.34],[.146,.357]],20),'brass',0]]},
    vase:{sp:.68,h:1.02,p:[[la([[0,0],[.13,0],[.18,.06],[.245,.25],[.25,.42],[.19,.62],[.105,.78],[.09,.9],[.13,1],[.115,1],[.075,.9],[.07,.8]],30),'porc',1]]},
    teapot:{sp:1.08,h:.62,p:[[la([[0,0],[.16,0],[.18,.02],[.28,.12],[.31,.24],[.28,.36],[.18,.44],[.17,.46],[.12,.5],[.04,.52],[.03,.55],[.055,.585],[.04,.615],[0,.62]],30),'porc',1],[tor(.13,.024,-.31,.25,Math.PI*1.1,Q-.1),'porc',1],[cyl(.028,.06,.3,.37,.3,0,0,-.75),'porc',1]]},
    stack:{sp:.95,h:.36,p:[[la([[0,0],[.2,0],[.4,.045],[.4,.06],[.26,.05],[.4,.095],[.4,.11],[.26,.1],[.4,.145],[.4,.16],[.26,.15],[.4,.195],[.4,.21],[.26,.2],[.4,.245],[.4,.26],[.26,.25],[.4,.295],[.4,.31],[.2,.27],[0,.27]],36),'porc',1]]},
    pateela:{sp:1.06,h:.78,p:[[la([[0,0],[.37,0],[.395,.03],[.395,.5],[.42,.515],[.415,.535],[.3,.6],[.12,.645],[0,.65]],34),'inox',0],[cyl(.05,.035,.09,0,.7,0),'black',0],[tor(.07,.018,.43,.4,Math.PI*2,0).rotateX(0),'inox',0],[tor(.07,.018,-.43,.4),'inox',0]]},
    pan:{sp:1.5,h:.9,p:[[la([[0,0],[.3,0],[.42,.13],[.41,.135],[.29,.025],[0,.025]],32).translate(-.3,0,0),'nonstick',1],[br(.6,.05,.08,.4,.12,0),'black',0],[cyl(.025,.025,.1,.12,.12,0,0,Q),'inox',0]]},
    cooker:{sp:1.3,h:.92,p:[[la([[0,0],[.36,0],[.39,.04],[.39,.56],[.42,.58],[.42,.62],[.36,.68],[.18,.74],[0,.75]],32),'inox',0],[br(.13,.09,.66,0,.64,.44),'black',0],[br(.13,.08,.2,0,.62,-.44),'black',0],[cyl(.045,.05,.12,0,.81,0),'black',0]]},
    degset:{sp:1,h:1.08,p:[[la([[0,0],[.37,0],[.4,.03],[.4,.4],[.425,.41],[.42,.43],[.3,.43],[.33,.46],[.33,.73],[.352,.74],[.348,.76],[.23,.76],[.26,.79],[.26,.98],[.28,.99],[.275,1.01],[.1,1.03],[0,1.035]],32),'inox',0],[cyl(.035,.03,.05,0,1.05,0),'black',0]]},
    hotpot:{sp:1,h:.7,p:[[la([[0,0],[.34,0],[.4,.05],[.42,.38],[0,.38]],32),'porc',1],[la([[.42,.37],[.44,.38],[.44,.415],[.42,.425]],32),'brass',0],[la([[.43,.42],[.37,.55],[.12,.6],[0,.605]],32),'porc',1],[cyl(.055,.04,.08,0,.64,0),'brass',0]]},
    thermos:{sp:.62,h:1.06,p:[[la([[0,0],[.17,0],[.19,.03],[.19,.74],[.14,.87],[0,.87]],26),'porc',1],[cyl(.09,.13,.17,0,.95,0),'inox',0],[tor(.17,.022,.2,.5,Math.PI,-Q),'black',0]]},
    tumbler:{sp:.34,h:.42,p:[[la([[0,.03],[.1,.03],[.125,.42],[.115,.42],[.093,.045],[0,.045]],18),'clear',0]]}};
  const white=['#f4f2ed','#f4f2ed','#f1eee6'],inks=['#f4f2ed','#f4f2ed','#f1eee6','#ece3d2','#27468f','#2f5a48','#7c2a2c','#f4f2ed'],panInk=['#1c1d1f','#1c1d1f','#8f2620'];
  const pick=a=>a[rnd()*a.length|0],inkFor=t=>t==='pan'?pick(panInk):t==='plate'?pick(['#b8923f','#b8923f','#27468f','#7c2a2c']):t==='hotpot'||t==='thermos'?pick(['#7c2a2c','#27468f','#2f5a48','#ece3d2']):t==='stack'?pick(white):pick(inks);
  function put(t,x,y,z,ink,tilt=0,s=1,ry=0){const m=new THREE.Matrix4().makeRotationX(tilt);if(ry)m.premultiply(new THREE.Matrix4().makeRotationY(ry));m.scale(new THREE.Vector3(s,s,s)).setPosition(x,y,z);(insts[t]??=[]).push([cur.clone().multiply(m),ink])}
  const stand=(t,x,y,z,ink,s=1)=>t==='plate'?put(t,x,y+.42*s,z-.17,ink,1.33,s):t==='pan'?put(t,x,y+.43*s,z-.17,ink,1.38,s):put(t,x,y,z+(rnd()-.5)*.03,ink,0,s,t==='mug'?-.5+rnd()*.25:t==='teapot'?rnd()*.3-.15:t==='cooker'?1.25:0);
  /* one product per bay, evenly spaced, the way a stocked shop shelf is faced */
  function row(x0,x1,y,z,room,only){const k=Math.max(1,Math.round((x1-x0)/2.8)),W1=(x1-x0)/k;for(let q=0;q<k;q++){const c=only.filter(t=>P[t].h<room&&P[t].sp<W1);if(!c.length)return;let t=pick(c);if(t===row.last&&c.length>1)t=pick(c.filter(u=>u!==t));row.last=t;const ink=inkFor(t),n=Math.max(1,Math.floor(W1/(P[t].sp*1.08))),st=Math.min(W1/n,P[t].sp*1.35),a=x0+q*W1+W1/2-st*(n-1)/2;for(let j=0;j<n;j++)stand(t,a+j*st,y,z,ink)}}
  /* shelf unit: length on x, front +z, warm LED strip under every shelf */
  function unit(len,dep,y0,y1,rows,cols,m,fill,o={}){const rh=(y1-y0)/rows,th=.085,cw=len/cols;if(!o.open)box(-len/2,y0,0,len,y1-y0,.05,o.back||m);
    for(let i=0;i<=rows;i++){const y=y0+i*rh-(i===rows?th:0);box(-len/2,y,0,len,th,dep,m);if(m==='lac')box(-len/2,y+.025,dep,len,.035,.012,'brass')}
    for(let j=0;j<=cols;j++)box(-len/2+(len-(o.th||th))*j/cols,y0,o.open?dep-.1:0,o.th||th,y1-y0,o.open?.1:dep,o.post||m);
    if(o.open)for(let j=0;j<=cols;j++)box(-len/2+(len-th)*j/cols,y0,0,th,y1-y0,.08,o.post);
    for(let i=0;i<rows;i++){const top=y0+(i+1)*rh-(i===rows-1?th:0);box(-len/2+.1,top-.035,dep-.2,len-.2,.035,.05,'led');
      for(let j=0;j<cols;j++){const X=-len/2+j*cw+th,y=y0+i*rh+th;if(o.single){const t=o.single[(i*3+j*2+(j>>2))%o.single.length],s=Math.min(1.2,(cw-.16)/P[t].sp,(rh-th-.1)/P[t].h);stand(t,X+(cw-th)/2,y,dep*.52,inkFor(t),s)}else row(X+.06,X+cw-th-.06,y,dep*.58,rh-th-.12,fill)}}}

  const LH=loft(S),stock=(l,d)=>{if(LH<8.5)return;box(-l/2,8.1,0,l,LH-8.1,d-.03,'walnut');const n=Math.max(2,Math.round(l/1.6)),w=l/n;for(let j=0;j<n;j++)box(-l/2+j*w+.015,8.15,d-.03,w-.03,LH-8.2,.05,'lac');box(-l/2,8.1,d-.02,l,.04,.05,'brass')};
  const base=(l,d)=>{box(-l/2,.3,0,l,2.4,d-.06,'walnut');box(-l/2+.05,0,0,l-.1,.3,d-.2,'black');box(-l/2,2.7,0,l,.1,d,'quartz');const n=Math.max(2,Math.round(l/1.6)),w=l/n;for(let j=0;j<n;j++){box(-l/2+j*w+.015,.33,d-.06,w-.03,2.32,.05,'lac');box(-l/2+j*w+(j%2?.12:w-.18),1.8,d-.01,.05,.65,.05,'brass')}};
  /* shell */
  G='main';at(0,0);box(0,-.1,0,W,.1,D+.3,'floor');box(-.6,-1.5,-.6,W+1.2,1.4,D+.9,'plaster');box(-.6,-1.5,D+.3,W+1.2,1.48,3.2,'granite');
  for(let i=0;i<3;i++)box(W/2-3.2,-1.5,D+3.5+i*1,6.4,1.48-(i+1)*.37,1,'granite');
  G='left';box(-.6,0,-.6,.6,H,D+.9,'wall');G='back';box(0,0,-.6,W,H,.6,'wall');
  G='right';if(S.door){box(W,0,-.6,.6,H,D-4.9,'wall');box(W,7,D-5.5,.6,H-7,3.4,'wall');box(W,0,D-2.1,.6,H,2.4,'wall');box(W-.04,0,D-5.5,.7,7,.18,'walnut');box(W-.04,0,D-2.28,.7,7,.18,'walnut');box(W-.04,6.85,D-5.5,.7,.18,3.4,'walnut')}else box(W,0,-.6,.6,H,D+.9,'wall');
  /* front: glass from wall to wall, no masonry */
  G='front';const dx=W/2-DOORW/2,fr=(x,y,w,h)=>box(x,y,D+.06,w,h,.18,'black');
  fr(0,0,.1,HD);fr(W-.1,0,.1,HD);fr(0,HD-.12,W,.12);fr(0,0,dx,.12);fr(dx+DOORW,0,W-dx-DOORW,.12);fr(dx-.05,0,.1,HD);fr(dx+DOORW-.05,0,.1,HD);fr(dx,7.6,DOORW,.1);
  box(.1,.12,D+.13,dx-.15,HD-.24,.04,'glass');box(dx+DOORW+.05,.12,D+.13,W-dx-DOORW-.15,HD-.24,.04,'glass');if(dx>6)for(const x of[dx/2,W-dx/2])box(x-.02,.12,D+.11,.04,HD-.24,.08,'black');box(dx+.05,7.7,D+.13,DOORW-.1,HD-7.82,.04,'glass');
  for(const s of[0,1]){at(s?dx+DOORW-.05:dx+.05,D+.15);cur.multiply(new THREE.Matrix4().makeRotationY(s?-1.15:0));const a=s?-DOORW/2+.07:0,w=DOORW/2-.07;box(a,.06,-.02,w,7.5,.04,'glass');box(a,.03,-.04,w,.28,.08,'steel');box(a,7.4,-.04,w,.16,.08,'steel');const hx=s?a+.22:a+w-.22;for(const z of[-.14,.14]){mesh(cyl(.045,.045,3.4,hx,3.7,z),'steel');for(const y of[2.4,5])mesh(cyl(.03,.03,.14,hx,y,z/2,Q),'steel')}}
  at(0,0);box(-.6,HD,D-.1,W+1.2,H-HD+.9,.5,'fascia');box(0,HD,D-.2,W,H-HD,.1,'wall');box(-.6,-.1,D+.3,.6,H+.1,.2,'fascia');box(W,-.1,D+.3,.6,H+.1,.2,'fascia');box(-.6,HD-.02,D+.4,W+1.2,.05,.06,'led');
  {const sw=Math.min(13,W*.84),sh=sw*220/1024,g=new THREE.PlaneGeometry(sw,sh);g.translate(W/2,(HD+H+.9)/2+.05,D+.43);mesh(g,'sign')}
  /* ceiling with the stair opening, boxed beam, lights */
  G='top';box(-.6,H,3,W+1.2,.5,D-2.7,'ceil');box(-.6,H,-.6,4.2,.5,3.6,'ceil');const bz=D*.47;box(0,H-.95,bz-.5,W,.95,1,'ceil');
  const lx=[W*.3,W*.56];for(const x of lx)for(const [a,b] of[[5.2,bz-2.2],[bz+2.2,D-2]]){if(b-a<1)continue;box(x-.16,H-.06,a,.32,.06,b-a,'black');box(x-.12,H-.075,a+.05,.24,.02,b-a-.1,'lamp')}
  /* false ceiling: a dropped border in each bay with light hidden on its upper side */
  for(const [a,b] of[[3.35,bz-.55],[bz+.55,D-.25]]){const r=1.4,y=H-.45;box(0,y,a,W,.12,r,'ceil');box(0,y,b-r,W,.12,r,'ceil');box(0,y,a+r,r+.6,.12,b-a-2*r,'ceil');box(W-r-.6,y,a+r,r+.6,.12,b-a-2*r,'ceil');
    const x0=r+.35,x1=W-r-.35,z0=a+r-.25,z1=b-r+.25;box(x0,y+.13,z0,x1-x0,.05,.07,'led');box(x0,y+.13,z1-.07,x1-x0,.05,.07,'led');box(x0,y+.13,z0,.07,.05,z1-z0,'led');box(x1-.07,y+.13,z0,.07,.05,z1-z0,'led');
    for(let z=a+1;z<b-.6;z+=2.4)for(const x of[1.15,W-1.95])mesh(cyl(.15,.15,.03,x+.4,y-.015,z),'lamp')}
  /* stairs: granite treads, white sides, glass rail, wood-panelled store below */
  G='main';const lh=2.3,n=treads(S),rr=(W-3)/n,ri=(H-lh)/n,top=x=>lh+(x-3)*ri/rr;
  box(0,0,0,3,lh-.1,3,'wall');box(0,lh-.1,0,3.04,.1,3.05,'granite');for(let i=0;i<3;i++){const h=lh*(3-i)/4;box(0,0,3+i*.75,2.6,h-.08,.75,'wall');box(0,h-.08,3+i*.75,2.65,.08,.8,'granite')}
  {const p=[[3,lh-1.1],[3,lh]];for(let i=0;i<n;i++)p.push([3+i*rr,lh+(i+1)*ri-.08],[3+(i+1)*rr,lh+(i+1)*ri-.08]);p.push([W,H-1.1]);poly(p,3,'wall');for(let i=0;i<n;i++)box(3+i*rr-.06,lh+(i+1)*ri-.08,0,rr+.06,.08,3.05,'granite')}
  poly([[3.1,lh+1],[W-2.4,top(W-2.4)+1],[W-2.4,Math.min(H-.1,top(W-2.4)+3.1)],[3.1,lh+3.1]],.04,'glass',0,0,0,2.93);
  {const a=[3.1,lh+3.15],b=[W-2.4,top(W-2.4)+3.15],l=Math.hypot(b[0]-a[0],b[1]-a[1]);mesh(cyl(.06,.06,l,(a[0]+b[0])/2,(a[1]+b[1])/2,2.95,0,-Q+Math.atan2(b[1]-a[1],b[0]-a[0])),'steel')}
  const ux=W*.5+.6,un=x=>top(x)-1.1;poly([[3,0],[ux,0],[ux,un(ux)],[3,un(3)]],.08,'walnut',0,0,0,2.98);
  for(let x=3.15;x<ux;x+=.26)box(x,.05,3.06,.11,un(x)-.12,.06,'walnut');
  /* under the stairs, behind the counter */
  /* wall rack below the flight: one column per stair tread, each as tall as the stair above it allows */
  {const b=by.back,nc=Math.round((W-b.x)/rr),rh=1.22,th=.08,kinds=['plate','teapot','thermos','stack','hotpot','bowl','plate','vase','cooker','teapot','plate'];at(0,0);box(ux+.02,0,0,b.x-ux-.02,un(ux)-.05,.06,'walnut');
    for(let c=0;c<nc;c++){const x=b.x+c*rr,ht=un(x)-.03,bays=Math.max(1,Math.floor((ht-.1+.15)/rh));at(0,0);box(x,0,0,rr,ht,.05,'walnut');box(x,0,0,th,ht,1,'lac');if(c===nc-1)box(x+rr-th,0,0,th,ht,1,'lac');box(x,ht-th,0,rr,th,1.03,'lac');
      for(let k=0;k<bays;k++){const y=.1+k*rh,up=k===bays-1?ht-th:y+rh;box(x+th,y,0,rr-th,th,1,'lac');box(x+th+.05,up-.035,.8,rr-th-.1,.035,.05,'led');const room=up-y-th,t=kinds[(c*4+k*3)%kinds.length],sc=Math.min(1.15,(rr-th-.12)/P[t].sp,(room-.08)/P[t].h);if(sc>.45)stand(t,x+th+(rr-th)/2,y+th,.52,inkFor(t),sc)}}}
  const mid=i=>D-i.f-i.d/2;let i=by.counter;
  at(i.x+i.w/2,D-i.f-i.d);{const l=i.w,r=1.9,x0=-l/2+r,
    quarter=(q,y,h,m)=>{const c=new THREE.Shape();c.moveTo(r,0);c.lineTo(r-q,0);c.absarc(r,0,q,Math.PI,Q,true);c.closePath();const g=new THREE.ExtrudeGeometry(c,{depth:h,bevelEnabled:false,curveSegments:28}),p=g.attributes.uv;if(MATS[m].s)for(let n=0;n<p.count;n++)p.setXY(n,p.getX(n)/MATS[m].s[0],p.getY(n)/MATS[m].s[1]);g.rotateX(Q).translate(-l/2,y+h,0);mesh(g,m)},
    around=(q,step,w,h,d,y,m)=>{const n=Math.floor(q*Q/step);for(let j=0;j<n;j++){const t=(j+.5)/n*Q,nx=-Math.cos(t),nz=Math.sin(t);mesh(new THREE.BoxGeometry(w,h,d).rotateY(Math.atan2(nx,nz)).translate(x0+nx*q,y+h/2,nz*q),m)}};
    box(x0,.25,.5,l/2-x0-.08,3,1.24,'walnut');quarter(r-.16,.25,3,'walnut');quarter(r-.4,0,.25,'black');quarter(r,3.25,.14,'quartz');
    around(r-.125,.2,.11,2.98,.07,.25,'walnut');around(r-.22,.1,.105,.03,.05,.2,'led');
    for(let x=x0+.05;x<l/2-.12;x+=.2)box(x,.25,1.74,.11,2.98,.07,'walnut');box(x0,0,.6,l/2-x0-.15,.25,1.05,'black');box(x0,.2,1.67,l/2-x0-.2,.03,.05,'led');box(x0,3.25,.4,l/2-x0,.14,1.5,'quartz');box(l/2-.1,0,.4,.1,3.25,1.5,'quartz');
    box(l/2-1.6,3.7,.95,1.25,.8,.05,'black');box(l/2-1.55,3.75,.945,1.15,.7,.004,'screen');mesh(cyl(.04,.04,.35,l/2-.97,3.55,.98),'black');box(l/2-1.25,3.39,.8,.55,.03,.4,'black');box(l/2-2.3,3.39,1.1,.45,.22,.5,'black');
    put('vase',-l/2+1.1,3.39,.75,'#f4f2ed');put('teapot',-l/2+2.5,3.39,1.15,'#27468f');put('mug',-l/2+3.2,3.39,.95,'#27468f',0,1,-.5);put('mug',-l/2+3.4,3.39,1.4,'#27468f',0,1,-.3);
    for(const x of[-l/2+1.9,.45,l/2-1.2]){const py=H-3.4;mesh(cyl(.012,.012,H-py-.25,x,(H+py+.25)/2,1.15),'black');mesh(la([[.05,.45],[.09,.42],[.33,.03],[.35,0],[.33,0],[.07,.4]],28).translate(x,py,1.15),'brass');mesh(new THREE.SphereGeometry(.11,12,8).translate(x,py+.18,1.15),'bulb')}}
  /* left wall */
  i=by.kit;at(.02,mid(i),Q);if(S.seat){unit(i.d,.95,5.5,8,2,3,'lac',['degset','pateela','cooker'],{open:1,post:'brass',th:.07}),stock(i.d,.95)}else unit(i.d,1.25,.35,8.1,5,3,'lac',['pateela','cooker','degset','pan'],{open:1,post:'brass',th:.09});
  const mixed=['plate','bowl','mug','teapot','stack','plate','hotpot','thermos','vase'],kitchen=['degset','cooker','pateela','hotpot','thermos','stack','teapot','plate'];
  i=by.cubes;at(0,mid(i),Q);{const l=i.d;base(l,1.25);unit(l,1.25,2.8,8.1,4,Math.max(2,Math.round(l/2.5)),'lac',kitchen,{back:'walnut'});stock(l,1.25)}
  /* right wall */
  i=by.rack;at(W,mid(i),-Q);{const l=i.d,nc=Math.max(3,Math.round(l/3.2));base(l,2);unit(l,1.25,2.8,8.1,4,nc,'lac',mixed,{back:'walnut'});stock(l,1.25);for(const e of[-l/2-.08,l/2]){box(e,2.8,0,.08,LH-2.8,1.3,'walnut');box(e,0,0,.08,2.8,2,'walnut')}}
  i=by.steps;at(W-2,mid(i),-Q);for(let q=0;q<2;q++){const h=.75*(2-q),z=q*.6;box(-i.d/2,0,z,i.d,h-.07,.57,'walnut');box(-i.d/2-.03,h-.07,z,i.d+.06,.07,.62,'lac');box(-i.d/2+.1,h-.1,z+.57,i.d-.2,.025,.03,'led');row(-i.d/2+.15,i.d/2-.15,h,z+.31,1.1,q?['mug','bowl']:['teapot','hotpot','thermos'])}
  for(let q=0;by['t'+q];q++){i=by['t'+q];at(i.x+i.w/2,D-i.f-i.d);box(-1,2.35,0,2,.1,1.25,'quartz');for(const a of[-.97,.89])for(const b of[.03,1.14])box(a,0,b,.08,2.35,.08,'black');box(-.93,.7,.08,1.86,.06,1.09,'lac');const c=['#27468f','#2f5a48','#f4f2ed','#3b3e43'][q];put('teapot',-.5,2.45,.6,c);for(const m of[[.12,.38],[.2,.86],[.55,.95]])put('mug',m[0],2.45,m[1],c,0,1,-.4);q%2?put('cooker',.62,2.45,.42,0,0,.85):put('vase',.66,2.45,.42,'#f4f2ed');put('stack',-.45,.76,.6,'#f4f2ed');put('pateela',.45,.76,.6,0,0,.9)}
  /* double rack: two shelf units back to back, stone cap, closed ends */
  for(const id of['island','island2'])if(by[id]){i=by[id];const fe=S.rack==='iron',m0=fe?'iron':'lac',m1=fe?'iron':'walnut',cap=fe?'iron':'quartz',o=fe?{open:1,post:'black'}:{back:'walnut'},ec=.85,l=i.d-ec,zc=mid(i)-ec/2,w=i.w,cx=i.x+w/2,nc=Math.max(2,Math.round(l/2.5));
    [Q,-Q].forEach((r,n)=>{at(cx,zc,r);unit(l,w/2,.3,4.2,3,nc,m0,n?['degset','cooker','stack','hotpot','pateela']:['plate','mug','bowl','teapot','hotpot','thermos'],o);if(fe)box(-l/2,.3,0,l,3.9,.04,'ironback');box(-l/2+.05,0,0,l-.1,.3,w/2-.12,'black')});
    /* shelves on the end that faces the gate */
    at(cx,zc+l/2+.05,0);unit(w,ec-.1,.3,4.2,3,2,m0,null,{...o,single:['hotpot','plate','teapot','degset','plate','bowl']});box(-w/2+.05,0,0,w-.1,.3,ec-.25,'black');if(fe)box(-w/2,.3,0,w,3.9,.04,'ironback');
    at(cx,zc,Q);box(l/2,0,-w/2-.02,.09,4.23,w+.04,m1);box(-l/2-ec,4.2,-w/2-.05,l+ec+.12,.11,w+.1,cap);
    const Y=4.31;if(id==='island'){put('vase',-l/2+.6,Y,0,'#f4f2ed',0,.8);put('teapot',.3,Y,0,'#27468f');put('mug',1.05,Y,.2,'#27468f',0,1,-.5);put('bowl',l/2-.7,Y,0,'#2f5a48',0,1.25)}else{put('bowl',-l/2+.5,Y,0,'#f4f2ed',0,1.3);put('stack',.2,Y,0,'#f4f2ed');put('vase',l/2-.7,Y,0,'#2f5a48',0,.7)}}
  /* shop seating: wall bench, two stools, small table */
  if(by.sofa){i=by.sofa;G='main';const l=i.d,n=Math.round(l/1.9),soft=(x,y,z,a,h,d,m,b=.06,tilt=0)=>{const p=new THREE.Shape(),u=a/2-b,v=h/2-b;p.moveTo(-u,-v);p.lineTo(u,-v);p.lineTo(u,v);p.lineTo(-u,v);p.closePath();mesh(new THREE.ExtrudeGeometry(p,{depth:d-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:5}).translate(0,0,-(d-2*b)/2).rotateX(tilt).translate(x+a/2,y+h/2,z+d/2),m)};
    at(0,mid(i),Q);box(-l/2+.1,0,0,l-.2,.3,1.4,'black');box(-l/2,.3,0,l,.9,1.6,'lac');box(-l/2,1.2,0,l,.06,1.66,'walnut');box(-l/2,1.26,0,l,1.95,.1,'walnut');
    for(let q=0;q<n;q++){const c=l/n;soft(-l/2+q*c+.02,1.26,.3,c-.04,.3,1.38,'cushion');soft(-l/2+q*c+.02,1.66,.1,c-.04,1.4,.24,'cushion',.06,-.07)}
    at(0,mid(i));mesh(cyl(.55,.55,.07,3.05,1.55,0),'quartz');mesh(cyl(.045,.045,1.5,3.05,.78,0),'brass');mesh(cyl(.36,.36,.05,3.05,.03,0),'brass');put('teapot',3,1.59,-.15,'#f4f2ed',0,.62,.4);put('mug',3.3,1.59,.2,'#f4f2ed',0,.75,-.4);
    if(W>=18)for(const z of[-1.35,1.35]){mesh(cyl(.6,.6,.28,4.65,1.42,z),'cushion');mesh(cyl(.6,.6,.07,4.65,1.24,z),'walnut');for(let q=0;q<4;q++){const t=q*Q+Q/2;mesh(cyl(.035,.035,1.22,4.65+Math.cos(t)*.42,.61,z+Math.sin(t)*.42),'brass')}}}
  /* CCTV cameras */
  for(const c of cams(S)){G=c.out?'front':'main';const d=new THREE.Vector3(...c.to).sub(new THREE.Vector3(...c.at)).normalize();cur=new THREE.Matrix4().compose(new THREE.Vector3(...c.at),new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,0,1),d),new THREE.Vector3(1,1,1));mesh(cyl(.14,.14,.5,0,0,0,Q),'porc');mesh(cyl(.115,.115,.02,0,0,.26,Q),'black');at(c.at[0],c.at[2],0,c.at[1]);const st=c.out?.5:H-c.at[1];c.n===2?box(.05,-.05,-.05,.35,.1,.1,'porc'):mesh(cyl(.035,.035,st,0,st/2+.05,-.06),'porc')}
  G='main';
  /* a small bay of the fascia line, pavement, and the street seen through the glass */
  G='out';at(0,0);box(-60,-1.7,D+3,W+120,.2,8,'pave');box(-60,-1.7,-20,60-.7,.2,D+23,'pave');box(W+.7,-1.7,-20,60,.2,D+23,'pave');box(-60,-1.75,D+11,W+120,.15,26,'road');box(-60,-1.7,D+37,W+120,.2,40,'pave');
  for(let q=0;q<6;q++){const x=-44+q*18,h=13+[2,0,4,1,3,0][q];box(x,-1.5,D+46,17.6,h,14,'plaster');for(let e=0;e<2;e++)box(x+1+e*8,-1.2,D+45.9,7,8.5,.12,'shutter')}
  G='near';box(-19,-1.5,-.6,18.35,H+4,D+.9,'plaster');box(W+.65,-1.5,-.6,18.35,H+4,D+.9,'plaster');box(-17,-1.2,D+.3,14,8.6,.1,'shutter');box(W+3,-1.2,D+.3,14,8.6,.1,'shutter');box(-.6,H+.5,-.6,W+1.2,2.5,D+.5,'plaster');
  return{L,groups,insts,P};
}
export const merge=(THREE,a)=>{const g=new THREE.BufferGeometry();for(const [k,s] of[['position',3],['normal',3],['uv',2]]){let n=0;for(const q of a)n+=q.attributes[k].count*s;const o=new Float32Array(n);n=0;for(const q of a){o.set(q.attributes[k].array,n);n+=q.attributes[k].count*s}g.setAttribute(k,new THREE.BufferAttribute(o,s))}return g};
/* cameras for the stills, in the default 20 x 20 x 12 shop */
export const SHOTS={
  bahar:{p:[5.6,5,41],l:[10.2,5.3,20],fov:44,dusk:1},
  andar:{p:[9,6,19.5],l:[9,3.7,4],fov:68},
  seerhi:{p:[1.7,8,4.4],l:[11.5,2.2,15],fov:68},
  kona:{p:[17.3,6.4,19.4],l:[7,2.9,7],fov:66},
  sofa:{p:[9.3,5.7,13],l:[1.6,2.3,16.3],fov:60},
  counter:{p:[9,5.7,10.8],l:[12.7,4,1.5],fov:62},
  beech:{p:[2.4,6.3,19.3],l:[8.8,2.3,10],fov:64},
  loha:{p:[2.4,6.3,19.3],l:[8.8,2.3,10],fov:64,S:{rack:'iron'}},
  rack:{p:[14.2,5.7,6],l:[18.1,3.2,14],fov:66},
  baayan:{p:[8.6,5.9,6.4],l:[.6,3.4,13],fov:62},
  wapis:{p:[9,6,5.5],l:[10,3.7,20],fov:68},
  upar:{p:[10,31,37],l:[10,1.4,10.2],fov:41,open:1}
};
/* what each CCTV camera sees: 100 degrees wide, from just in front of its lens */
export const eye=c=>{const d=c.to.map((x,i)=>x-c.at[i]),l=Math.hypot(...d);return c.at.map((x,i)=>x+d[i]/l*.4)};
for(const c of cams(DEF))SHOTS['cam'+c.n]={p:eye(c),l:c.to,fov:73.4};
