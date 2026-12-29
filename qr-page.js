/* 페이지 맨 위의 QR코드. 누르면 크게 보인다. 원본: 클로드/page-qr (고치면 py page-qr/apply.py) */
(()=>{
const SITE='https://mcoding0217-bot.github.io',L=location,web=/^https?:$/.test(L.protocol)&&!/^(localhost|127\.|\[)/.test(L.hostname),m=decodeURI(L.pathname).match(/\/(classroom-ai-tools|codiny)\/.*$/);
const base=(web?L.origin+L.pathname:m?SITE+encodeURI(m[0]):'').replace(/index\.html$/,'');if(!base)return;
/* 지금 보고 있는 화면(#뒤)까지 담는다. 선생님 화면(#teacher)은 학생에게 가지 않게 뺀다 */
const now=()=>{const h=L.hash;return h.length<2||/^#teacher/i.test(h)||h.length>500?base:base+h};
/* QR코드 만들기 (바이트 모드, 오류 복구 M, 1~20판). qr('글자') → 칸[세로][가로] = true/false */
function qr(text){
 const ECC=[0,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26],BLK=[0,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16];
 const data=[...new TextEncoder().encode(text)];
 const raw=v=>{let r=(16*v+128)*v+64;if(v>=2){const n=Math.floor(v/7)+2;r-=(25*n-10)*n-55;if(v>=7)r-=36}return r};
 const cap=v=>Math.floor(raw(v)/8)-ECC[v]*BLK[v];
 let v=1;while(v<=20&&4+(v<10?8:16)+data.length*8>cap(v)*8)v++;if(v>20)throw Error('글자가 너무 길어요');
 /* 자료 */
 const bits=[],put=(x,n)=>{for(let i=n-1;i>=0;i--)bits.push(x>>>i&1)};put(4,4);put(data.length,v<10?8:16);data.forEach(b=>put(b,8));
 const C=cap(v)*8;put(0,Math.min(4,C-bits.length));put(0,(8-bits.length%8)%8);for(let p=0xEC;bits.length<C;p^=0xEC^0x11)put(p,8);
 const D=[];for(let i=0;i<bits.length;i+=8)D.push(parseInt(bits.slice(i,i+8).join(''),2));
 /* 오류 복구 */
 const mul=(x,y)=>{let z=0;for(let i=7;i>=0;i--){z=z<<1^(z>>>7)*0x11D;z^=(y>>>i&1)*x}return z};
 const e=ECC[v],g=Array(e).fill(0);g[e-1]=1;for(let i=0,root=1;i<e;i++){for(let j=0;j<e;j++){g[j]=mul(g[j],root);if(j+1<e)g[j]^=g[j+1]}root=mul(root,2)}
 const rem=d=>{const r=Array(e).fill(0);for(const b of d){const f=b^r.shift();r.push(0);g.forEach((c,i)=>r[i]^=mul(c,f))}return r};
 const nb=BLK[v],tot=Math.floor(raw(v)/8),short=nb-tot%nb,len=Math.floor(tot/nb),B=[];
 for(let i=0,k=0;i<nb;i++){const d=D.slice(k,k+len-e+(i<short?0:1));k+=d.length;const r=rem(d);if(i<short)d.push(null);B.push([...d,...r])}
 const out=[];for(let i=0;i<B[0].length;i++)for(const b of B)if(b[i]!==null)out.push(b[i]);
 /* 칸 채우기 */
 const N=v*4+17,M=Array.from({length:N},()=>Array(N).fill(false)),F=Array.from({length:N},()=>Array(N).fill(false)),set=(x,y,b)=>{M[y][x]=!!b;F[y][x]=true};
 for(let i=0;i<N;i++){set(6,i,i%2===0);set(i,6,i%2===0)}
 for(const [x,y] of[[3,3],[N-4,3],[3,N-4]])for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++){const d=Math.max(Math.abs(a),Math.abs(b)),X=x+a,Y=y+b;if(X>=0&&X<N&&Y>=0&&Y<N)set(X,Y,d!==2&&d!==4)}
 const al=[];if(v>1){const n=Math.floor(v/7)+2,st=Math.ceil((v*4+4)/(n*2-2))*2;for(let p=N-7;al.length<n-1;p-=st)al.unshift(p);al.unshift(6)}
 al.forEach((x,i)=>al.forEach((y,j)=>{const z=al.length-1;if(i===0&&j===0||i===0&&j===z||i===z&&j===0)return;for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)set(x+a,y+b,Math.max(Math.abs(a),Math.abs(b))!==1)}));
 const fmt=m=>{let r=m;for(let i=0;i<10;i++)r=r<<1^(r>>>9)*0x537;const q=(m<<10|r)^0x5412,b=i=>q>>>i&1;
  for(let i=0;i<=5;i++)set(8,i,b(i));set(8,7,b(6));set(8,8,b(7));set(7,8,b(8));for(let i=9;i<15;i++)set(14-i,8,b(i));
  for(let i=0;i<8;i++)set(N-1-i,8,b(i));for(let i=8;i<15;i++)set(8,N-15+i,b(i));set(8,N-8,1)};
 fmt(0);if(v>=7){let r=v;for(let i=0;i<12;i++)r=r<<1^(r>>>11)*0x1F25;const q=v<<12|r;for(let i=0;i<18;i++){const a=N-11+i%3,b=Math.floor(i/3);set(a,b,q>>>i&1);set(b,a,q>>>i&1)}}
 let k=0;for(let r=N-1;r>=1;r-=2){if(r===6)r=5;for(let t=0;t<N;t++)for(let j=0;j<2;j++){const x=r-j,y=(r+1&2)===0?N-1-t:t;if(!F[y][x]&&k<out.length*8){M[y][x]=!!(out[k>>>3]>>>(7-(k&7))&1);k++}}}
 const MK=[(x,y)=>(x+y)%2,(x,y)=>y%2,x=>x%3,(x,y)=>(x+y)%3,(x,y)=>(Math.floor(x/3)+Math.floor(y/2))%2,(x,y)=>x*y%2+x*y%3,(x,y)=>(x*y%2+x*y%3)%2,(x,y)=>((x+y)%2+x*y%3)%2];
 const mask=m=>{for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(!F[y][x]&&MK[m](x,y)===0)M[y][x]=!M[y][x]};
 const bad=()=>{let s=0,dark=0;const line=a=>{let c=1;for(let i=1;i<=N;i++){if(i<N&&a[i]===a[i-1])c++;else{if(c>=5)s+=c-2;c=1}}const t=a.map(b=>b?1:0).join('');for(const p of['10111010000','00001011101'])for(let i=t.indexOf(p);i>=0;i=t.indexOf(p,i+1))s+=40};
  for(let y=0;y<N;y++){line(M[y]);line(M.map(r=>r[y]));for(let x=0;x<N;x++){dark+=M[y][x];if(x&&y&&M[y][x]===M[y-1][x]&&M[y][x]===M[y][x-1]&&M[y][x]===M[y-1][x-1])s+=3}}
  return s+Math.floor(Math.abs(dark*20-N*N*10)/(N*N))*10};
 let best=0,min=Infinity;for(let m=0;m<8;m++){mask(m);fmt(m);const b=bad();if(b<min){min=b;best=m}mask(m)}mask(best);fmt(best);return M}
/* 흰 테두리 4칸을 포함해 그린다 */
function drawQR(cv,text,size=640){const m=qr(text),n=m.length+8,k=Math.max(1,Math.floor(size/n));cv.width=cv.height=n*k;const g=cv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,n*k,n*k);g.fillStyle='#000';m.forEach((r,y)=>r.forEach((b,x)=>b&&g.fillRect((x+4)*k,(y+4)*k,k,k)));return cv}
const host=document.createElement('div');host.id='page-qr';host.style.cssText='display:block;margin:0;padding:0;flex:none;width:100%;max-width:none';
const R=host.attachShadow({mode:'open'});
R.innerHTML=`<style>
:host{all:initial;display:block}@media print{:host{display:none!important}}
*{box-sizing:border-box}.top{display:flex;justify-content:flex-end;padding:6px 12px}
button{font:400 17px/1.2 Jua,"Malgun Gothic",sans-serif;color:#1d2547;cursor:pointer;border:0}
#o{display:flex;align-items:center;gap:8px;min-height:48px;padding:3px 14px 3px 4px;background:#fff;border-radius:12px;box-shadow:0 0 0 2px #b9d3ee}#o:hover{box-shadow:0 0 0 3px #2f6fd0}
#o canvas{width:42px;height:42px;display:block;image-rendering:pixelated}
button:focus-visible{outline:3px solid #2f6fd0;outline-offset:3px}
dialog{border:0;border-radius:24px;padding:20px;background:#fff;color:#1d2547;width:min(94vw,86vh,860px);max-width:none;max-height:97vh;overflow:auto;text-align:center;font:400 18px/1.4 Jua,"Malgun Gothic",sans-serif}
dialog::backdrop{background:rgba(214,234,255,.94)}
h2{margin:0;font:400 clamp(22px,3.4vh,34px)/1.25 Jua,"Malgun Gothic",sans-serif;word-break:keep-all;overflow-wrap:anywhere}
#b{display:block;margin:4px auto;width:min(100%,calc(97vh - 240px));min-width:min(100%,180px);height:auto;image-rendering:pixelated}
p{margin:0 0 12px;font-size:16px;color:#4d5672;overflow-wrap:anywhere;word-break:break-all}
#x{min-height:52px;padding:0 30px;font-size:20px;background:#ffd84d;border-radius:14px}#x:hover{background:#ffca1f}
</style><div class="top"><button type="button" id="o" aria-label="이 페이지 QR코드 크게 보기"><canvas id="s"></canvas>QR 크게 보기</button></div>
<dialog aria-labelledby="t"><h2 id="t"></h2><canvas id="b" role="img" aria-label="이 페이지로 가는 QR코드"></canvas><p id="u"></p><button type="button" id="x">닫기</button></dialog>`;
const $=i=>R.getElementById(i),D=R.querySelector('dialog');let key=false;
drawQR($('s'),base,140);
$('o').onclick=e=>{key=e.detail===0;const u=now();drawQR($('b'),u,1000);$('t').textContent=document.title;$('u').textContent=decodeURI(u);host.dataset.url=u;D.showModal();$('x').focus({preventScroll:true});D.scrollTop=0};
$('x').onclick=()=>D.close();
D.onclick=e=>{if(e.target===D){const r=D.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)D.close()}};
/* 닫은 뒤 스페이스바가 게임 대신 QR 단추를 누르지 않게 한다 */
D.onclose=()=>{if(!key)$('o').blur()};
for(const k of['keydown','keyup','keypress'])D.addEventListener(k,e=>e.stopPropagation());
document.body.prepend(host);
})();
