import{mkdirSync as mk,readdirSync as rd,readFileSync as rf,writeFileSync as wf}from'node:fs';import{join as J}from'node:path';
const[$V,$N,$D,$R,$A,$F,$C]='#VALUE! #NUM! #DIV/0! #REF! #NAME? #N/A #CIRC!'.split(' ').map(e=>({e}));
const E=v=>v?.e!=undefined;
const nu=v=>typeof v=='number',st=v=>typeof v=='string',bo=v=>typeof v=='boolean';
const i=x=>isFinite(x)?x:$N,j=(a,l,h)=>a.length<l||a.length>h;
const RE=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/gy,cd=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function ps(src){
const ts=[...src.matchAll(RE)];let i=0;
const op=v=>ts[i]?.[5]==v,PV={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function pm(){const t=ts[i++];
if(t[1]||t[2])return['v',t[1]?+t[1]:t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const[p,q]=t[3].replaceAll('$','').split(':');const A=cd(p),B=q?cd(q):A;return['r',Math.min(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[0],B[0]),Math.max(A[1],B[1]),q?0:1];}
if(t[4]){const w=t[4].toUpperCase();
if(op('(')){const as=[];do{i++;if(!op(')'))as.push(ex(1));}while(op(','));i++;return['f',w,as];}
return w=='TRUE'||w=='FALSE'?['v',w=='TRUE']:['n',w];}
const e=ex(1);i++;return e;}
function ex(m){let a;
if(op('-')||op('+'))a=['u',ts[i++][5],ex(6)];
else{a=pm();while(op('%')){i++;a=['u','%',a];}}
while(PV[ts[i]?.[5]]>=m){const o=ts[i++][5];a=['b',o,a,ex(PV[o]+1)];}return a;}
return ex(1);}
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function cv(v,m){if(E(v))return v;
if(v==null)return[0,'',false][m];
const t=typeof v;
if(t=='number')return m==0?v:m==1?parseFloat(v.toPrecision(15))+'':v!=0;
if(t=='string'){if(m==1)return v;
if(m==0){const z=NR.exec(v);return z==null?$V:z[2]=='%'?+z[1]/100:+z[1];}
v=v.toUpperCase();return v=='TRUE'?true:v=='FALSE'?false:$V;}
return m==0?v?1:0:m==1?v?'TRUE':'FALSE':v;}
const rk=v=>nu(v)?0:st(v)?1:2;
function o(a,b){if(a==null)a=b==null?0:nu(b)?0:st(b)?'':false;
if(b==null)b=nu(a)?0:st(a)?'':false;
const p=rk(a),q=rk(b);if(p!=q)return p<q?-1:1;
if(p==1){a=a.toLowerCase();b=b.toLowerCase();}else a=+a,b=+b;return a<b?-1:a>b?1:0;}
function s(v,L,t){let f=-1;
for(let k=0;k<L.length;k++){
const x=L[k];
if(x==null||E(x)||rk(x)!=rk(v))continue;
const d=o(x,v);if(t==0&&d==0)return k;
if(t!=0){if(t==1?d<=0:d>=0)f=k;else break;}}return f;}
let M,Y,L,Q;
function g(c,r){const x=M.get(r*32+c);
if(!x)return null;
if(!x.a)return x.v;
if(Y.has(x))return $C;
if(x.v===undefined)x.v=w(x.a)??0;return x.v;}
function h(n){const o=[];
for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)o.push(g(c,r));return o;}
function u(a){const o=[];
for(const g of a){
if(g[0]==='r'){for(const v of h(g)){if(E(v))return v;if(nu(v))o.push(v);}}
else{const v=cv(w(g),0);if(E(v))return v;o.push(v);}}
return o;}
function k(a,L){if(j(a,1,2))return $V;
const t=cv(w(a[0]),1);if(E(t))return t;
const n=a[1]?x(a[1]):1;
if(E(n))return n;
if(n<0)return $V;return L?t.slice(0,n):n==0?'':t.slice(-n);}
function b(a,k){if(a.length!=1)return $V;
const n=x(a[0]);
if(E(n))return n;if(n<61||n>2958465)return $N;
const d=new Date((n-25569)*864e5);
return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];}
const x=a=>{const v=cv(w(a),0);return E(v)?v:Math.trunc(v);},l=a=>{
const v=w(a[0]);
if(E(v))return v;
if(v==null)return $F;
if(a[1][0]!='r')return $V;L=v;Q=a[1];return null;};
const FN={
SUM(a){const x=u(a);return E(x)?x:i(x.reduce((p,v)=>p+v,0));},AVERAGE(a){const x=u(a);return E(x)?x:x.length?i(x.reduce((p,v)=>p+v,0)/x.length):$D;},
MIN(a){const x=u(a);return E(x)?x:x.reduce((p,v)=>v<p?v:p,x[0]??0);},MAX(a){const x=u(a);return E(x)?x:x.reduce((p,v)=>v>p?v:p,x[0]??0);},
COUNT(a){let n=0;for(const g of a){if(g[0]=='r'){for(const v of h(g))if(nu(v))n++;}else{const v=w(g);if(nu(v)||bo(v)||st(v)&&!E(cv(v,0)))n++;}}return n;},
IF(a){if(j(a,2,3))return $V;const c=cv(w(a[0]),2);if(E(c))return c;return c?w(a[1]):a[2]?w(a[2]):false;},VLOOKUP(a){if(j(a,3,4))return $V;const e=l(a);if(e)return e;
const c=x(a[2]);if(E(c))return c;
const p=a[3]?cv(w(a[3]),2):true;if(E(p))return p;
if(c<1)return $V;
if(c>Q[3]-Q[1]+1)return $R;
const k=s(L,h(['r',Q[1],Q[2],Q[1],Q[4]]),p?1:0);
return k<0?$F:g(Q[1]+c-1,Q[2]+k);},INDEX(a){if(j(a,2,3))return $V;const q=a[0];if(q[0]!='r')return $V;
let r=x(a[1]);if(E(r))return r;
let c=1;
if(a[2]){c=x(a[2]);if(E(c))return c;}
else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1;}
if(r<1||c<1)return $V;
if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return $R;
return g(q[1]+c-1,q[2]+r-1);},MATCH(a){if(j(a,2,3))return $V;const e=l(a);if(e)return e;
let t=1;
if(a[2]){t=x(a[2]);if(E(t))return t;t=Math.sign(t);}
if(Q[2]!=Q[4]&&Q[1]!=Q[3])return $F;
const k=s(L,h(Q),t);
return k<0?$F:k+1;},CONCAT(a){let s='';for(const g of a){const vs=g[0]=='r'?h(g):[w(g)];for(const v of vs){const t=cv(v,1);if(E(t))return t;s+=t;}}return s;},
LEFT(a){return k(a,1);},RIGHT(a){return k(a,0);},LEN(a){if(a.length!=1)return $V;const t=cv(w(a[0]),1);return E(t)?t:t.length;},DATE(a){if(a.length!=3)return $V;const p=[];
for(const g of a){const y=x(g);if(E(y))return y;p.push(y);}
if(p[0]<1900||p[0]>9999)return $N;
const s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return s<61||s>2958465?$N:s;},
YEAR(a){return b(a,0);},MONTH(a){return b(a,1);},DAY(a){return b(a,2);}};
function w(n){
switch(n[0]){
case'v':return n[1];
case'r':return n[5]?g(n[1],n[2]):$V;
case'n':return $A;
case'u':{const v=w(n[2]);if(n[1]=='+')return v;const x=cv(v,0);if(E(x))return x;return n[1]=='%'?x/100:x==0?0:-x;}
case'f':{const f=FN[n[1]];return f?f(n[2]):$A;}

case'b':{const p=n[1],a=w(n[2]),b=w(n[3]);
if(p=='&'){const s=cv(a,1);if(E(s))return s;const t=cv(b,1);return E(t)?t:s+t;}
if('=<>'.includes(p[0])){if(E(a))return a;if(E(b))return b;const d=o(a,b);return{'=':d==0,'<>':d!=0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[p];}
const x=cv(a,0);if(E(x))return x;const y=cv(b,0);if(E(y))return y;
if(p=='^'){if(x==0)return y==0?$N:y<0?$D:0;return i(x**y);}
if(p=='/')return y==0?$D:i(x/y);
return i(p=='+'?x+y:p=='-'?x-y:x*y);}}}
function z(t){M=new Map();const fm=[];
for(const s of t.split('\n'))if(s){
const b=s.indexOf('\t'),e=s.slice(b+1),hd=s.slice(0,b),[c,r]=cd(hd);
if(e[0]=='='){const x={c,r,a:ps(e.slice(1)),ref:hd};M.set(r*32+c,x);fm.push(x);}
else{const v=e[0]==="'"?e.slice(1):e=='TRUE'?true:e=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(e)?+e:e;M.set(r*32+c,{v});}}
for(const x of fm){
const S=new Set(),K=[x.a];
while(K.length){const n=K.pop();
if(n[0]=='r'){for(const y of fm)if(y.c>=n[1]&&y.c<=n[3]&&y.r>=n[2]&&y.r<=n[4])S.add(y);}
else K.push(...(n[0]=='f'?n[2]:n.slice(2)));}
x.d=[...S];}
Y=new Set();
for(const x of fm){
const n=new Set(),K=[...x.d];
while(K.length){const v=K.pop();if(v==x){Y.add(x);break;}if(!n.has(v)){n.add(v);K.push(...v.d);}}}
return fm.map(x=>{const v=g(x.c,x.r);return x.ref+'\t'+(E(v)?v.e:bo(v)?v?'TRUE':'FALSE':st(v)?JSON.stringify(v):v+'')+'\n';}).join('');}
const{MAKEFUN_INPUT_DIR:IN='/input',MAKEFUN_OUTPUT_DIR:OD='/output'}=process.env;for(const id of rd(IN)){mk(J(OD,id),{recursive:true});wf(J(OD,id,'values.txt'),z(rf(J(IN,id,'workbook.txt'),'utf8')));}
