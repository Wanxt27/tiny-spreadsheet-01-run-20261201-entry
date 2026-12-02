import fs from'node:fs';const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const E=c=>({e:c}),Q=v=>v&&typeof v=='object';const R=/^[+-]?(\d*\.?\d+)(e[+-]?\d+)?%?$/i;
const N=v=>{if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;if(v==null)return 0;if(Q(v))return v;let s=v.trim();if(!R.test(s))return E('#VALUE!');let n=+s.replace('%','');return s.at(-1)=='%'?n/100:n;};
const T=v=>typeof v=='string'?v:v==null?'':typeof v=='boolean'?v?'TRUE':'FALSE':Q(v)?v:+v.toPrecision(15)+'';
const B=v=>typeof v=='boolean'?v:typeof v=='number'?v!==0:v==null?false:Q(v)?v:({TRUE:true,FALSE:false}[v.toUpperCase()]??E('#VALUE!'));
const Y=v=>v==null?9:typeof v=='number'?0:typeof v=='string'?1:2;
const z=b=>Y(b)==0?0:Y(b)==1?'':false;
const C=(a,b)=>{if(a==null)a=z(b);if(b==null)b=z(a);let x=Y(a),y=Y(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;};
function X(s){let A=[],M=s.match(/"([^"]|"")*"|\$?[A-Za-z]+\$?\d+|[A-Za-z]+|\d*\.?\d+|<>|<=|>=|[^ ]/g);
for(let i=0;i<M.length;i++){let t=M[i];
if(t[0]=='"')A.push({t:'s',v:t.slice(1,-1).replace(/""/g,'"')});
else if(/[A-Za-z$]/.test(t[0])){let w=t.toUpperCase().replace(/\$/g,'');A.push(/^[A-Z]+\d+$/.test(w)&&M[i+1]!='('?{t:'r',v:w}:{t:'w',v:w});}
else if(/[0-9.]/.test(t[0]))A.push({t:'n',v:+t});
else A.push({t:'o',v:t});}return A;}
const BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function P(A){let p=0;const k=()=>A[p],x=()=>A[p++],q=()=>k()&&k().t=='o'?k().v:'';
function e(m){let t=x(),l;
if(t.t!='w'&&t.t!='o'){l=t;if(t.t=='r'&&q()==':'){x();l={t:'g',a:t.v,b:x().v};}}
else if(t.t=='w'){if(t.v=='TRUE'||t.v=='FALSE')l={t:'B',v:t.v=='TRUE'};
else if(q()=='('){x();let z=[];if(q()!=')')for(;;){z.push(e(0));if(q()==','){x();continue;}break;}x();l={t:'c',f:t.v,a:z};}
else l={t:'m'};}
else if(t.t=='o'&&t.v=='('){l={t:'v',x:e(0)};x();}
else if(t.t=='o'&&(t.v=='-'||t.v=='+')){let r=e(6);l=t.v=='-'?{t:'u',x:r}:r;}
else l={t:'m'};
while(q()=='%'){x();l={t:'p',x:l};}
while(BP[q()]>=m){let o=x().v;l={t:'d',o,l,r:e(BP[o]+1)};}
return l;}
return e(0);}
const S=r=>[r.charCodeAt(0),+r.slice(1)];
let $h;
function W(x){if(x.t=='r'){let[c,r]=S(x.v);$h=[c,r,1,1];return[x.v];}if(x.t!='g')return null;let[c,r]=S(x.a),[e,t]=S(x.b),z=[],a=Math.min(c,e),b=Math.max(c,e),u=Math.min(r,t),v=Math.max(r,t);$h=[a,u,b-a+1,v-u+1];for(let n=u;n<=v;n++)for(let o=a;o<=b;o++)z.push(String.fromCharCode(o)+n);return z;}
function U(v,A,t){let q=-1,y=Y(v);for(let i=0;i<A.length;i++){let c=A[i];if(c==null||Q(c)||Y(c)!=y)continue;let k=C(c,v);if(t==0&&k==0)return i;if(t&&t*k>0)break;if(t)q=i;}return q;}
function V(x,K){switch(x.t){
case 'n':case 's':case 'B':return x.v;
case 'm':return E('#NAME?');case 'r':return K(x.v);case 'g':return E('#VALUE!');case 'v':return V(x.x,K);
case 'p':case 'u':{let v=V(x.x,K);if(Q(v))return v;let n=N(v);return Q(n)?n:x.t=='p'?n/100:-n||0;}
case 'd':{let l=V(x.l,K);if(Q(l))return l;let r=V(x.r,K);if(Q(r))return r;let o=x.o;
if(o=='&')return T(l)+T(r);
if('<=>'.includes(o[0])){let k=C(l,r);return{'=':k==0,'<>':k!=0,'<':k<0,'>':k>0,'<=':k<=0,'>=':k>=0}[o];}
let a=N(l),z=N(r);if(Q(a)||Q(z))return Q(a)?a:z;
if(o=='/'&&z===0)return E('#DIV/0!');
let v={'+':a+z,'-':a-z,'*':a*z,'/':a/z,'^':a**z}[o];
if(o=='^'){if(a===0&&z===0)return E('#NUM!');if(a===0&&z<0)return E('#DIV/0!');if(Number.isNaN(v))return E('#NUM!');}
return Number.isFinite(v)?v:E('#NUM!');}
case 'c':return K2(x,K);}}
function A(f,a,K){let s=0,c=0,n=Infinity,w=-Infinity;const h=v=>{s+=v;c++;n=Math.min(n,v);w=Math.max(w,v);};
for(let g of a){let q=W(g);
if(q){for(let r of q){let v=K(r);if(Q(v))return v;if(typeof v=='number')h(v);}}
else{let v=V(g,K);if(Q(v))return v;let z=N(v);if(Q(z))return z;h(z);}}
if(f=='SUM')return Number.isFinite(s)?s:E('#NUM!');
if(f=='AVERAGE')return Number.isFinite(s)?c?s/c:E('#DIV/0!'):E('#NUM!');
return c?(f=='MIN'?n:w):0;}
function K2(x,K){let f=x.f,a=x.a;
let M='SUM*AVERAGE*MIN*MAX*COUNT*CONCAT*IF2-3VLOOKUP3-4INDEX2-3MATCH2-3LEFT-2RIGHT-2LEN1DATE3YEAR1MONTH1DAY1',Z={};
for(let q of M.matchAll(/([A-Z]+)(\d)?(?:-(\d)|\*)?/g))Z[q[1]]=[+q[2]||1,q[0].includes('*')?1/0:+(q[3]||q[2]||1)];
if(!(f in Z))return E('#NAME?');
let[lo,hi]=Z[f];if(a.length<lo||a.length>hi)return E('#VALUE!');
const I2=g=>{let v=V(g,K);if(Q(v))return v;let n=N(v);return Q(n)?n:Math.trunc(n);};
if(f=='SUM'||f=='AVERAGE'||f=='MIN'||f=='MAX')return A(f,a,K);
if(f=='COUNT'){let c=0;for(let g of a){let q=W(g);if(q){for(let r of q)if(typeof K(r)=='number')c++;}else{let v=V(g,K);if(!Q(v)&&(typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!Q(N(v))))c++;}}return c;}
if(f=='CONCAT'){let o='';for(let g of a){let q=W(g);if(q){for(let r of q){let v=K(r);if(Q(v))return v;o+=T(v);}}else{let v=V(g,K);if(Q(v))return v;o+=T(v);}}return o;}
if(f=='IF'){let v=V(a[0],K),z=Q(v)?v:B(v);if(Q(z))return z;return z?V(a[1],K):a[2]?V(a[2],K):false;}
if(f=='VLOOKUP'){let v=V(a[0],K);if(Q(v))return v;if(v==null)return E('#N/A');let tb=W(a[1]);if(!tb)return E('#VALUE!');let[c0,r0,w,h]=$h,ci=I2(a[2]);if(Q(ci))return ci;let ap=a[3]?B(V(a[3],K)):true;if(Q(ap))return ap;if(ci<1)return E('#VALUE!');if(ci>w)return E('#REF!');let L=[];for(let r=r0;r<r0+h;r++)L.push(K(String.fromCharCode(c0)+r));let ix=U(v,L,ap?1:0);if(ix<0)return E('#N/A');return K(String.fromCharCode(c0+ci-1)+(r0+ix));}
if(f=='INDEX'){let rg=W(a[0]);if(!rg)return E('#VALUE!');let[c0,r0,w,h]=$h,row=1,col=1;if(a.length==2){let t=I2(a[1]);if(Q(t))return t;if(h==1&&w>1)col=t;else row=t;}else{let t1=I2(a[1]);if(Q(t1))return t1;row=t1;let t2=I2(a[2]);if(Q(t2))return t2;col=t2;}if(row<1||col<1)return E('#VALUE!');if(row>h||col>w)return E('#REF!');return K(String.fromCharCode(c0+col-1)+(r0+row-1));}
if(f=='MATCH'){let v=V(a[0],K);if(Q(v))return v;if(v==null)return E('#N/A');let rg=W(a[1]);if(!rg)return E('#VALUE!');let[,,w,h]=$h,ty=1;if(a[2]){let tn=I2(a[2]);if(Q(tn))return tn;ty=Math.sign(tn);}if(h>1&&w>1)return E('#N/A');let ix=U(v,rg.map(r=>K(r)),ty);return ix<0?E('#N/A'):ix+1;}
if(f=='LEFT'||f=='RIGHT'){let v=V(a[0],K);if(Q(v))return v;let t=T(v),n=1;if(a[1]){let nn=I2(a[1]);if(Q(nn))return nn;n=nn;}if(n<0)return E('#VALUE!');return f[0]=='L'?t.slice(0,n):n?t.slice(-n):'';}
if(f=='LEN'){let v=V(a[0],K);return Q(v)?v:T(v).length;}
if(f=='DATE'){let d=[];for(let g of a){let n=I2(g);if(Q(n))return n;d.push(n);}let[y,m,da]=d;if(y<1900||y>9999)return E('#NUM!');let s=Math.floor(Date.UTC(y,m-1,1)/864e5)+25569+da-1;if(s<61||s>2958465)return E('#NUM!');return s;}
let k={YEAR:0,MONTH:1,DAY:2}[f],n=I2(a[0]);if(Q(n))return n;if(n<61||n>2958465)return E('#NUM!');return new Date((n-25569)*864e5).toISOString().slice(0,10).split('-').map(Number)[k];}
let $,$m,$c;
function Z(r){let c=$.get(r);if(c===undefined)return null;if(!c.f)return c;if($c.has(r))return E('#CIRC!');if($m.has(r))return $m.get(r);$m.set(r,V(P(X(c.f)),Z));return $m.get(r);}
function W2(t){$=new Map();$m=new Map();let o=[];for(let ln of t.split('\n')){if(!ln)continue;let[r,ct]=ln.split('\t'),v=ct[0]=='='?{f:ct.slice(1)}:ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:/^-?[\d.]+$/.test(ct)?+ct:ct;$.set(r,v);if(v&&v.f)o.push(r);}return o;}
function G(o){let e=new Map();for(let r of o){let z=new Set();for(let t of X($.get(r).f))if(t.t=='r'){let c=$.get(t.v);if(c&&c.f)z.add(t.v);}e.set(r,z);}let c=new Set();for(let r of o){let st=[...e.get(r)],n=new Set();while(st.length){let x=st.pop();if(x===r){c.add(r);break;}if(!n.has(x)){n.add(x);st.push(...e.get(x));}}}return c;}
const J=v=>v==null?'0':typeof v=='number'?v+'':typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':v.e;
for(let id of fs.readdirSync(I)){let w=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8'),o=W2(w);$c=G(o);let s='',d=O+'/'+id;for(let r of o)s+=r+'\t'+J(Z(r))+'\n';fs.mkdirSync(d,{recursive:true});fs.writeFileSync(d+'/values.txt',s);}
