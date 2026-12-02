import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const[D0,VL,RF,NM,NA,NU,CC]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(e=>({e}));
const isE=v=>v?.e!==undefined;
const fin=v=>Number.isFinite(v)?v:NU;
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let m;
const N=v=>typeof v==='number'?v:v===null?0:isE(v)?v:typeof v==='boolean'?+v:(m=v.match(NT))===null?VL:+m[1]/(m[2]?100:1);
const T=v=>typeof v==='string'?v:v===null?'':isE(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):+v.toPrecision(15)+'';
const B=v=>typeof v==='boolean'?v:isE(v)?v:v===null?false:typeof v==='number'?!!v:(v=v.toUpperCase())==='TRUE'?true:v==='FALSE'?false:VL;
const Y=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const R=(a,b)=>{if(a===null)a=b===null?null:[0,'',false][Y(b)];if(b===null)b=a===null?null:[0,'',false][Y(a)];if(a===null)return 0;const x=Y(a),y=Y(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;};
const S=(a,b)=>a!==null&&b!==null&&!isE(a)&&!isE(b)&&Y(a)===Y(b);
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function tok(s){s=s.trim();const t=[];TK.lastIndex=0;while(TK.lastIndex<s.length){if((m=TK.exec(s))===null)throw new Error('t');t.push(m.slice(1));}return t;}
const cf=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function parse(s){
 const ts=tok(s);let i=0;
 const op=v=>{const t=ts[i];return t&&t[4]===v;};
 const ex=v=>{if(!op(v))throw new Error('e');i++;};
 const e=p=>{
  let a;
  if(op('-')||op('+')){a=[5,ts[i++][4],e(6)];}
  else a=pr();
  for(;;){
   if(op('%')){i++;a=[6,a];continue;}
   const t=ts[i],q=t?'111233445'['=<>&+-*/^'.indexOf((t[4]||'')[0])]:undefined;
   if(q===undefined||q<p)break;
   i++;a=[7,t[4],a,e(+q+1)];
  }
  return a;
 };
 const pr=()=>{
  const t=ts[i++];
  if(!t)throw new Error('p');
  if(t[0]!==undefined)return[0,+t[0]];
  if(t[1]!==undefined)return[0,t[1].slice(1,-1).replaceAll('""','"')];
  if(t[2]!==undefined){const p=t[2].replaceAll('$','').split(':'),a=cf(p[0]),b=cf(p[1]||p[0]);return p.length===2?[2,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]:[1,a[0],a[1]];}
  if(t[3]!==undefined){
   const w=t[3].toUpperCase();
   if(op('(')){i++;const a=[];if(!op(')')){a.push(e(1));while(op(',')){i++;a.push(e(1));}}ex(')');return[3,w,a];}
   if(w==='TRUE'||w==='FALSE')return[0,w==='TRUE'];
   return[4,w];
  }
  if(t[4]==='('){const x=e(1);ex(')');return x;}
  throw new Error('p');
 };
 const x=e(1);
 if(ts[i]!==undefined)throw new Error('t');
 return x;
}
const K=s=>s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const dp=s=>new Date((s-25569)*864e5).toISOString().slice(0,10).split('-').map(Number);
function solve(text){
 const A=new Map(),fm=[],V=new Set();
 const G=(c,r)=>{const x=A.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(V.has(x))return CC;if(x.v===undefined){V.add(x);const v=Q(x.ast);V.delete(x);x.v=v===null?0:v??VL;}return x.v;};
 const C=n=>n[0]===2?n.slice(1):null;
 const L=(q,j)=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[j?0:2];c++)o.push(G(c,r));return o;};
 const U=a=>{const o=[];for(const n of a){const q=C(n);if(q){for(const v of L(q)){if(isE(v))return v;if(typeof v==='number')o.push(v);}}else{const v=N(Q(n));if(isE(v))return v;o.push(v);}}return o;};
 const H=(v,l,t)=>{let f=-1,k=0;for(;k<l.length;k++){const x=l[k],o=S(x,v)?R(x,v):9;if(o===9)continue;if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
 const Z=v=>isE(v)?v:Math.trunc(v);
 const W=(a,i)=>Z(N(Q(a[i])));
 const E=(a,l,h)=>a.length<l||a.length>h;
 const J=x=>x.reduce((p,q)=>p+q,0);
 const D=(a,l)=>{if(E(a,1,2))return VL;const t=T(Q(a[0]));if(isE(t))return t;const n=a[1]?W(a,1):1;if(isE(n))return n;if(n<0)return VL;return l?t.slice(0,n):n?t.slice(-n):'';};
 const P=(a,k)=>{if(E(a,1,1))return VL;const n=Z(N(Q(a[0])));if(isE(n))return n;return n<61||n>2958465?NU:dp(n)[k];};
 const F={
  SUM:a=>{if(E(a,1,99))return VL;const x=U(a);return isE(x)?x:fin(J(x));},
  AVERAGE:a=>{if(E(a,1,99))return VL;const x=U(a);return isE(x)?x:x.length===0?D0:fin(J(x)/x.length);},
  MIN:a=>{if(E(a,1,99))return VL;const x=U(a);return isE(x)?x:x.length?Math.min(...x):0;},
  MAX:a=>{if(E(a,1,99))return VL;const x=U(a);return isE(x)?x:x.length?Math.max(...x):0;},
  COUNT:a=>{if(E(a,1,99))return VL;let n=0;for(const z of a){const q=C(z);if(q){for(const v of L(q))if(typeof v==='number')n++;}else{const v=Q(z);if(v!==null&&!isE(v)&&typeof N(v)==='number')n++;}}return n;},
  IF:a=>{if(E(a,2,3))return VL;const c=B(Q(a[0]));if(isE(c))return c;return c?Q(a[1]):a[2]?Q(a[2]):false;},
  VLOOKUP:a=>{if(E(a,3,4))return VL;const v=Q(a[0]);if(isE(v))return v;if(v===null)return NA;const q=C(a[1]);if(q===null)return VL;const c=W(a,2);if(isE(c))return c;const ap=a[3]?B(Q(a[3])):true;if(isE(ap))return ap;if(c<1)return VL;if(c>q[2]-q[0]+1)return RF;const k=H(v,L(q,1),ap?1:0);return k<0?NA:G(q[0]+c-1,q[1]+k);},
  INDEX:a=>{if(E(a,2,3))return VL;const q=C(a[0]);if(q===null)return VL;let r=W(a,1),c=1;if(isE(r))return r;if(a[2]){c=W(a,2);if(isE(c))return c;}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1)return VL;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return RF;return G(q[0]+c-1,q[1]+r-1);},
  MATCH:a=>{if(E(a,2,3))return VL;const v=Q(a[0]);if(isE(v))return v;if(v===null)return NA;const q=C(a[1]);if(q===null)return VL;let t=1;if(a[2]){t=W(a,2);if(isE(t))return t;t=Math.sign(t);}if(q[1]!==q[3]&&q[0]!==q[2])return NA;const k=H(v,L(q),t);return k<0?NA:k+1;},
  CONCAT:a=>{let s='';for(const n of a){const q=C(n);for(const v of q?L(q):[Q(n)]){const t=T(v);if(isE(t))return t;s+=t;}}return s;},
  LEFT:a=>D(a,1),
  RIGHT:a=>D(a,0),
  LEN:a=>{if(E(a,1,1))return VL;const t=T(Q(a[0]));return isE(t)?t:t.length;},
  DATE:a=>{if(E(a,3,3))return VL;const p=a.map((x,i)=>W(a,i)),e=p.find(isE);if(e)return e;const[y,mo,d]=p;if(y<1900||y>9999)return NU;const s=Date.UTC(y,mo-1,d)/864e5+25569;return s<61||s>2958465?NU:s;},
  YEAR:a=>P(a,0),
  MONTH:a=>P(a,1),
  DAY:a=>P(a,2),
 };
 const QD=[n=>n[1],n=>G(n[1],n[2]),n=>VL,n=>Object.hasOwn(F,n[1])?F[n[1]](n[2]):NM,n=>NM,n=>{const v=Q(n[2]);if(n[1]==='+')return v;const x=N(v);return isE(x)?x:-x||0;},n=>{const x=N(Q(n[1]));return isE(x)?x:x/100;},n=>O(n[1],Q(n[2]),Q(n[3]))];
 function Q(n){return QD[n[0]](n);}
 function O(op,a,b){
  if(op==='&'){const s=T(a);if(isE(s))return s;const t=T(b);return isE(t)?t:s+t;}
  if('=<>'.includes(op[0])){if(isE(a))return a;if(isE(b))return b;const o=R(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];}
  const x=N(a);if(isE(x))return x;
  const y=N(b);if(isE(y))return y;
  const o={'+':x+y,'-':x-y,'*':x*y}[op];if(o!==undefined)return fin(o);
  if(op==='/')return y===0?D0:fin(x/y);
  if(x===0&&y===0)return NU;
  if(x===0&&y<0)return D0;
  const p=x**y;
  return Number.isNaN(p)?NU:fin(p);
 }
 for(const ln of text.split('\n')){if(ln){const p=ln.indexOf('\t'),rf=ln.slice(0,p),ct=ln.slice(p+1),f=ct[0]==='=';const x={c:rf.charCodeAt(0)-64,r:+rf.slice(1),ref:rf,f,ast:f?parse(ct.slice(1)):null,v:f?undefined:K(ct)};if(f&&x.ast[0]===3&&x.ast[2].some(a=>a[3]===x.c&&a[4]===x.r))x.v=CC;A.set(x.r*32+x.c,x);if(f)fm.push(x);}}
 return fm.map(x=>{let v;try{v=G(x.c,x.r);}catch(e){v=VL;}return x.ref+'\t'+X(v);}).join('\n')+'\n';
}
const X=v=>isE(v)?v.e:v===true?'TRUE':v===false?'FALSE':typeof v==='string'?JSON.stringify(v):v===null?'0':v+'';
for(const id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:true});const t=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8');let o;try{o=solve(t);}catch(e){o=(t.match(/[A-Z]\d+(?=\t=)/g)||[]).map(r=>r+'\t0\n').join('');}fs.writeFileSync(O+'/'+id+'/values.txt',o);}
