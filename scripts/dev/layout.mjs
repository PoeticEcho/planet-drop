const DEG = Math.PI/180;
function makeTurtle(x,z,th){ const st={x,z,th,s:0}; const pts=[]; const push=()=>pts.push({x:st.x,z:st.z,th:st.th,s:st.s});
  return { st, pts,
   straight(len){ const n=Math.max(1,Math.round(len/0.8)); const ds=len/n; for(let i=0;i<n;i++){ st.x+=Math.cos(st.th)*ds; st.z+=Math.sin(st.th)*ds; st.s+=ds; push(); } return this; },
   arc(dTh,R){ const n=Math.max(2,Math.ceil(Math.abs(dTh)/0.05)); const step=dTh/n; const sg=Math.sign(dTh); const L=[-Math.sin(st.th),Math.cos(st.th)];
     const cx=st.x+sg*R*L[0], cz=st.z+sg*R*L[1]; const ds=Math.abs(dTh)*R/n; for(let i=0;i<n;i++){ const th=st.th+step*(i+0.5); const LL=[-Math.sin(th),Math.cos(th)]; st.x=cx-sg*R*LL[0]; st.z=cz-sg*R*LL[1]; st.s+=ds; push(); } st.th+=dTh; return this; },
   mark(label){ pts[pts.length-1].label=label; console.log(label.padEnd(10), 'x',st.x.toFixed(1),'z',st.z.toFixed(1),'th',(st.th/DEG).toFixed(0),'s',st.s.toFixed(1)); return this; }
  }; }
const t = makeTurtle(-16,-11,0);
t.straight(26).mark('startEnd');
t.arc(90*DEG,5.5).mark('c1');
t.straight(8).mark('r-straight');
t.arc(90*DEG,5.5).mark('c2');
t.straight(5).mark('top');
t.arc(-50*DEG,5).straight(2).arc(100*DEG,5).straight(2).arc(-50*DEG,5).mark('chicane');
t.straight(3).mark('A');
t.arc(90*DEG,8).mark('B');
t.straight(4.2+7.5).mark('boostEnd');
t.arc(180*DEG,5.6).mark('hairpin');
t.straight(4).mark('g2');
t.straight(13).mark('END');
const xs=t.pts.map(p=>p.x), zs=t.pts.map(p=>p.z);
console.log('bbox x',Math.min(...xs).toFixed(1),Math.max(...xs).toFixed(1),'z',Math.min(...zs).toFixed(1),Math.max(...zs).toFixed(1),'len',t.st.s.toFixed(1));
// crossing check: any pair of nodes with s gap > 8 and 3D horizontal dist < 2.5
const pts=t.pts.map((p,i)=>({...p,y:13-0.047*p.s,i}));
let worst=[];
for(let i=0;i<pts.length;i+=2)for(let j=i+4;j<pts.length;j+=2){ if(Math.abs(pts[i].s-pts[j].s)<6) continue; const d=Math.hypot(pts[i].x-pts[j].x,pts[i].z-pts[j].z); if(d<3.2){ worst.push([pts[i].s.toFixed(0),pts[i].x.toFixed(1),pts[i].z.toFixed(1),pts[i].y.toFixed(1),'|',pts[j].s.toFixed(0),pts[j].x.toFixed(1),pts[j].z.toFixed(1),pts[j].y.toFixed(1),'dh',(pts[i].y-pts[j].y).toFixed(1),'d',d.toFixed(1)]); } }
const seen=new Set(); for(const w of worst){ const k=w[0]+'>'+w[4]; if(!seen.has(k)){ seen.add(k); console.log('near:', w.join(' ')); } }
console.log('END pos', t.st.x.toFixed(1), t.st.z.toFixed(1));
