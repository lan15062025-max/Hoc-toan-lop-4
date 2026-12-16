/* ==========================================================
   ĐẢO TOÁN 4 — bám mục lục SGK Toán 4 – Kết nối tri thức
   (tập một: chủ đề 1–7, bài 1–37 · tập hai: chủ đề 8–13, bài 38–73)
   Câu hỏi do máy sinh ngẫu nhiên, đáp án do máy TÍNH (không gõ tay),
   mỗi lần chơi là một bộ câu mới.
   ========================================================== */
let SEED=7;
const rnd=()=>STILL?((SEED=SEED*16807%2147483647)/2147483647):Math.random();
const R=(a,b)=>a+Math.floor(rnd()*(b-a+1));
const one=a=>a[Math.floor(rnd()*a.length)];
const mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const nf=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g," ");
const gcd=(a,b)=>b?gcd(b,a%b):a;
const fr=(a,b)=>{const g=gcd(a,b);return b/g===1?String(a/g):`${a/g}/${b/g}`;};
const fval=s=>{s=String(s).replace(/\s/g,"");const m=s.match(/^(\d+)\/(\d+)$/);if(m)return +m[2]?m[1]/m[2]:NaN;return /^\d+$/.test(s)?+s:NaN;};
const ROMAN=n=>{let s="";for(const [k,r] of [[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]])while(n>=k){s+=r;n-=k;}return s;};
const SO=["không","một","hai","ba","bốn","năm","sáu","bảy","tám","chín"];
const MAU=["","","hai","ba","tư","năm","sáu","bảy","tám","chín","mười"];

/* Q(câu có dấu ?, đáp án, các phương án sai, tuỳ chọn)
   kind: n = số (điền: so chữ số) · f = phân số (điền: chấp nhận phân số bằng nhau)
         fx = phân số đúng y hệt · t = chữ (chỉ chọn, không điền) */
function Q(t,a,w,o={}){
  a=String(a); const kind=o.kind||"n", seen=new Set([a]), ws=[];
  for(const x0 of w){ const x=String(x0);
    if(seen.has(x)) continue;
    if(kind==="f"&&Math.abs(fval(x)-fval(a))<1e-9) continue;
    if(kind==="n"&&x.replace(/\D/g,"")===a.replace(/\D/g,"")) continue;
    if(kind==="n"&&/^-/.test(x)) continue;
    seen.add(x); ws.push(x); }
  if(ws.length<3&&kind==="n"&&/^\d[\d ]*$/.test(a)){ const n=+a.replace(/\D/g,"");
    for(const c of [n+1,n+10,n-1,n-10,n+100,n+2,n*10]){ const s=nf(c); if(c>=0&&!seen.has(s)&&ws.length<3){seen.add(s);ws.push(s);} } }
  return {t,a,w:ws.slice(0,3),fig:o.fig||"",kind,fill:o.fill!==false&&kind!=="t",s:o.s};
}
const T_=(t,a,w,o={})=>Q(t,a,w,{...o,kind:"t"});

/* ---------- HÌNH VẼ ---------- */
function angleSVG(d,proto){
  const cx=110,cy=118,r=88, rad=d*Math.PI/180, x2=cx+r*Math.cos(rad), y2=cy-r*Math.sin(rad);
  let p="";
  if(proto){
    p+=`<path d="M${cx-100} ${cy} A100 100 0 0 1 ${cx+100} ${cy} Z" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>`;
    for(let a=0;a<=180;a+=10){const t=a*Math.PI/180,L=a%30?7:12;p+=`<line x1="${cx+100*Math.cos(t)}" y1="${cy-100*Math.sin(t)}" x2="${cx+(100-L)*Math.cos(t)}" y2="${cy-(100-L)*Math.sin(t)}" stroke="#0369a1" stroke-width="${a%30?1.2:2}"/>`;
      if(a%30===0)p+=`<text x="${cx+80*Math.cos(t)}" y="${cy-80*Math.sin(t)+4}" text-anchor="middle" font-size="11" font-weight="700" fill="#0c4a6e" font-family="Segoe UI,Arial">${a}</text>`;}
  }
  const ar=26, ax=cx+ar*Math.cos(rad), ay=cy-ar*Math.sin(rad);
  const arc=d===90?`<path d="M${cx+16} ${cy} V${cy-16} H${cx}" fill="none" stroke="#ef4444" stroke-width="2.5"/>`:`<path d="M${cx+ar} ${cy} A${ar} ${ar} 0 0 0 ${ax} ${ay}" fill="none" stroke="#ef4444" stroke-width="3"/>`;
  return `<svg viewBox="0 0 220 130" role="img" aria-label="góc"><g>${p}</g>${arc}
  <line x1="${cx}" y1="${cy}" x2="${cx+r+6}" y2="${cy}" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>
  <line x1="${cx}" y1="${cy}" x2="${x2}" y2="${y2}" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>
  <circle cx="${cx}" cy="${cy}" r="4.5" fill="#f97316"/><text x="${cx-6}" y="${cy+12}" font-size="12" font-weight="800" text-anchor="end" font-family="Segoe UI,Arial">O</text></svg>`;
}
function linesSVG(type){
  const rot=R(-25,25), L=(x1,y1,x2,y2,c)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`;
  let g="";
  if(type==="song") g=L(20,45,200,70,"#2563eb")+L(20,95,200,120,"#ef4444");
  else if(type==="vuong") g=L(30,75,190,75,"#2563eb")+L(110,8,110,142,"#ef4444");
  else g=L(25,110,195,40,"#2563eb")+L(60,15,150,140,"#ef4444");
  return `<svg viewBox="0 0 220 150" role="img" aria-label="hai đường thẳng"><g transform="rotate(${rot} 110 75)">${g}</g></svg>`;
}
function shapeSVG(type){
  const P={binhhanh:"60,25 195,25 160,110 25,110",thoi:"35,22 135,22 195,102 95,102",chunhat:"35,30 185,30 185,105 35,105",vuong:"72,18 152,18 152,98 72,98"}[type];
  return `<svg viewBox="0 0 220 125" role="img" aria-label="hình"><polygon points="${P}" fill="#fde68a" stroke="#b45309" stroke-width="4" stroke-linejoin="round"/></svg>`;
}
function fracSVG(k,n){
  let g="";
  if(n<=8&&rnd()<.5){ // hình tròn chia đều
    for(let i=0;i<n;i++){const a1=(i/n)*2*Math.PI-Math.PI/2,a2=((i+1)/n)*2*Math.PI-Math.PI/2;
      g+=`<path d="M110 62 L${110+52*Math.cos(a1)} ${62+52*Math.sin(a1)} A52 52 0 0 1 ${110+52*Math.cos(a2)} ${62+52*Math.sin(a2)} Z" fill="${i<k?"#f97316":"#fff"}" stroke="#7c2d12" stroke-width="2.5"/>`;}
  } else { const w=180/n;
    for(let i=0;i<n;i++) g+=`<rect x="${20+i*w}" y="30" width="${w}" height="64" fill="${i<k?"#22c55e":"#fff"}" stroke="#14532d" stroke-width="2.5"/>`;
  }
  return `<svg viewBox="0 0 220 124" role="img" aria-label="hình chia phần">${g}</svg>`;
}
function barSVG(lab,val,unit){
  const max=Math.max(...val), top=Math.ceil(max/10)*10, H=110, bw=34;
  let g=`<line x1="40" y1="12" x2="40" y2="130" stroke="#334155" stroke-width="2"/><line x1="40" y1="130" x2="236" y2="130" stroke="#334155" stroke-width="2"/>`;
  for(let v=0;v<=top;v+=10){const y=130-v/top*H;g+=`<line x1="36" y1="${y}" x2="236" y2="${y}" stroke="#e2e8f0"/><text x="32" y="${y+4}" text-anchor="end" font-size="10" fill="#475569" font-family="Segoe UI,Arial">${v}</text>`;}
  const col=["#3b82f6","#f97316","#22c55e","#a855f7"];
  lab.forEach((l,i)=>{const x=58+i*46,h=val[i]/top*H;g+=`<rect x="${x}" y="${130-h}" width="${bw}" height="${h}" rx="4" fill="${col[i]}"/><text x="${x+bw/2}" y="${126-h}" text-anchor="middle" font-size="11" font-weight="800" font-family="Segoe UI,Arial">${val[i]}</text><text x="${x+bw/2}" y="145" text-anchor="middle" font-size="12" font-weight="800" font-family="Segoe UI,Arial">${l}</text>`;});
  return `<svg viewBox="0 0 250 150" role="img" aria-label="biểu đồ cột">${g}<text x="44" y="10" font-size="10" fill="#475569" font-family="Segoe UI,Arial">${unit}</text></svg>`;
}

/* ---------- SINH CÂU HỎI THEO BÀI ---------- */
const distinct=(k,from=1)=>mix([1,2,3,4,5,6,7,8,9,0].filter(x=>x>=from||x===0&&from===0)).slice(0,k);
const G1={
 so100k(){ const d=mix([1,2,3,4,5,6,7,8,9]).slice(0,5), n=+d.join("");
   if(rnd()<.5) return Q(`Số gồm ${d[0]} chục nghìn, ${d[1]} nghìn, ${d[2]} trăm, ${d[3]} chục và ${d[4]} đơn vị viết là ?`,nf(n),[nf(+[d[0],d[1],d[2],d[4],d[3]].join("")),nf(+[d[1],d[0],d[2],d[3],d[4]].join("")),nf(+[d[0],d[1],d[3],d[2],d[4]].join(""))]);
   const k=R(0,4), x=d[k], v=x*10**(4-k);
   return Q(`Giá trị của chữ số ${x} trong số ${nf(n)} là ?`,nf(v),[nf(x*10**((4-k+1)%5)),nf(x*10**((4-k+4)%5)),String(x)]);},
 pt100k(){ const o=R(0,3);
   if(o===0){const a=R(10000,60000),b=R(1000,39999),s=a+b;return Q(`${nf(a)} + ${nf(b)} = ?`,nf(s),[nf(s-10),nf(s-1000),nf(s+100)]);}
   if(o===1){const a=R(40000,99999),b=R(1000,a-1000),s=a-b;return Q(`${nf(a)} − ${nf(b)} = ?`,nf(s),[nf(s+10),nf(s+1000),nf(s-100)]);}
   if(o===2){const k=R(2,5),a=R(1000,Math.floor(99999/k)),s=a*k;return Q(`${nf(a)} × ${k} = ?`,nf(s),[nf(s+10),nf(s-k*10),nf(a*(k+1))]);}
   const k=R(2,9),q=R(1000,Math.floor(99999/k));return Q(`${nf(q*k)} : ${k} = ?`,nf(q),[nf(q+1),nf(q*10),nf(q-10)]);},
 chanle(){ const e=R(500,49999)*2;
   if(rnd()<.35) return Q(`Số chẵn liền sau số ${nf(e)} là ?`,nf(e+2),[nf(e+1),nf(e+4),nf(e-2)]);
   if(rnd()<.5) return Q(`Trong các số dưới đây, số chẵn là ?`,nf(e),[nf(e+1),nf(e-1),nf(e+3)],{fill:false,s:x=>`Số ${x} là số chẵn.`});
   const o=e+1; return Q(`Trong các số dưới đây, số lẻ là ?`,nf(o),[nf(o+1),nf(o-1),nf(o+3)],{fill:false,s:x=>`Số ${x} là số lẻ.`});},
 bieuthuc(){ const f=R(0,2);
   if(f===0){const a=R(10,90),b=R(2,9),c=R(2,9);return Q(`Với a = ${a}, b = ${b}, c = ${c} thì giá trị của biểu thức a + b × c là ?`,a+b*c,[(a+b)*c,a*b+c,a+b+c]);}
   if(f===1){const a=R(10,40),b=R(5,30),c=R(2,6);return Q(`Với m = ${a}, n = ${b}, p = ${c} thì giá trị của biểu thức (m + n) × p là ?`,(a+b)*c,[a+b*c,a*c+b,(a+b)*(c+1)]);}
   const a=R(12,40),b=R(2,9),c=R(5,20);return Q(`Với a = ${a}, b = ${b}, c = ${c} thì giá trị của biểu thức a × b − c là ?`,a*b-c,[a*(b-c)>0?a*(b-c):a*b+c,a*b+c,a*b]);},
 babuoc(){
   if(rnd()<.5){const x=R(3,6),y=R(12,30),z=R(5,Math.floor(x*y/2)),w=R(5,40);
     return Q(`Có ${x} thùng nước, mỗi thùng ${y} chai. Cửa hàng bán đi ${z} chai, sau đó nhập thêm ${w} chai. Lúc này cửa hàng có ? chai nước.`,x*y-z+w,[x*y-z,x*y+z+w,x*y-z-w]);}
   const x=R(2,4),p=R(15,25)*1000,y=R(1,2),q=R(18,25)*1000,M=200000,s=M-x*p-y*q;
   return Q(`Mẹ mua ${x} kg gạo, mỗi ki-lô-gam giá ${nf(p)} đồng và ${y} kg đường, mỗi ki-lô-gam giá ${nf(q)} đồng. Mẹ đưa cô bán hàng ${nf(M)} đồng. Cô trả lại mẹ ? đồng.`,nf(s),[nf(M-x*p),nf(x*p+y*q),nf(M-(x+y)*p)]);}
};
const G2={
 dogoc(){ if(rnd()<.3){ return rnd()<.5?Q(`Góc bẹt bằng ?`,"180°",["90°","360°","100°"]):Q(`Góc vuông bằng ?`,"90°",["180°","60°","100°"]); }
   const d=one([30,60,90,120,150]);
   return Q(`Dùng thước đo góc: góc đỉnh O trong hình có số đo là ?`,`${d}°`,[`${180-d}°`,`${d+30}°`,`${d-10}°`,`${d+10}°`],{fig:angleSVG(d,true)});},
 loaigoc(){ const N=["góc nhọn","góc vuông","góc tù","góc bẹt"];
   if(rnd()<.4){ const h=one([1,2,3,4,5,6,7,8,9,10,11]), t=[1,2,10,11].includes(h)?0:[3,9].includes(h)?1:h===6?3:2;
     return T_(`Lúc ${h} giờ đúng, kim giờ và kim phút tạo thành ?`,N[t],N.filter((_,i)=>i!==t),{fig:clockSVG(h,0)}); }
   const t=R(0,3), d=[R(3,8)*10,90,R(10,17)*10,180][t];
   return T_(`Góc đỉnh O trong hình là ?`,N[t],N.filter((_,i)=>i!==t),{fig:angleSVG(d,false)});}
};
const HANG=["đơn vị","chục","trăm","nghìn","chục nghìn","trăm nghìn","triệu","chục triệu","trăm triệu"];
const G3={
 hang(){ const len=R(6,9); let d=mix([0,1,2,3,4,5,6,7,8,9]).slice(0,len); if(d[0]===0)d.push(d.shift()); const n=+d.join("");
   let k; do{k=R(0,len-1);}while(d[len-1-k]===0); const x=d[len-1-k], f=R(0,2);
   if(f===0) return T_(`Trong số ${nf(n)}, chữ số ${x} thuộc hàng ?`,HANG[k],[HANG[k+1]||HANG[k-2],HANG[k-1]||HANG[k+2],HANG[(k+3)%9]]);
   if(f===1){const L=["lớp đơn vị","lớp nghìn","lớp triệu"],l=Math.floor(k/3);return T_(`Trong số ${nf(n)}, chữ số ${x} thuộc ?`,L[l],L.filter((_,i)=>i!==l));}
   return Q(`Giá trị của chữ số ${x} trong số ${nf(n)} là ?`,nf(x*10**k),[nf(x*10**(k+1)),nf(x*10**Math.max(0,k-1)),nf(x*10**(k+2))]);},
 docso(){ const m=R(1,9),b=R(1,9);
   if(rnd()<.5) return Q(`Số «${SO[m]} triệu ${SO[b]} trăm nghìn» viết là ?`,nf(m*1e6+b*1e5),[nf(m*1e6+b*1e4),nf(m*1e5+b*1e4),nf(m*1e7+b*1e5)]);
   const c=R(1,9); return Q(`Số gồm ${m} triệu, ${b} trăm nghìn và ${c} nghìn viết là ?`,nf(m*1e6+b*1e5+c*1e3),[nf(m*1e6+b*1e5+c*1e4),nf(m*1e5+b*1e4+c*1e3),nf(m*1e6+b*1e4+c*1e3)]);},
 lamtron(){ let n; do{n=R(120000,9899999);}while(Math.floor(n/10000)%10===5&&rnd()<.5); const a=Math.round(n/1e5)*1e5;
   return Q(`Làm tròn số ${nf(n)} đến hàng trăm nghìn ta được số ?`,nf(a),[nf(Math.floor(n/1e5)*1e5),nf(Math.ceil(n/1e5)*1e5),nf(Math.round(n/1e4)*1e4),nf(Math.round(n/1e6)*1e6)]);},
 sosanh(){
   if(rnd()<.4){ const d=mix([1,2,3,4,5,6,7,8,9]).slice(0,6), ns=[...new Set([0,1,2,3].map(()=>+mix(d).join("")))]; while(ns.length<4) ns.push(+mix(d).join("")); const L=[...new Set(ns)].slice(0,4); if(L.length<4) return G3.sosanh();
     const big=rnd()<.5, a=big?Math.max(...L):Math.min(...L), list=L.map(nf).join("; ");
     return Q(`Trong các số ${list}, số ${big?"lớn":"bé"} nhất là ?`,nf(a),L.filter(x=>x!==a).map(nf),{fill:false}); }
   const A=R(100000,9999999); let B=A, t=R(0,2);
   if(t===0){const s=String(A).split("");const i=R(1,s.length-1);s[i]=String((+s[i]+R(1,8))%10);B=+s.join("");} else if(t===1) B=R(100000,9999999);
   const sg=A>B?">":A<B?"<":"=";
   return T_(`${nf(A)} ? ${nf(B)}`,sg,["<",">","="].filter(x=>x!==sg));},
 dayso(){ const n=R(10000,999999), f=R(0,3);
   if(f===0) return Q(`Số liền sau của số ${nf(n)} là ?`,nf(n+1),[nf(n-1),nf(n+10),nf(n+2)]);
   if(f===1) return Q(`Số liền trước của số ${nf(n)} là ?`,nf(n-1),[nf(n+1),nf(n-10),nf(n-2)]);
   if(f===2) return Q(`Số tự nhiên bé nhất là ?`,"0",["1","10","100"]);
   return Q(`Trong dãy số tự nhiên, hai số liên tiếp hơn kém nhau ? đơn vị.`,"1",["2","10","0"]);}
};
const G4={
 khoiluong(){ const a=R(2,9),b=R(11,99), f=R(0,5);
   return [()=>Q(`${a} tấn = ? kg`,nf(a*1000),[nf(a*100),nf(a*10),nf(a*10000)]),
     ()=>Q(`${a} tạ = ? kg`,nf(a*100),[nf(a*10),nf(a*1000),nf(a)]),
     ()=>Q(`${a} yến = ? kg`,nf(a*10),[nf(a*100),nf(a),nf(a*1000)]),
     ()=>Q(`${a} tấn = ? tạ`,nf(a*10),[nf(a*100),nf(a*1000),nf(a)]),
     ()=>Q(`${a} tạ ${b} kg = ? kg`,nf(a*100+b),[nf(a*10+b),nf(a*1000+b),nf(a+b)]),
     ()=>Q(`${nf(a*1000)} kg = ? tấn`,a,[a*10,a*100,a+1])][f]();},
 dientich(){ const a=R(2,9),b=R(11,99), f=R(0,5);
   return [()=>Q(`${a} m² = ? dm²`,nf(a*100),[nf(a*10),nf(a*1000),nf(a*10000)]),
     ()=>Q(`${a} dm² = ? cm²`,nf(a*100),[nf(a*10),nf(a*1000),nf(a)]),
     ()=>Q(`${a} cm² = ? mm²`,nf(a*100),[nf(a*10),nf(a*1000),nf(a)]),
     ()=>Q(`${nf(a*100)} dm² = ? m²`,a,[a*10,a*100,a+100]),
     ()=>Q(`${a} m² ${b} dm² = ? dm²`,nf(a*100+b),[nf(a*10+b),nf(a*1000+b),nf(a+b)]),
     ()=>Q(`${a} m² = ? cm²`,nf(a*10000),[nf(a*100),nf(a*1000),nf(a*100000)])][f]();},
 thoigian(){ const a=R(2,9),b=R(5,55), f=R(0,4);
   if(f===0) return Q(`${a} phút = ? giây`,a*60,[a*100,a*10,a*60+60]);
   if(f===1) return Q(`${a} phút ${b} giây = ? giây`,a*60+b,[a*100+b,a*10+b,a+b]);
   if(f===2) return Q(`${a} thế kỉ = ? năm`,nf(a*100),[nf(a*10),nf(a*1000),nf(a)]);
   if(f===3) return Q(`${a*60} giây = ? phút`,a,[a*10,a*6,a+60]);
   let Y; do{Y=R(1001,2099);}while(Y%100===0); const c=Math.ceil(Y/100);
   return T_(`Năm ${Y} thuộc thế kỉ ?`,ROMAN(c),[ROMAN(c-1),ROMAN(c+1),ROMAN(c+2)]);}
};
const G5={
 cong(){ const a=R(100000,799999),b=R(10000,199999),s=a+b; return Q(`${nf(a)} + ${nf(b)} = ?`,nf(s),[nf(s-10),nf(s-1000),nf(s+100)]);},
 tru(){ const a=R(300000,999999),b=R(10000,a-10000),d=a-b; return Q(`${nf(a)} − ${nf(b)} = ?`,nf(d),[nf(d+10),nf(d+1000),nf(d-100)]);},
 tinhchat(){ const f=R(0,2);
   if(f===0){const a=R(100,9999),b=R(100,9999);return Q(`${nf(a)} + ${nf(b)} = ${nf(b)} + ?`,nf(a),[nf(b),nf(a+b),nf(a+1)]);}
   if(f===1){const a=R(10,999),b=R(10,999),c=R(10,999);return Q(`(${a} + ${b}) + ${c} = ${a} + (${b} + ?)`,c,[a,b,a+b]);}
   const A=R(101,899), C=1000-A, B=R(100,999); return Q(`Tính bằng cách thuận tiện: ${A} + ${B} + ${C} = ?`,nf(A+B+C),[nf(A+B+C-100),nf(A+B+C+100),nf(A+B)]);},
 tonghieu(){ const f=R(0,3);
   if(f<2){const big=R(40,500),small=R(10,big-6),S=big+small,D=big-small;
     return f===0?Q(`Tổng hai số là ${S}, hiệu hai số là ${D}. Số lớn là ?`,big,[small,S-D,(S+D)]):Q(`Tổng hai số là ${S}, hiệu hai số là ${D}. Số bé là ?`,small,[big,S-D,(S-D)/2+D]);}
   if(f===2){const big=R(40,120),small=R(20,big-4),S=big+small,D=big-small;return Q(`Hai lớp 4A và 4B trồng được ${S} cây. Lớp 4A trồng nhiều hơn lớp 4B ${D} cây. Lớp 4A trồng được ? cây.`,big,[small,S-D,S+D]);}
   const con=R(6,12),bo=con+R(24,32),S=bo+con,D=bo-con;return Q(`Bố hơn con ${D} tuổi. Tổng số tuổi của hai bố con là ${S} tuổi. Con ? tuổi.`,con,[bo,S-D,D]);}
};
const G6={
 duongthang(){ if(rnd()<.3){ return rnd()<.5?Q(`Hai đường thẳng vuông góc với nhau tạo thành ? góc vuông.`,"4",["2","1","3"])
     :T_(`Hai đường thẳng song song với nhau thì ?`,"không bao giờ cắt nhau",["cắt nhau tại một điểm","tạo thành bốn góc vuông","cắt nhau tại hai điểm"]); }
   const t=one(["song","vuong","cat"]), N={song:"hai đường thẳng song song",vuong:"hai đường thẳng vuông góc",cat:"hai đường thẳng cắt nhau nhưng không vuông góc"};
   return T_(`Hai đường thẳng trong hình là ?`,N[t],Object.keys(N).filter(k=>k!==t).map(k=>N[k]),{fig:linesSVG(t)});},
 hinh(){ const f=R(0,3);
   if(f===0) return T_(`Hình trong hình vẽ là ?`,"hình bình hành",["hình thoi","hình chữ nhật","hình vuông"],{fig:shapeSVG("binhhanh")});
   if(f===1) return T_(`Hình trong hình vẽ là ?`,"hình thoi",["hình chữ nhật","hình vuông","hình tam giác"],{fig:shapeSVG("thoi")});
   if(f===2) return T_(`Hình thoi có ?`,"bốn cạnh bằng nhau",["bốn góc vuông","chỉ một cặp cạnh song song","ba cạnh bằng nhau"],{fig:shapeSVG("thoi"),s:x=>`Hình thoi có ${x}.`});
   return T_(`Hình bình hành có ?`,"hai cặp cạnh đối diện song song và bằng nhau",["bốn góc vuông","chỉ một cặp cạnh song song","bốn cạnh luôn bằng nhau"],{fig:shapeSVG("binhhanh"),s:x=>`Hình bình hành có ${x}.`});}
};
const G8={
 nhan1(){ const k=R(2,9),a=R(10000,Math.floor(999999/k)),p=a*k; return Q(`${nf(a)} × ${k} = ?`,nf(p),[nf(p+10),nf(p-100),nf(a*(k-1))]);},
 chia1(){ const k=R(2,9),q=R(1000,Math.floor(99999/k)); return Q(`${nf(q*k)} : ${k} = ?`,nf(q),[nf(q+1),nf(q*10),nf(q-10)]);},
 tcnhan(){ const f=R(0,4);
   if(f===0){const a=R(12,999),b=R(2,99);return Q(`${a} × ${b} = ${b} × ?`,a,[b,a*b,a+b]);}
   if(f===1){const a=R(2,99),b=R(2,20),c=R(2,20);return Q(`(${a} × ${b}) × ${c} = ${a} × (${b} × ?)`,c,[a,b,b*c]);}
   if(f===2){const a=R(2,99),b=R(2,50),c=R(2,50);return Q(`${a} × (${b} + ${c}) = ${a} × ${b} + ${a} × ?`,c,[b,b+c,a]);}
   if(f===3){const x=R(11,99),p=one([[25,4],[5,2],[50,2],[20,5]]);return Q(`Tính bằng cách thuận tiện: ${p[0]} × ${x} × ${p[1]} = ?`,nf(p[0]*p[1]*x),[nf(p[0]*p[1]*x+x),nf(p[0]*x),nf(p[0]*p[1]*x*10)]);}
   const a=R(12,99);return Q(`Tính bằng cách thuận tiện: ${a} × 99 + ${a} = ?`,nf(a*100),[nf(a*99),nf(a*100+a),nf(a*1000)]);},
 nhan10(){ const z=one([10,100,1000]), a=R(12,9999);
   if(rnd()<.5) return Q(`${nf(a)} × ${nf(z)} = ?`,nf(a*z),[nf(a*z*10),nf(a*z/10),nf(a+z)]);
   return Q(`${nf(a*z)} : ${nf(z)} = ?`,nf(a),[nf(a*10),nf(a*z/10>a?a*z/10:a+1),nf(a*z)]);},
 nhan2(){ const a=R(100,999),b=R(11,99),p=a*b; return Q(`${a} × ${b} = ?`,nf(p),[nf(a*(b%10)+a*Math.floor(b/10)),nf(p+10),nf(p-100)]);},
 chia2(){ const d=R(12,99),q=R(12,999); return Q(`${nf(q*d)} : ${d} = ?`,nf(q),[nf(q*10),nf(q+1),nf(Math.max(1,q-10))]);},
 uocluong(){ const a=R(2,7)*100+R(-4,4)*10+R(0,9)*0, b=R(1,5)*100+R(-4,4)*10, ra=Math.round(a/100)*100, rb=Math.round(b/100)*100;
   return Q(`Làm tròn mỗi số đến hàng trăm rồi ước lượng: ${a} + ${b} khoảng ?`,nf(ra+rb),[nf(ra+rb+100),nf(ra+rb-100),nf((ra+rb)*10)]);},
 tbc(){ const n=R(3,4),avg=R(20,90); let xs,s=0; do{xs=[];s=0;for(let i=0;i<n-1;i++){const v=avg+R(-15,15);xs.push(v);s+=v;} xs.push(n*avg-s);}while(xs[n-1]<1||new Set(xs).size<n);
   if(rnd()<.5) return Q(`Trung bình cộng của các số ${xs.join("; ")} là ?`,avg,[n*avg,avg+1,avg-2]);
   const kg=xs.map(x=>Math.min(x,99)); if(n===3&&avg<45) return Q(`Ba bạn cân nặng lần lượt ${xs[0]} kg, ${xs[1]} kg và ${xs[2]} kg. Trung bình mỗi bạn cân nặng ? kg.`,avg,[n*avg,avg+1,avg-2]);
   return Q(`Trung bình cộng của các số ${xs.join("; ")} là ?`,avg,[n*avg,avg+1,avg-2]);},
 rutve(){ const x=R(2,9); let y; do{y=R(2,9);}while(y===x);
   if(rnd()<.5){const per=R(4,25);return Q(`${x} hộp bút như nhau có ${x*per} cái bút. ${y} hộp bút như thế có ? cái bút.`,y*per,[x*per,per,x*per+y]);}
   const p=R(5,12)*1000;return Q(`Mua ${x} quyển vở như nhau hết ${nf(x*p)} đồng. Mua ${y} quyển vở như thế hết ? đồng.`,nf(y*p),[nf(p),nf(x*p+y*1000),nf((y+1)*p)]);}
};
const G9={
 dayso(){ let h; do{h=[0,0,0,0,0].map(()=>R(125,145));}while(new Set(h).size<5); const f=R(0,3), L=h.join("; "), mx=Math.max(...h), mn=Math.min(...h);
   const t=`Chiều cao của 5 bạn trong tổ (đơn vị: cm) là: ${L}. `;
   if(f===0) return Q(t+`Bạn cao nhất cao ? cm.`,mx,[mn,h[0],h[4]===mx?h[2]:h[4]]);
   if(f===1) return Q(t+`Bạn thấp nhất cao ? cm.`,mn,[mx,h[1],h[3]===mn?h[2]:h[3]]);
   if(f===2) return Q(t+`Số thứ ba trong dãy số liệu là ?`,h[2],[h[1],h[3],h[0]]);
   return Q(t+`Bạn cao nhất cao hơn bạn thấp nhất ? cm.`,mx-mn,[mx+mn,mx-mn+1,mx-mn-1]);},
 bieudo(){ const lab=["4A","4B","4C","4D"]; let v; do{v=lab.map(()=>R(3,12)*5);}while(new Set(v).size<4);
   const fig=barSVG(lab,v,"Số cây"), f=R(0,3), i=R(0,3), t0="Biểu đồ cho biết số cây mỗi lớp đã trồng. ";
   if(f===0) return Q(t0+`Lớp ${lab[i]} trồng được ? cây.`,v[i],v.filter((_,j)=>j!==i),{fig});
   if(f===1){const k=v.indexOf(Math.max(...v));return T_(t0+`Lớp trồng được nhiều cây nhất là lớp ?`,lab[k],lab.filter((_,j)=>j!==k),{fig});}
   if(f===2){const s=v.reduce((a,b)=>a+b,0);return Q(t0+`Cả bốn lớp trồng được ? cây.`,s,[s-5,s+10,Math.max(...v)*4],{fig});}
   let j; do{j=R(0,3);}while(j===i); const [p,q]=v[i]>v[j]?[i,j]:[j,i];
   return Q(t0+`Lớp ${lab[p]} trồng được nhiều hơn lớp ${lab[q]} ? cây.`,v[p]-v[q],[v[p]+v[q],v[p],v[p]-v[q]+5],{fig});},
 sukien(){ const n=one([10,20,30,40,50]), k=R(2,n-2);
   if(rnd()<.5) return Q(`Tung một đồng xu ${n} lần, thấy mặt sấp xuất hiện ${k} lần. Mặt ngửa xuất hiện ? lần.`,n-k,[k,n,n+k]);
   return Q(`Trong hộp có bóng xanh và bóng đỏ. Mỗi lần lấy ra một quả, xem màu rồi trả lại hộp. Làm như vậy ${n} lần thì có ${k} lần lấy được bóng xanh. Số lần lấy được bóng đỏ là ?`,n-k,[k,n,n+k]);}
};
const G10={
 phanso(){ const n=R(3,8),k=R(1,n-1), f=R(0,2);
   if(f===0) return Q(`Phân số chỉ phần đã tô màu của hình là ?`,`${k}/${n}`,[`${n}/${k}`,`${n-k}/${n}`,`${k}/${n+1}`,`${k+1}/${n}`],{kind:"fx",fig:fracSVG(k,n)});
   if(f===1){const a=R(1,9),b=R(a+1,12);return rnd()<.5?Q(`Phân số ${a}/${b} có tử số là ?`,a,[b,a+b,b-a]):Q(`Phân số ${a}/${b} có mẫu số là ?`,b,[a,a+b,b-a]);}
   const a=R(1,9),b=R(2,10); return Q(`Phân số «${SO[a]} phần ${MAU[b]}» viết là ?`,`${a}/${b}`,[`${b}/${a}`,`${a}/${b+1}`,`${a+1}/${b}`],{kind:"fx"});},
 chiaps(){ if(rnd()<.4){const b=R(2,9),q=R(2,9);return Q(`Phân số ${b*q}/${b} bằng số tự nhiên ?`,q,[b,b*q,q+1]);}
   let a,b; do{a=R(1,12);b=R(2,13);}while(gcd(a,b)!==1||a===b);
   return Q(`Thương của phép chia ${a} : ${b} viết dưới dạng phân số là ?`,`${a}/${b}`,[`${b}/${a}`,`${a}/${b+1}`,`${a+1}/${b}`],{kind:"fx"});},
 tccb(){ let a,b; do{a=R(1,8);b=R(2,9);}while(gcd(a,b)!==1||a>=b); const k=R(2,6);
   if(rnd()<.5) return Q(`${a}/${b} = ?/${b*k}`,a*k,[a+k,a*k+1,a]);
   return Q(`Phân số bằng phân số ${a}/${b} là ?`,`${a*k}/${b*k}`,[`${a+k}/${b+k}`,`${a*k}/${b+k}`,`${a+1}/${b*k}`,`${a*k}/${b*k+1}`,`${b*k}/${a*k}`],{kind:"f",fill:false});},
 rutgon(){ let a,b; do{a=R(1,8);b=R(2,9);}while(gcd(a,b)!==1||a>=b); const k=one([2,3,4,5,6]), A=a*k,B=b*k, p=k===4?2:k===6?2:0;
   if(rnd()<.3){ let c,d; do{c=R(1,8);d=R(2,9);}while(gcd(c,d)!==1||c>=d);
     return Q(`Phân số tối giản trong các phân số dưới đây là ?`,`${c}/${d}`,[`${2*c}/${2*d}`,`${3*a}/${3*b}`,`${5*c}/${5*d}`],{kind:"fx",fill:false,s:x=>`Phân số ${x} là phân số tối giản.`}); }
   return Q(`Rút gọn phân số ${A}/${B} ta được phân số tối giản ?`,`${a}/${b}`,[p?`${A/p}/${B/p}`:`${b}/${a}`,`${a+1}/${b}`,`${a}/${b+1}`,`${b}/${a}`],{kind:"fx"});},
 quydong(){ if(rnd()<.5){ const b1=R(2,6),m=R(2,4),b2=b1*m; let a1;do{a1=R(1,b1-1);}while(gcd(a1,b1)!==1); let a2;do{a2=R(1,b2-1);}while(gcd(a2,b2)!==1);
     return Q(`Quy đồng mẫu số hai phân số ${a1}/${b1} và ${a2}/${b2} (mẫu số chung là ${b2}): ${a1}/${b1} = ?`,`${a1*m}/${b2}`,[`${a1}/${b2}`,`${a1+m}/${b2}`,`${a2}/${b2}`,`${a1*m}/${b1}`],{kind:"fx"}); }
   let b1,b2; do{b1=R(2,5);b2=R(3,7);}while(gcd(b1,b2)!==1); const a1=R(1,b1-1);
   return Q(`Quy đồng mẫu số với mẫu số chung là ${b1*b2}: ${a1}/${b1} = ?/${b1*b2}`,a1*b2,[a1*b1,a1+b2,a1]);},
 sosanhps(){ const f=R(0,3); let a,b,c,d;
   if(f===0){b=R(3,12);do{a=R(1,b+3);c=R(1,b+3);}while(a===c);d=b;}
   else if(f===1){a=R(1,9);do{b=R(2,12);d=R(2,12);}while(b===d);c=a;}
   else if(f===2){b=R(2,6);d=b*R(2,3);a=R(1,b-1);c=R(1,d-1);}
   else {a=R(1,12);b=R(2,12);if(a===b)a++; return T_(`${a}/${b} ? 1`,a>b?">":"<",[a>b?"<":">","="]);}
   const x=a*d,y=c*b, sg=x>y?">":x<y?"<":"=";
   return T_(`${a}/${b} ? ${c}/${d}`,sg,["<",">","="].filter(s=>s!==sg));}
};
const pf=(mb=9)=>{let a,b;do{b=R(2,mb);a=R(1,b-1);}while(gcd(a,b)!==1);return [a,b];};
function pq(cond){ for(let t=0;t<60;t++){const r=cond(); if(r) return r;} return null; }
const G11={
 congps(){ const r=pq(()=>{ if(rnd()<.5){const b=R(3,12),a1=R(1,b-1),a2=R(1,b-1); if(gcd(a1+a2,b)!==1) return null; return [`${a1}/${b} + ${a2}/${b} = ?`,a1+a2,b,[`${a1+a2}/${2*b}`,`${a1*a2}/${b}`,`${a1+a2+1}/${b}`]];}
     const [a1,b1]=pf(6),m=R(2,3),b2=b1*m,a2=R(1,b2-1),n=a1*m+a2; if(gcd(n,b2)!==1) return null; return [`${a1}/${b1} + ${a2}/${b2} = ?`,n,b2,[`${a1+a2}/${b1+b2}`,`${a1+a2}/${b2}`,`${n+1}/${b2}`]]; });
   return Q(r[0],fr(r[1],r[2]),r[3],{kind:"f"});},
 trups(){ const r=pq(()=>{ if(rnd()<.5){const b=R(3,12),a1=R(2,b+4),a2=R(1,a1-1); if(a1===b||gcd(a1-a2,b)!==1) return null; return [`${a1}/${b} − ${a2}/${b} = ?`,a1-a2,b,[`${a1-a2}/${2*b}`,`${a1+a2}/${b}`,`${a1-a2+1}/${b}`]];}
     const [a1,b1]=pf(6),m=R(2,3),b2=b1*m,a2=R(1,b2-1),n=a1*m-a2; if(n<=0||gcd(n,b2)!==1) return null; return [`${a1}/${b1} − ${a2}/${b2} = ?`,n,b2,[`${Math.abs(a1-a2)||1}/${b2-b1}`,`${a1+a2}/${b2}`,`${n+1}/${b2}`]]; });
   return Q(r[0],fr(r[1],r[2]),r[3],{kind:"f"});}
};
const G12={
 nhanps(){ if(rnd()<.35){ const [a,b]=pf(9),n=R(2,6); return Q(`${a}/${b} × ${n} = ?`,fr(a*n,b),[`${a*n}/${b*n}`,`${a+n}/${b}`,`${a}/${b*n}`],{kind:"f"}); }
   const [a,b]=pf(9),[c,d]=pf(9); return Q(`${a}/${b} × ${c}/${d} = ?`,fr(a*c,b*d),[`${a+c}/${b+d}`,`${a*d}/${b*c}`,`${a*c}/${b+d}`,`${a*c+1}/${b*d}`],{kind:"f"});},
 chiaps(){ const r=pq(()=>{const [a,b]=pf(9),[c,d]=pf(9); if(a*d===b*c) return null; return [a,b,c,d];});
   const [a,b,c,d]=r; return Q(`${a}/${b} : ${c}/${d} = ?`,fr(a*d,b*c),[fr(a*c,b*d),fr(b*c,a*d),`${a+d}/${b+c}`],{kind:"f"});},
 pscuaso(){ const [a,b]=pf(6); let N=b*R(2,12); const v0=0;
   if(rnd()<.5){ const v=N/b*a; return Q(`${a}/${b} của ${N} là ?`,v,[N/b,N*a,N-v]); }
   do{N=b*R(1,20);}while(N<24||N>40); const v=N/b*a;
   return Q(`Lớp 4A có ${N} học sinh, trong đó ${a}/${b} số học sinh thích đá cầu. Số học sinh thích đá cầu là ? bạn.`,v,[N/b,N-v,N*a]);}
};

/* ---------- MỤC LỤC (tên bài, trang) ---------- */
const BAI={1:["Ôn tập các số đến 100 000",6],2:["Ôn tập các phép tính trong phạm vi 100 000",9],3:["Số chẵn, số lẻ",12],4:["Biểu thức chứa chữ",14],5:["Giải bài toán có ba bước tính",19],6:["Luyện tập chung",21],
7:["Đo góc, đơn vị đo góc",23],8:["Góc nhọn, góc tù, góc bẹt",26],9:["Luyện tập chung",31],
10:["Số có sáu chữ số. Số 1 000 000",33],11:["Hàng và lớp",37],12:["Các số trong phạm vi lớp triệu",41],13:["Làm tròn số đến hàng trăm nghìn",45],14:["So sánh các số có nhiều chữ số",47],15:["Làm quen với dãy số tự nhiên",50],16:["Luyện tập chung",52],
17:["Yến, tạ, tấn",56],18:["Đề-xi-mét vuông, mét vuông, mi-li-mét vuông",60],19:["Giây, thế kỉ",66],20:["Thực hành và trải nghiệm sử dụng một số đơn vị đo đại lượng",69],21:["Luyện tập chung",73],
22:["Phép cộng các số có nhiều chữ số",76],23:["Phép trừ các số có nhiều chữ số",79],24:["Tính chất giao hoán và kết hợp của phép cộng",82],25:["Tìm hai số biết tổng và hiệu của hai số đó",86],26:["Luyện tập chung",88],
27:["Hai đường thẳng vuông góc",91],28:["Thực hành và trải nghiệm vẽ hai đường thẳng vuông góc",94],29:["Hai đường thẳng song song",98],30:["Thực hành và trải nghiệm vẽ hai đường thẳng song song",101],31:["Hình bình hành, hình thoi",105],32:["Luyện tập chung",110],
33:["Ôn tập các số đến lớp triệu",114],34:["Ôn tập phép cộng, phép trừ",118],35:["Ôn tập hình học",121],36:["Ôn tập đo lường",125],37:["Ôn tập chung",127],
38:["Nhân với số có một chữ số",4],39:["Chia cho số có một chữ số",6],40:["Tính chất giao hoán và kết hợp của phép nhân",9],41:["Nhân, chia với 10, 100, 1 000,…",14],42:["Tính chất phân phối của phép nhân đối với phép cộng",17],43:["Nhân với số có hai chữ số",20],44:["Chia cho số có hai chữ số",23],45:["Thực hành và trải nghiệm ước lượng trong tính toán",27],46:["Tìm số trung bình cộng",29],47:["Bài toán liên quan đến rút về đơn vị",31],48:["Luyện tập chung",33],
49:["Dãy số liệu thống kê",36],50:["Biểu đồ cột",39],51:["Số lần xuất hiện của một sự kiện",43],52:["Luyện tập chung",47],
53:["Khái niệm phân số",49],54:["Phân số và phép chia số tự nhiên",52],55:["Tính chất cơ bản của phân số",56],56:["Rút gọn phân số",59],57:["Quy đồng mẫu số các phân số",62],58:["So sánh phân số",64],59:["Luyện tập chung",69],
60:["Phép cộng phân số",74],61:["Phép trừ phân số",80],62:["Luyện tập chung",83],
63:["Phép nhân phân số",86],64:["Phép chia phân số",91],65:["Tìm phân số của một số",95],66:["Luyện tập chung",98],
67:["Ôn tập số tự nhiên",102],68:["Ôn tập phép tính với số tự nhiên",105],69:["Ôn tập phân số",107],70:["Ôn tập phép tính với phân số",110],71:["Ôn tập hình học và đo lường",112],72:["Ôn tập một số yếu tố thống kê và xác suất",114],73:["Ôn tập chung",116]};

const TOPICS=[
 {id:1,name:"Ôn tập và bổ sung",icon:"🔢",color:"#16a34a",tap:1,bai:[1,6],gens:[[1,G1.so100k],[2,G1.pt100k],[3,G1.chanle],[4,G1.bieuthuc],[5,G1.babuoc]]},
 {id:2,name:"Góc và đơn vị đo góc",icon:"📐",color:"#0ea5e9",tap:1,bai:[7,9],gens:[[7,G2.dogoc],[8,G2.loaigoc]]},
 {id:3,name:"Số có nhiều chữ số",icon:"🧮",color:"#8b5cf6",tap:1,bai:[10,16],gens:[[11,G3.hang],[12,G3.docso],[13,G3.lamtron],[14,G3.sosanh],[15,G3.dayso]]},
 {id:4,name:"Một số đơn vị đo đại lượng",icon:"⚖️",color:"#f59e0b",tap:1,bai:[17,21],gens:[[17,G4.khoiluong],[18,G4.dientich],[19,G4.thoigian]]},
 {id:5,name:"Phép cộng và phép trừ",icon:"➕",color:"#ef4444",tap:1,bai:[22,26],gens:[[22,G5.cong],[23,G5.tru],[24,G5.tinhchat],[25,G5.tonghieu]]},
 {id:6,name:"Đường thẳng vuông góc. Đường thẳng song song",icon:"📏",color:"#14b8a6",tap:1,bai:[27,32],gens:[[27,G6.duongthang],[31,G6.hinh]]},
 {id:7,name:"Ôn tập học kì 1",icon:"🏆",color:"#ca8a04",tap:1,bai:[33,37],gens:[[33,G3.hang],[33,G3.lamtron],[34,G5.cong],[34,G5.tru],[34,G5.tonghieu],[35,G2.loaigoc],[35,G6.duongthang],[35,G6.hinh],[36,G4.khoiluong],[36,G4.dientich],[36,G4.thoigian],[37,G1.bieuthuc]]},
 {id:8,name:"Phép nhân và phép chia",icon:"✖️",color:"#e11d48",tap:2,bai:[38,48],gens:[[38,G8.nhan1],[39,G8.chia1],[40,G8.tcnhan],[41,G8.nhan10],[43,G8.nhan2],[44,G8.chia2],[45,G8.uocluong],[46,G8.tbc],[47,G8.rutve]]},
 {id:9,name:"Làm quen với yếu tố thống kê, xác suất",icon:"📊",color:"#2563eb",tap:2,bai:[49,52],gens:[[49,G9.dayso],[50,G9.bieudo],[51,G9.sukien]]},
 {id:10,name:"Phân số",icon:"🍕",color:"#f97316",tap:2,bai:[53,59],gens:[[53,G10.phanso],[54,G10.chiaps],[55,G10.tccb],[56,G10.rutgon],[57,G10.quydong],[58,G10.sosanhps]]},
 {id:11,name:"Phép cộng, phép trừ phân số",icon:"🥧",color:"#10b981",tap:2,bai:[60,62],gens:[[60,G11.congps],[61,G11.trups]]},
 {id:12,name:"Phép nhân, phép chia phân số",icon:"🧁",color:"#a855f7",tap:2,bai:[63,66],gens:[[63,G12.nhanps],[64,G12.chiaps],[65,G12.pscuaso]]},
 {id:13,name:"Ôn tập cuối năm",icon:"🎓",color:"#ca8a04",tap:2,bai:[67,73],gens:[[67,G3.hang],[67,G3.sosanh],[68,G8.nhan2],[68,G8.chia2],[69,G10.rutgon],[69,G10.sosanhps],[70,G11.congps],[70,G12.nhanps],[70,G12.pscuaso],[71,G6.hinh],[71,G4.dientich],[72,G9.bieudo],[72,G8.tbc]]}
];
const topicById=id=>TOPICS.find(t=>t.id===+id)||TOPICS[0];
const MGAMES=[
 {k:"mc",ic:"🎯",n:"Chọn đáp án",d:"10 câu · chọn A, B, C, D",bg:"linear-gradient(135deg,#06b6d4,#3b82f6)"},
 {k:"fill",ic:"✍️",n:"Điền số",d:"8 câu · bấm bàn phím số",bg:"linear-gradient(135deg,#f59e0b,#f97316)"},
 {k:"ds",ic:"⚖️",n:"Đúng hay Sai",d:"10 câu · chọn Đ hoặc S",bg:"linear-gradient(135deg,#10b981,#0ea5e9)"},
 {k:"race",ic:"⏱️",n:"Đua 60 giây",d:"Đúng càng nhiều càng giỏi",bg:"linear-gradient(135deg,#f43f5e,#a855f7)"}
];
const mStars=id=>MGAMES.reduce((t,g)=>t+starsOf("m"+id,g.k),0);
const mathTotal=()=>TOPICS.reduce((t,x)=>t+mStars(x.id),0);

/* hiển thị: phân số a/b → dạng chồng; ? → ô trống */
function rT(s){
  return esc(s).replace(/(\d+|\?)\/(\d+|\?)/g,(m,a,b)=>`<span class="fr"><i>${a==="?"?'<b class="blank">?</b>':a}</i><i>${b==="?"?'<b class="blank">?</b>':b}</i></span>`)
    .replace(/(^|[^>])\?(?![^<]*<\/b>)/g,(m,p)=>`${p}<b class="blank">?</b>`);
}
function rA(s){ return esc(s).replace(/(\d+)\/(\d+)/g,'<span class="fr"><i>$1</i><i>$2</i></span>'); }

/* ---------- KHUNG CHƠI TOÁN ---------- */
let M=null, MT=null;
function mStop(){ if(MT){clearInterval(MT);MT=null;} }
function makeQ(T,needFill){
  for(let t=0;t<50;t++){
    const [b,f]=T.gens[M.gi++%T.gens.length], q=f(); q.bai=b;
    if(needFill&&!q.fill) continue;
    if(q.w.length<2) continue;
    if(M.used.has(q.t)&&t<40) continue;
    M.used.add(q.t);
    q.opts=mix([q.a,...q.w]);
    q.sv=rnd()<.5?q.a:q.w[0]; q.truth=q.sv===q.a;
    return q;
  }
}
function mStart(tid,k){
  mStop(); const T=topicById(tid);
  M={T,k,i:0,ok:0,n:k==="fill"?8:k==="race"?999:10,gi:R(0,T.gens.length-1),used:new Set(),inp:"",lock:false,left:60};
  if(STILL) M.gi=0;
  M.q=makeQ(T,k==="fill"); mRender();
  if(k==="race"&&!STILL) MT=setInterval(()=>{M.left--; const e=document.getElementById("tm"); if(e){e.textContent="⏱ "+M.left+" giây"; e.classList.toggle("low",M.left<=10);} if(M.left<=0){mStop(); mFinish();}},1000);
}
function mFinish(){
  const t=M.k==="race"?M.ok:M.n, s=M.ok;
  const st=M.k==="race"?(s>=12?3:s>=8?2:s>=4?1:0):(s>=t?3:s>=Math.ceil(t*.7)?2:s>=Math.ceil(t*.4)?1:0);
  saveStars("m"+M.T.id,M.k,st);
  go(`#m-kq&c=${M.T.id}&g=${M.k}&s=${s}&t=${M.k==="race"?M.i+(M.lock?1:0):t}&st=${st}`);
}
function mNext(){ M.i++; M.inp=""; M.lock=false; if(M.k!=="race"&&M.i>=M.n) return mFinish(); M.q=makeQ(M.T,M.k==="fill"); mRender(); }
function mBar(){
  const g=MGAMES.find(x=>x.k===M.k);
  return `<div class="bar"><button class="back" onclick="go('#chude&c=${M.T.id}')">← Chủ đề</button><div class="title">${g.ic} ${g.n}</div>
  ${M.k==="race"?`<span class="timer ${M.left<=10?"low":""}" id="tm">⏱ ${M.left} giây</span>`:`<div class="prog"><i style="width:${M.i/M.n*100}%"></i></div>`}<div class="score">✔ ${M.ok}</div></div>`;
}
function mRender(){
  const q=M.q, L="ABCD";
  const chip=`<div class="chip">📗 Bài ${q.bai}. ${esc(BAI[q.bai][0])}</div>`;
  const fig=q.fig?`<div class="mfig">${q.fig}</div>`:"";
  let body="";
  if(M.k==="ds"){
    const st=q.s?q.s(q.sv):q.t.replace("?",q.sv);
    body=`<div class="mq">${rA(st)}</div><div class="q" style="text-align:center;color:#475569">Câu trên đúng hay sai?</div>
    <div class="dsrow"><button class="dsb d" data-v="1">Đ<small>Đúng</small></button><button class="dsb s" data-v="0">S<small>Sai</small></button></div>`;
  } else if(M.k==="fill"){
    body=`<div class="mq">${rT(q.t)}</div>
    <div class="ansbox" id="ab">${M.inp?rA(M.inp):'<span style="color:#94a3b8">Bấm số để điền…</span>'}</div>
    <div class="keypad">${["1","2","3","4","5","6","7","8","9","/","0","⌫"].map(k=>`<button class="key ${k==="⌫"?"del":k==="/"?"sl":""}" data-key="${k}" ${k==="/"&&q.kind==="n"?"disabled":""}>${k==="/"?"phân số /":k}</button>`).join("")}</div>
    <button class="next" id="chk">✔ Kiểm tra</button>`;
  } else {
    body=`<div class="mq">${rT(q.t)}</div><div class="aopts">${q.opts.map((o,k)=>`<button class="aopt" data-k="${k}"><span class="L">${L[k]}</span><span>${rA(o)}</span></button>`).join("")}</div>`;
  }
  $("#app").innerHTML=`${mBar()}<div class="panel mpanel">${chip}${fig}${body}</div><div class="feedback" id="fb"></div><div id="nx"></div>`;
  const done=(ok)=>{
    M.lock=true; if(ok){M.ok++; beep(true);} else beep(false);
    const full=q.t.replace("?",q.a);
    $("#fb").className="feedback "+(ok?"ok":"bad");
    $("#fb").innerHTML=ok?"🎉 Đúng rồi!":M.k==="ds"?(q.truth?`Chưa đúng rồi. Câu trên là câu <b>ĐÚNG</b>.`:`Chưa đúng rồi. Câu trên là câu <b>SAI</b>. Viết đúng là: <span class="rightans">${rA(full)}</span>`):`Chưa đúng rồi. Đáp án đúng: <span class="rightans">${rA(full)}</span>`;
    const sc=document.querySelector(".score"); if(sc) sc.textContent="✔ "+M.ok;
    if(M.k==="race"){ const me=M; setTimeout(()=>{ if(M===me&&M.left>0&&location.hash.startsWith("#mchoi")) mNext(); }, ok?450:1500); }
    else $("#nx").innerHTML=`<button class="next" id="go">${M.i+1>=M.n?"Xem kết quả 🏁":"Câu tiếp ▶"}</button>`, $("#go").onclick=mNext;
  };
  if(M.k==="ds") document.querySelectorAll(".dsb").forEach(b=>b.onclick=()=>{ if(M.lock)return; const v=b.dataset.v==="1", ok=v===q.truth; b.classList.add(ok?"ok":"bad"); done(ok); });
  else if(M.k==="fill"){
    document.querySelectorAll(".key").forEach(b=>b.onclick=()=>{ if(M.lock)return; const k=b.dataset.key;
      if(k==="⌫") M.inp=M.inp.slice(0,-1); else if(M.inp.length<12&&!(k==="/"&&(M.inp.includes("/")||!M.inp))) M.inp+=k;
      $("#ab").innerHTML=M.inp?rA(M.inp):'<span style="color:#94a3b8">Bấm số để điền…</span>'; });
    $("#chk").onclick=()=>{ if(M.lock||!M.inp)return; const ok=okFill(q,M.inp); $("#ab").classList.add(ok?"ok":"bad"); $("#chk").remove(); done(ok); };
  } else document.querySelectorAll(".aopt").forEach(b=>b.onclick=()=>{ if(M.lock)return; const ok=q.opts[+b.dataset.k]===q.a; b.classList.add(ok?"ok":"bad");
      if(!ok) document.querySelectorAll(".aopt").forEach(x=>{ if(q.opts[+x.dataset.k]===q.a) x.classList.add("ok"); }); done(ok); });
}
function okFill(q,v){
  v=v.replace(/\s/g,""); if(!v) return false;
  if(q.kind==="fx") return v===q.a.replace(/\s/g,"");
  if(q.kind==="f"){ const b=fval(v); return !isNaN(b)&&Math.abs(b-fval(q.a))<1e-9; }
  return /^\d+$/.test(v)&&+v===+q.a.replace(/\D/g,"");
}

/* ---------- MÀN: BẢN ĐỒ TOÁN ---------- */
function viewToan(){
  mStop();
  const isl=t=>`<button class="island" onclick="go('#chude&c=${t.id}')" aria-label="${esc(t.name)}">${islandSVG(t.color,t.icon,t.id)}
     <div class="lab"><div class="u">CHỦ ĐỀ ${t.id}</div><div class="t">${esc(t.name)}</div><div class="s">⭐ ${mStars(t.id)}/12</div></div></button>`;
  $("#app").innerHTML=`
  <header class="top"><button class="back" onclick="go('#home')" aria-label="Trang chủ">🏠</button><div><h1>Đảo Toán 4</h1><p>Chọn một chủ đề để luyện nhé!</p></div><div class="totalstar">⭐ ${mathTotal()}</div></header>
  <button class="exam-banner" onclick="go('#tthi')"><span class="eb-ic">🏆</span><span><b>Thi thử Toán</b><br><small>Giữa kì I · cuối kì I · giữa kì II · cuối kì II — 20 câu, chấm điểm 10</small></span><span class="eb-go">Vào thi ▶</span></button>
  <div class="sea">
    <div class="vol">📘 TẬP MỘT</div><div class="islands">${TOPICS.filter(t=>t.tap===1).map(isl).join("")}</div>
    <div class="vol">📗 TẬP HAI</div><div class="islands">${TOPICS.filter(t=>t.tap===2).map(isl).join("")}</div>
    <div class="note">Bám mục lục SGK Toán 4 – Kết nối tri thức · Mỗi lần chơi máy ra câu mới · Sao chỉ lưu trên máy này</div>
  </div>`;
}
function viewChuDe(id){
  mStop(); const T=topicById(id), list=[]; for(let b=T.bai[0];b<=T.bai[1];b++) list.push(b);
  $("#app").innerHTML=`
  <div class="bar"><button class="back" onclick="go('#toan')">← Bản đồ</button><div class="title">Chủ đề ${T.id}</div></div>
  <div class="panel">
    <div class="unit-head"><div class="big">${T.icon}</div><div><h2>${esc(T.name)}</h2><div class="sub">Toán 4 · ${T.tap===1?"tập một":"tập hai"} · Bài ${T.bai[0]}–${T.bai[1]} · ⭐ ${mStars(T.id)}/12</div></div></div>
    <div class="games">${MGAMES.map(g=>`<button class="game" style="background:${g.bg}" onclick="go('#mchoi&c=${T.id}&g=${g.k}')"><span class="ic">${g.ic}</span><b>${g.n}</b><span>${g.d}</span><span class="gs">${starTxt(starsOf("m"+T.id,g.k))}</span></button>`).join("")}</div>
    <div class="patterns"><h3>📚 Các bài trong chủ đề</h3>${list.map(b=>`<div class="pat"><b style="color:#0369a1;min-width:58px">Bài ${b}</b><span>${esc(BAI[b][0])}</span><span style="margin-left:auto;color:#64748b;font-size:.85rem;white-space:nowrap">tr. ${BAI[b][1]}</span></div>`).join("")}</div>
  </div>`;
}
function viewMResult(p){
  mStop(); const T=topicById(p.c), g=MGAMES.find(x=>x.k===p.g)||MGAMES[0], s=+p.s||0, t=+p.t||0, st=Math.min(3,+p.st||0);
  const msg=["Cố lên, chơi lại nhé! 💪","Khá lắm! 👍","Giỏi quá! 🌟","Xuất sắc! 🏆"][st];
  const d=new Date(), day=`${d.getDate()}/${d.getMonth()+1}/${d.getFullYear()}`;
  const line=p.g==="race"?`Trong 60 giây: đúng ${s} câu (đã làm ${t} câu)`:`Đúng ${s} / ${t} câu`;
  $("#app").innerHTML=`
  <div class="bar"><button class="back" onclick="go('#chude&c=${T.id}')">← Chủ đề</button><div class="title">Kết quả</div></div>
  <div class="panel result">${p.mau?`<div class="demo">DỮ LIỆU THỬ</div>`:""}
    <div class="pic lg">${T.icon}</div><h2>${msg}</h2>
    <div class="stars">${[0,1,2].map(i=>`<span class="${i<st?"":"off"}">⭐</span>`).join("")}</div>
    <div class="line">${line}</div>
    <div class="receipt">📸 <b>Chụp màn hình này gửi cô nhé!</b><br>Toán 4 – Chủ đề ${T.id}: ${esc(T.name)}<br>Trò: ${g.ic} ${g.n}<br>Kết quả: ${p.g==="race"?s+" câu đúng":s+"/"+t} · ${"⭐".repeat(st)||"—"}<br>Ngày: ${day}</div>
    <div class="rowbtn"><button class="next" onclick="go('#mchoi&c=${T.id}&g=${g.k}&r=${Date.now()}')">↻ Chơi lại</button><button class="next" style="background:#0ea5e9;box-shadow:0 4px 0 #0369a1" onclick="go('#chude&c=${T.id}')">Trò khác</button></div>
  </div>`;
  if(st>=2) confetti();
}

/* ---------- THI THỬ TOÁN ---------- */
const TEXAMS=[
 {id:"t1",name:"Giữa học kì I",range:"Chủ đề 1–4 (Bài 1–21)",topics:[1,2,3,4],color:"linear-gradient(135deg,#06b6d4,#3b82f6)"},
 {id:"t2",name:"Cuối học kì I",range:"Chủ đề 1–7 (Bài 1–37)",topics:[1,2,3,4,5,6],color:"linear-gradient(135deg,#8b5cf6,#ec4899)"},
 {id:"t3",name:"Giữa học kì II",range:"Chủ đề 8–10 (Bài 38–59)",topics:[8,9,10],color:"linear-gradient(135deg,#10b981,#0ea5e9)"},
 {id:"t4",name:"Cuối học kì II",range:"Chủ đề 8–13 (Bài 38–73)",topics:[8,9,10,11,12],color:"linear-gradient(135deg,#f59e0b,#ef4444)"}
];
let TX=null;
function viewTExams(){
  mStop(); stopTick();
  $("#app").innerHTML=`<div class="bar"><button class="back" onclick="go('#toan')">← Bản đồ</button><div class="title">🏆 Thi thử Toán</div></div>
  <div class="panel">
   <div class="unit-head"><div class="big">📝</div><div><h2>Chọn đề thi thử</h2><div class="sub">20 câu trắc nghiệm · 40 phút · thang điểm 10 · mỗi lần làm là một đề mới</div></div></div>
   <div class="exams">${TEXAMS.map(e=>`<button class="excard" style="background:${e.color}" onclick="go('#tthi-lam&e=${e.id}')"><span style="font-size:1.8rem">📝</span><b>${e.name}</b><span>${e.range}</span><span class="best">${store["texam:"+e.id]!=null?"Điểm cao nhất: "+String(store["texam:"+e.id]).replace(".",","):"Chưa làm"}</span></button>`).join("")}</div>
   <div class="patterns"><h3>📋 Cách làm bài</h3>
    <div class="pat">✏️ Mỗi câu chọn một đáp án A, B, C hoặc D · mỗi câu đúng được 0,5 điểm</div>
    <div class="pat">↔️ Có thể bấm số câu ở dưới để quay lại sửa trước khi nộp</div>
    <div class="pat">⏱ Hết 40 phút máy tự nộp bài</div></div>
  </div>`;
}
function startTExam(id){
  const e=TEXAMS.find(x=>x.id===id)||TEXAMS[0];
  const pool=e.topics.flatMap(i=>topicById(i).gens.map(g=>({g,T:topicById(i)})));
  M={gi:0,used:new Set()}; const ord=mix(pool), qs=[];
  for(let i=0;qs.length<20&&i<400;i++){ const it=ord[i%ord.length]; const q=it.g[1](); q.bai=it.g[0]; if(M.used.has(q.t)||q.w.length<2) continue; M.used.add(q.t); q.opts=mix([q.a,...q.w]); q.ans=null; qs.push(q); }
  qs.sort((a,b)=>a.bai-b.bai);
  TX={e,qs,i:0,left:40*60,done:false}; renderTExam();
  stopTick(); if(!STILL) TICK=setInterval(()=>{TX.left--; const t=document.getElementById("tm"); if(t){t.textContent="⏱ "+fmt(TX.left); t.classList.toggle("low",TX.left<300);} if(TX.left<=0){stopTick(); submitTExam();}},1000);
}
function renderTExam(){
  const q=TX.qs[TX.i], n=TX.qs.length, L="ABCD";
  $("#app").innerHTML=`<div class="bar"><button class="back" onclick="go('#tthi')">← Đề</button><div class="title">📝 ${TX.e.name}</div><div class="prog"><i style="width:${TX.qs.filter(x=>x.ans!=null).length/n*100}%"></i></div></div>
  <div class="exhead"><span class="part">Bài ${q.bai}</span><span class="qnum" style="color:#fff">Câu ${TX.i+1}/${n}</span><span class="timer ${TX.left<300?"low":""}" id="tm">⏱ ${fmt(TX.left)}</span></div>
  <div class="panel mpanel">${q.fig?`<div class="mfig">${q.fig}</div>`:""}<div class="mq">${rT(q.t)}</div>
   <div class="aopts">${q.opts.map((o,k)=>`<button class="aopt ${q.ans===k?"sel":""}" data-k="${k}"><span class="L">${L[k]}</span><span>${rA(o)}</span></button>`).join("")}</div></div>
  <div class="rowbtn"><button class="navb" id="prev" ${TX.i?"":"disabled style='opacity:.4'"}>◀ Câu trước</button>${TX.i<n-1?`<button class="navb" id="nxt">Câu sau ▶</button>`:`<button class="next" id="sub" style="margin:0">📤 Nộp bài</button>`}</div>
  <div class="dots">${TX.qs.map((x,k)=>`<button class="dot ${x.ans!=null?"done":""} ${k===TX.i?"cur":""}" data-j="${k}">${k+1}</button>`).join("")}</div>`;
  document.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{q.ans=+b.dataset.k; if(TX.i<n-1)TX.i++; renderTExam();});
  document.querySelectorAll(".dot").forEach(b=>b.onclick=()=>{TX.i=+b.dataset.j;renderTExam();});
  $("#prev").onclick=()=>{if(TX.i){TX.i--;renderTExam();}};
  if($("#nxt"))$("#nxt").onclick=()=>{TX.i++;renderTExam();};
  if($("#sub"))$("#sub").onclick=()=>{const miss=TX.qs.filter(x=>x.ans==null).length; if(!miss) return submitTExam();
    const m=document.createElement("div");m.className="modal";m.innerHTML=`<div><div style="font-size:2rem">🤔</div><p style="font-weight:800">Còn ${miss} câu chưa làm. Nộp luôn không?</p><div class="rowbtn"><button class="navb" id="mk">Làm tiếp</button><button class="next" id="mo" style="margin:0">Nộp bài</button></div></div>`;
    document.body.appendChild(m);$("#mk").onclick=()=>{m.remove();TX.i=TX.qs.findIndex(x=>x.ans==null);renderTExam();};$("#mo").onclick=()=>{m.remove();submitTExam();};};
}
const tRight=q=>q.ans!=null&&q.opts[q.ans]===q.a;
function submitTExam(){
  stopTick(); TX.done=true; const sc=TX.qs.filter(tRight).length*0.5, k="texam:"+TX.e.id;
  if(store[k]==null||store[k]<sc){store[k]=sc;try{localStorage.setItem(KEY,JSON.stringify(store))}catch(e){}}
  go("#tthi-kq&e="+TX.e.id);
}
function viewTExamResult(p){
  if(!TX||!TX.done){ if(!p.mau) return go("#tthi"); startTExam(p.e); stopTick(); TX.qs.forEach((q,i)=>{const r=q.opts.indexOf(q.a); q.ans=i%6===4?(r+1)%q.opts.length:r;}); TX.left=15*60+20; TX.done=true; }
  const ok=TX.qs.filter(tRight).length, sc=ok*0.5, used=40*60-TX.left;
  const msg=sc>=9?"Xuất sắc! 🏆":sc>=7?"Giỏi lắm! 🌟":sc>=5?"Khá rồi, cố thêm nhé! 👍":"Ôn lại rồi thi tiếp nhé! 💪";
  const d=new Date(), day=`${d.getDate()}/${d.getMonth()+1}/${d.getFullYear()}`;
  const wrong=TX.qs.map((q,i)=>({q,i})).filter(o=>!tRight(o.q));
  $("#app").innerHTML=`<div class="bar"><button class="back" onclick="go('#tthi')">← Đề</button><div class="title">Kết quả thi thử Toán</div></div>
  <div class="panel result">${p.mau?`<div class="demo">DỮ LIỆU THỬ</div>`:""}
   <h2>${msg}</h2><div class="score10">${String(sc).replace(".",",")}<span style="font-size:1.4rem;color:#64748b"> / 10</span></div>
   <div class="line">Đúng ${ok}/20 câu · làm trong ${fmt(Math.max(0,used))}</div>
   <div class="receipt">📸 <b>Chụp màn hình này gửi cô nhé!</b><br>Toán 4 – đề ${TX.e.name} (${TX.e.range})<br>Điểm: <b>${String(sc).replace(".",",")} / 10</b> · đúng ${ok}/20<br>Ngày: ${day}</div>
   ${wrong.length?`<div class="wrong"><h3 style="margin:6px 0">🔎 Xem lại câu sai</h3>${wrong.map(({q,i})=>`<div><b>Câu ${i+1}</b> (Bài ${q.bai}) ${rT(q.t)}<br>em chọn: <span style="color:#dc2626">${q.ans==null?"(bỏ trống)":rA(q.opts[q.ans])}</span> · đúng: <span style="color:#16a34a;font-weight:800">${rA(q.a)}</span></div>`).join("")}</div>`:""}
   <div class="rowbtn"><button class="next" onclick="go('#tthi-lam&e=${TX.e.id}&r=${Date.now()}')">↻ Làm đề mới</button><button class="next" style="background:#0ea5e9;box-shadow:0 4px 0 #0369a1" onclick="go('#tthi')">Đề khác</button></div>
  </div>`;
  if(sc>=7) confetti();
}

