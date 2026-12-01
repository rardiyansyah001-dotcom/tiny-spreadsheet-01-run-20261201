import fs from'node:fs'
const p=process.env,I=p.MAKEFUN_INPUT_DIR??'/input',O=p.MAKEFUN_OUTPUT_DIR??'/output'
const E=c=>({e:c}),e=v=>v?.e,Y=x=>Number.isFinite(x)?x:E('#NUM!'),X=s=>[s.charCodeAt(0)-64,+s.slice(1)]
const R=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y
const P=s=>{const K=[];let m;R.lastIndex=0;while(R.lastIndex<s.length&&(m=R.exec(s)))K.push(m[1]?'n'+m[1]:m[2]?'s'+m[2].slice(1,-1).replaceAll('""','"'):m[3]?'r'+m[3].replaceAll('$',''):m[4]?'w'+m[4].toUpperCase():m[5]);let i=0;const o=v=>K[i]==v,q=v=>{if(o(v)){i++;return 1}return 0},b=(n,a)=>()=>{let x=n();while(a.includes(K[i])){const y=K[i++];x=['B',y,x,n()]}return x},r=()=>{const t=K[i++];if(t[0]=='n')return['L',+t.slice(1)];if(t[0]=='s')return['L',t.slice(1)];if(t[0]=='r'){const z=t.slice(1).split(':'),a=X(z[0]),c=X(z[1]||z[0]);return['G',Math.min(a[0],c[0]),Math.min(a[1],c[1]),Math.max(a[0],c[0]),Math.max(a[1],c[1])]}if(t[0]=='w'){const y=t.slice(1);if(o('(')){i++;const a=[];if(!o(')')){a.push(C());while(q(','))a.push(C())}q(')');return['F',y,a]}return y=='TRUE'||y=='FALSE'?['L',y=='TRUE']:['N',y]}const z=C();q(')');return z},u=()=>{if(o('-')||o('+')){const y=K[i++];return['U',y,u()]}return r()},c=()=>{let x=u();while(o('%')){i++;x=['P',x]}return x},C=b(b(b(b(b(c,'^'),'*/'),'+-'),'&'),'=<> <= >=' );return C()}
const W=txt=>{
const M=new Map(),Q=[];
for(const l of txt.split('\n')){if(!l)continue;const b=l.indexOf('\t'),f=l.slice(0,b),[c,r]=X(f),s=l.slice(b+1),x={c,r};if(s[0]=='='){x.a=P(s.slice(1));Q.push([f,x])}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?!0:s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s;M.set(r*32+c,x)}
const N=(n,o)=>{if(!Array.isArray(n))return;if(n[0]=='G')o.push(n.slice(1));else for(const x of n)N(x,o)};
const A=[...M.values()].filter(x=>x.a),d=new Map();
for(const f of A){const q=[];N(f.a,q);d.set(f,new Set(A.filter(g=>q.some(v=>g.c>=v[0]&&g.c<=v[2]&&g.r>=v[1]&&g.r<=v[3]))))}
const Y2=new Set();
for(const f of A){const s=new Set([f]),k=[...d.get(f)];while(k.length){const g=k.pop();if(g==f){Y2.add(f);break}if(!s.has(g)){s.add(g);k.push(...d.get(g))}}}
const V=(c,r)=>{const x=M.get(r*32+c);return!x?null:!x.a?x.v:Y2.has(x)?E('#CIRC!'):x.v==null?x.v=j(x.a)??0:x.v};
const J=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const n=v=>typeof v=='number'?v:v==null?0:e(v)?v:typeof v=='boolean'?+v:(m=>m?m[2]?+m[1]/100:+m[1]:E('#VALUE!'))(J.exec(v));
const t=v=>typeof v=='string'?v:v==null?'':e(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+Number(v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:e(v)?v:v==null?!1:typeof v=='number'?v!==0:(u=>u=='TRUE'?!0:u=='FALSE'?!1:E('#VALUE!'))(v.toUpperCase());
const k=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const z=v=>typeof v=='number'?0:typeof v=='string'?'':!1;
const O2=(a,b)=>{if(a==null)a=z(b);if(b==null)b=z(a);const x=k(a),y=k(b);if(x!=y)return x<y?-1:1;if(x==1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;const d=a-b;return d<0?-1:d>0?1:0};
const w=v=>v[0]=='G'?v.slice(1):null;
const C=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(V(c,r));return o};
const U=a=>{const o=[];for(const v of a){const q=w(v);if(q){for(const x of C(q)){if(e(x))return x;if(typeof x=='number')o.push(x)}}else{const x=n(j(v));if(e(x))return x;o.push(x)}}return o};
const K=(v,l,h)=>{let f=-1;for(let m=0;m<l.length;m++){const x=l[m];if(x==null||v==null||e(x)||e(v)||k(x)!=k(v))continue;const y=O2(x,v);if(h==0){if(y==0)return m}else if(h>0?y<=0:y>=0)f=m;else break}return f};
const g=v=>e(v)?v:Math.trunc(v);
const A2=(f,l,h)=>a=>a.length<l||a.length>h?E('#VALUE!'):f(a);
const D2=(a,l)=>{const y=t(j(a[0]));if(e(y))return y;const m=a.length>1?g(n(j(a[1]))):1;if(m<0)return E('#VALUE!');return l?y.slice(0,m):m?y.slice(-m):''};
const F2=(a,k)=>{let m=n(j(a[0]));m|=0;if(m<61||m>2958465)return E('#NUM!');const d=new Date((m-25569)*864e5);return k==0?d.getUTCFullYear():k==1?d.getUTCMonth()+1:d.getUTCDate()};
const mM=(a,h)=>{const x=U(a);if(e(x))return x;let m=x.length?x[0]:0;for(const y of x)if(h?y>m:y<m)m=y;return m};
const S2=(a,h)=>{const x=U(a);if(e(x))return x;const s=x.reduce((q,y)=>q+y,0);return h?x.length?Y(s/x.length):E('#DIV/0!'):Y(s)};
const H={
SUM:a=>S2(a,0),AVERAGE:a=>S2(a,1),MIN:a=>mM(a,0),MAX:a=>mM(a,1),
COUNT:a=>{let m=0;for(const x of a){const q=w(x);if(q){for(const v of C(q))typeof v=='number'&&m++;continue}const v=j(x);v!=null&&!e(n(v))&&m++}return m},
IF:A2(a=>{const c=B(j(a[0]));return e(c)?c:c?j(a[1]):a.length>2?j(a[2]):!1},2,3),
VLOOKUP:A2(a=>{const v=j(a[0]);if(e(v))return v;const q=w(a[1]);if(!q)return E('#VALUE!');const c=g(n(j(a[2])));const p=a.length>3?B(j(a[3])):!0;if(c<1)return E('#VALUE!');if(c>q[2]-q[0]+1)return E('#REF!');const y=K(v,C([q[0],q[1],q[0],q[3]]),p?1:0);return y<0?E('#N/A'):V(q[0]+c-1,q[1]+y)},3,4),
INDEX:A2(a=>{const q=w(a[0]);if(!q)return E('#VALUE!');let r=g(n(j(a[1])));if(e(r))return r;let c=1;if(a.length>2){c=g(n(j(a[2])))}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return E('#VALUE!');if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E('#REF!');return V(q[0]+c-1,q[1]+r-1)},2,3),
MATCH:A2(a=>{const v=j(a[0]);if(e(v))return v;const q=w(a[1]);if(!q)return E('#VALUE!');let h=a.length>2?g(n(j(a[2]))):1;h=Math.sign(h);if(q[1]!=q[3]&&q[0]!=q[2])return E('#N/A');const y=K(v,C(q),h);return y<0?E('#N/A'):y+1},2,3),
CONCAT:a=>{let s='';for(const x of a){const q=w(x);for(const v of q?C(q):[j(x)]){const y=t(v);if(e(y))return y;s+=y}}return s},
LEFT:A2(a=>D2(a,1),1,2),RIGHT:A2(a=>D2(a,0),1,2),
LEN:A2(a=>{const y=t(j(a[0]));return e(y)?y:y.length},1,1),
DATE:A2(a=>{const p=a.map(x=>g(n(j(x))));if(p[0]<1900||p[0]>9999)return E('#NUM!');const s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return s<61||s>2958465?E('#NUM!'):s},3,3),
YEAR:A2(a=>F2(a,0),1,1),MONTH:A2(a=>F2(a,1),1,1),DAY:A2(a=>F2(a,2),1,1)};
const bn=(o,a,b)=>{if(o=='&'){const s=t(a);if(e(s))return s;const y=t(b);return e(y)?y:s+y}if('<=>'.includes(o[0])){if(e(a))return a;if(e(b))return b;const r=O2(a,b);return o=='='?r==0:o=='<>'?r!=0:o=='<'?r<0:o=='>'?r>0:o=='<='?r<=0:r>=0}const x=n(a);if(e(x))return x;const y=n(b);if(e(y))return y;if('+-*'.includes(o))return Y(o=='+'?x+y:o=='-'?x-y:x*y);if(o=='/')return y==0?E('#DIV/0!'):Y(x/y);if(x==0&&y==0)return E('#NUM!');if(x==0&&y<0)return E('#DIV/0!');const p=Math.pow(x,y);return Number.isNaN(p)?E('#NUM!'):Y(p)};
function j(z){const k=z[0];if(k=='L')return z[1];if(k=='G')return z[1]==z[3]&&z[2]==z[4]?V(z[1],z[2]):E('#VALUE!');if(k=='N')return E('#NAME?');if(k=='U'){const v=j(z[2]);if(z[1]=='+')return v;const x=n(v);return e(x)?x:-x||0}if(k=='P'){const x=n(j(z[1]));return e(x)?x:x/100}if(k=='F'){const f=H[z[1]];return f?f(z[2]):E('#NAME?')}return bn(z[1],j(z[2]),j(z[3]))}
const f=v=>e(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):String(v);
return Q.map(([r,x])=>r+'\t'+f(V(x.c,x.r))+'\n').join('')};
for(const d of fs.readdirSync(I)){fs.mkdirSync(O+'/'+d,{recursive:!0});fs.writeFileSync(O+'/'+d+'/values.txt',W(fs.readFileSync(I+'/'+d+'/workbook.txt','utf8')))}
