/* Camera positions, and a line-of-sight check of the walkable floor against racks, counter, stairs and beam. */
import {layout,cams,loft} from './scene.js';
export const HFOV=100,VFOV=56; // a common 2.8 mm lens
export function check(S){
  const {w:W,d:D,h:H}=S,L=layout(S),by=Object.fromEntries(L.map(i=>[i.id,i])),B=[],add=(x0,x1,y0,y1,z0,z1)=>B.push([x0,y0,z0,x1,y1,z1]),it=(i,y1,y0=0)=>add(i.x,i.x+i.w,y0,y1,D-i.f-i.d,D-i.f);
  const LH=loft(S);it(by.kit,LH,S.seat?5.5:0);it(by.cubes,LH);it(by.steps,1.5);add(W-2,W,0,2.8,D-by.rack.f-by.rack.d,D-by.rack.f);add(W-1.3,W,2.8,LH,D-by.rack.f-by.rack.d,D-by.rack.f);add(by.counter.x,W-2.6,0,3.4,3.4,4.9);if(by.sofa)it(by.sofa,1.6);for(const k of['island','island2'])if(by[k])it(by[k],4.35);
  add(0,W,H-.95,H,D*.47-.5,D*.47+.5);add(0,3,0,2.3,0,3);add(0,2.6,0,1.7,3,5.2);
  const sl=(H-2.3)/(W-3),ux=W*.5+.6,N=30;for(let q=0;q<N;q++){const a=3+(W-3)*q/N,b=3+(W-3)*(q+1)/N;add(a,b,a<ux?0:2.3+(a-3)*sl-1.1,2.3+(b-3)*sl,0,3)}
  for(let q=0;q<12;q++){const a=by.back.x+by.back.w*q/12;add(a,a+by.back.w/12,0,2.3+(a-3)*sl-1.1,0,1)}
  const nrm=v=>{const l=Math.hypot(...v);return v.map(x=>x/l)},cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  const see=(c,p)=>{const d=p.map((x,i)=>x-c.at[i]),f=nrm(c.to.map((x,i)=>x-c.at[i])),r=nrm(cr(f,[0,1,0])),u=cr(r,f),z=dot(d,f);if(z<=0||Math.abs(dot(d,r)/z)>Math.tan(HFOV*Math.PI/360)||Math.abs(dot(d,u)/z)>Math.tan(VFOV*Math.PI/360))return false;
    for(const b of B){let lo=.02,hi=.985;for(let k=0;k<3;k++){const o=c.at[k],v=d[k]||1e-9;let a=(b[k]-o)/v,e=(b[k+3]-o)/v;if(a>e)[a,e]=[e,a];lo=Math.max(lo,a);hi=Math.min(hi,e)}if(hi>lo)return false}return true};
  const solid=(x,z)=>B.some(b=>b[1]<3.5&&b[4]>.5&&x>b[0]-.3&&x<b[3]+.3&&z>b[2]-.3&&z<b[5]+.3)||L.some(i=>/^t\d/.test(i.id)&&x>i.x-.3&&x<i.x+i.w+.3&&z>D-i.f-i.d-.3);
  const C=cams(S).filter(c=>!c.out),cells=[];for(let x=.5;x<W;x+=.5)for(let z=.5;z<D;z+=.5)if(!solid(x,z))cells.push([x,z,C.filter(c=>see(c,[x,3.5,z])).map(c=>c.n)]);
  return{cells,pct:cells.filter(c=>c[2].length).length/cells.length,two:cells.filter(c=>c[2].length>1).length/cells.length}}
