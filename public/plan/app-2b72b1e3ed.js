var _h=1,Oe=()=>"i"+(_h++).toString(36)+Math.random().toString(36).slice(2,6),Ht=(i,t,e)=>Math.max(t,Math.min(e,i)),se=i=>{let t=i.x2-i.x1,e=i.y2-i.y1,n=Math.hypot(t,e)||1e-6;return{L:n,ux:t/n,uy:e/n,nx:-e/n,ny:t/n}};function fn(i){let t=(a,l)=>Number.isFinite(+a)?+a:l,e=(i.walls||[]).map(a=>({id:String(a.id||Oe()),x1:t(a.x1,0),y1:t(a.y1,0),x2:t(a.x2,0),y2:t(a.y2,0),t:Ht(t(a.t,.1),.04,1.5)})).filter(a=>Math.hypot(a.x2-a.x1,a.y2-a.y1)>.08),n=new Set(e.map(a=>a.id)),s=a=>t(a,0),r=a=>/^[a-zA-Z0-9]{2,12}$/.test(a)?a:"white",o=a=>a[0]==="p"?["p",(a[1]||[]).slice(0,200).map(l=>[s(l[0]),s(l[1])]),s(a[2]),s(a[3]),r(a[4]),s(a[5])]:[["b","r","c","l"].includes(a[0])?a[0]:"b",...a.slice(1,7).map(s),(a[0]==="l"&&a.length>7,r(a[7]))];return{name:String(i.name||"\u05E4\u05E8\u05D5\u05D9\u05E7\u05D8"),h:Ht(t(i.h,2.7),2,6),north:t(i.north,0),walls:e,ops:(i.ops||[]).filter(a=>n.has(a.w)).map(a=>({id:String(a.id||Oe()),w:a.w,p:t(a.p,0),len:Ht(t(a.len,.9),.3,12),type:["door","window","slide","open","gdoor"].includes(a.type)?a.type:"door",sill:t(a.sill,0),head:t(a.head,2.1),flip:!!a.flip,side:!!a.side})),boxes:(i.boxes||[]).map(a=>({x:s(a.x),y:s(a.y),w:s(a.w),d:s(a.d),lo:s(a.lo),hi:s(a.hi)})),items:Array.isArray(i.items)?i.items.slice(0,400).map(a=>({k:String(a.k),x:s(a.x),y:s(a.y),r:s(a.r),a:(a.a||[]).slice(0,4).map(l=>typeof l=="boolean"?l:s(l)),p:a.k==="raw"?(a.p||[]).slice(0,200).map(o):void 0,flat:!!a.flat})):null,style:String(i.style||""),env:String(i.env||""),start:Array.isArray(i.start)?i.start.slice(0,3).map(s):null,labels:(i.labels||[]).map(a=>({id:String(a.id||Oe()),x:t(a.x,0),y:t(a.y,0),name:String(a.name||"").slice(0,40)}))}}var Ls=i=>({gdoor:{len:1,sill:0,head:2.4},door:{len:.9,sill:0,head:2.1},window:{len:1.4,sill:.95,head:2.15},slide:{len:2.4,sill:0,head:2.25},open:{len:1.2,sill:0,head:9}})[i];function na(){let i=(e,n,s,r,o,a)=>({id:e,x1:n,y1:s,x2:r,y2:o,t:a}),t=(e,n,s,r,o,a,l,c)=>({id:Oe(),w:e,p:n,len:s,type:r,sill:o,head:a,flip:l,side:c});return fn({name:"\u05D3\u05D9\u05E8\u05D4 \u05DC\u05D3\u05D5\u05D2\u05DE\u05D4",h:2.75,north:0,walls:[i("t",0,0,12,0,.25),i("r",12,0,12,8.5,.25),i("b",12,8.5,0,8.5,.25),i("l",0,8.5,0,0,.25),i("m",6.6,0,6.6,8.5,.1),i("h1",6.6,3.5,12,3.5,.1),i("h2",6.6,4.9,12,4.9,.1),i("v2",8.9,4.9,8.9,8.5,.1)],ops:[t("b",9.2,3.4,"slide",0,2.35),t("l",6.2,1.8,"window",.6,2.35),t("l",1.9,1.3,"window",1.05,2.2),t("t",9.4,1.9,"window",.8,2.3),t("b",1.5,1.6,"window",.9,2.25),t("b",4.3,.7,"window",1.4,2.2),t("m",4.2,1.3,"open",0,9),t("r",4.2,1,"door",0,2.1,!1,!0),t("h1",1,.8,"door",0,2.1,!0,!0),t("h2",1,.75,"door",0,2.1,!0,!1),t("h2",3.3,.8,"door",0,2.1,!0,!1)],labels:[{x:3.2,y:5.8,name:"\u05E1\u05DC\u05D5\u05DF"},{x:3.2,y:1.7,name:"\u05DE\u05D8\u05D1\u05D7"},{x:9.2,y:1.7,name:"\u05D7\u05D3\u05E8 \u05D4\u05D5\u05E8\u05D9\u05DD"},{x:9.3,y:4.2,name:"\u05DE\u05E1\u05D3\u05E8\u05D5\u05DF"},{x:7.7,y:6.6,name:"\u05D7\u05D3\u05E8 \u05E8\u05D7\u05E6\u05D4"},{x:10.5,y:6.6,name:"\u05D7\u05D3\u05E8 \u05D9\u05DC\u05D3\u05D9\u05DD"}]})}function Ho(i){let t=[["bath",/רחצ|אמבט|שירות|מקלח|bath|toilet|wc|shower/i],["kitchen",/מטבח|kitchen/i],["dining",/אוכל|dining/i],["balcony",/מרפסת|גינה|פטיו|balcon|terrace|patio/i],["living",/סלון|מגורים|אורחים|living|lounge|salon/i],["office",/עבודה|משרד|office|study/i],["store",/מחסן|ארונות|כביסה|שירותים|laundry|storage|closet/i],["hall",/מסדרון|מבואה|כניסה|פרוזדור|לובי|hall|corridor|entry|foyer/i],["master",/הורים|master/i],["bed",/חדר|שינה|ילדים|ממ|bed|room/i]];for(let[e,n]of t)if(n.test(i))return e;return"other"}var Rn=(i,t,e)=>{let n=se(e),s=Ht((i-e.x1)*n.ux+(t-e.y1)*n.uy,0,n.L);return{d:Math.hypot(i-e.x1-n.ux*s,t-e.y1-n.uy*s),s,L:n.L}};function Ji(i){let t={};for(let e of i.walls){let n=se(e),s=[0,0],r=[!0,!0];[[e.x1,e.y1],[e.x2,e.y2]].forEach(([o,a],l)=>{for(let c of i.walls)if(c!==e){let h=Rn(o,a,c),u=se(c),d=Math.abs(n.ux*u.uy-n.uy*u.ux);if(h.d>c.t/2+.03)continue;r[l]=!1,d>.2&&(h.s<.06||h.s>h.L-.06)&&(s[l]=Math.max(s[l],c.t/2))}}),t[e.id]={e0:s[0],e1:s[1],f0:r[0],f1:r[1]}}return t}function tn(i,t){let e=se(t).L;return i.ops.filter(n=>n.w===t.id).map(n=>({o:n,a:Ht(n.p-n.len/2,.02,e),b:Ht(n.p+n.len/2,0,e-.02),lo:Ht(n.sill,0,i.h),hi:Ht(n.head,.3,i.h)})).filter(n=>n.b-n.a>.1).sort((n,s)=>n.a-s.a).filter((n,s,r)=>!s||n.a>=r[s-1].b-1e-6)}function Is(i){let t=1e9,e=1e9,n=-1e9,s=-1e9;for(let T of i.walls)t=Math.min(t,T.x1,T.x2),n=Math.max(n,T.x1,T.x2),e=Math.min(e,T.y1,T.y2),s=Math.max(s,T.y1,T.y2);i.walls.length||(t=e=0,n=s=4),t-=1,e-=1,n+=1,s+=1;let r=Math.max(n-t,s-e)>45?.1:.05,o=Math.ceil((n-t)/r),a=Math.ceil((s-e)/r),l=o*a,c=new Uint8Array(l),h=new Uint8Array(l),u=Ji(i),d=(T,g,y,E,R,U=0)=>{let P=se(g),L=Math.max(g.t/2,r*.8)+U,F=[[y,-L],[y,L],[E,-L],[E,L]].map(([B,Z])=>[g.x1+P.ux*B+P.nx*Z,g.y1+P.uy*B+P.ny*Z]),O=Math.max(0,Math.floor((Math.min(...F.map(B=>B[0]))-t)/r)),H=Math.min(o-1,Math.ceil((Math.max(...F.map(B=>B[0]))-t)/r)),V=Math.max(0,Math.floor((Math.min(...F.map(B=>B[1]))-e)/r)),N=Math.min(a-1,Math.ceil((Math.max(...F.map(B=>B[1]))-e)/r));for(let B=V;B<=N;B++)for(let Z=O;Z<=H;Z++){let k=t+(Z+.5)*r-g.x1,J=e+(B+.5)*r-g.y1,Y=k*P.ux+J*P.uy,X=k*P.nx+J*P.ny;Y>=y&&Y<=E&&Math.abs(X)<=L&&(T[B*o+Z]=R)}};for(let T of i.walls){let g=u[T.id],y=se(T).L;d(c,T,-g.e0,y+g.e1,1)}for(let T of i.boxes||[])if(T.lo<.1&&T.hi>1.5)for(let g=Math.max(0,Math.round((T.y-e)/r));g<Math.min(a,Math.round((T.y+T.d-e)/r));g++)for(let y=Math.max(0,Math.round((T.x-t)/r));y<Math.min(o,Math.round((T.x+T.w-t)/r));y++)c[g*o+y]=1;h.set(c);for(let T of i.walls)for(let g of tn(i,T))g.lo<.15&&g.hi>1.7&&d(h,T,g.a,g.b,0,r);let f=new Int16Array(l),M=new Int32Array(l),_=1,m=[0,0],p=(T,g)=>{let y=0,E=0;for(M[y++]=T,f[T]=g;y;){let R=M[--y];E++;let U=R%o,P=R/o|0;U>0&&!c[R-1]&&!f[R-1]&&(f[R-1]=g,M[y++]=R-1),U<o-1&&!c[R+1]&&!f[R+1]&&(f[R+1]=g,M[y++]=R+1),P>0&&!c[R-o]&&!f[R-o]&&(f[R-o]=g,M[y++]=R-o),P<a-1&&!c[R+o]&&!f[R+o]&&(f[R+o]=g,M[y++]=R+o)}return E};p(0,1);for(let T=0;T<l;T++)if(!c[T]&&!f[T]){_++;let g=p(T,_);if(g*r*r<.3){for(let y=0;y<l;y++)f[y]===_&&(f[y]=0,c[y]=1,h[y]=1);_--}else m[_]=g}let b=Int16Array.from(f),x=[];for(let T=0;T<l;T++)f[T]&&x.push(T);for(;x.length;){let T=[];for(let g of x){let y=g%o;for(let E of[y>0?g-1:-1,y<o-1?g+1:-1,g-o,g+o])E>=0&&E<l&&!b[E]&&(b[E]=b[g],T.push(E))}x=T}let v={x0:t,y0:e,c:r,nx:o,ny:a,N:l,solid:c,block:h,reg:f,grown:b,nr:_};v.at=(T,g)=>{let y=Math.floor((T-t)/r),E=Math.floor((g-e)/r);return y<0||E<0||y>=o||E>=a?-1:E*o+y},v.pos=T=>[t+(T%o+.5)*r,e+((T/o|0)+.5)*r],v.rooms=[];for(let T=2;T<=_;T++){let g=i.labels.filter(y=>{let E=v.at(y.x,y.y);return E>=0&&f[E]===T});v.rooms.push({reg:T,area:m[T]*r*r,labels:g.length?g:[{name:"",x:null,y:null}]})}let A=[];v.zone=new Int16Array(l).fill(-1);for(let T of v.rooms){T.z0=A.length;for(let g of T.labels)A.push({name:g.name,type:Ho(g.name),reg:T.reg,x:g.x,y:g.y,n:0,open:T.labels.length>1});T.z1=A.length}let S={};for(let T of v.rooms)S[T.reg]=T;for(let T=0;T<l;T++){let g=S[f[T]];if(!g)continue;let y=g.z0;if(g.z1-g.z0>1){let[E,R]=v.pos(T),U=1e9;for(let P=g.z0;P<g.z1;P++){let L=Math.hypot(E-A[P].x,R-A[P].y);L<U&&(U=L,y=P)}}v.zone[T]=y,A[y].n++}let w=Ki(v,T=>f[T]<2);return A.forEach((T,g)=>{let y=-1,E=-1,R=0,U=0;for(let F=0;F<l;F++)if(v.zone[F]===g){let O=v.pos(F);R+=O[0],U+=O[1],w[F]>E&&(E=w[F],y=F)}T.area=T.n*r*r;let P=[R/(T.n||1),U/(T.n||1)],L=v.at(...P);T.c=L>=0&&v.zone[L]===g&&w[L]>.5*E?P:y>=0?v.pos(y):P,T.name||(T.name=T.area<2.2?"\u05D2\u05D5\u05DE\u05D7\u05D4":"\u05D7\u05D3\u05E8"),T.type==="other"&&T.area>=7&&(T.type="bed")}),v.zones=A,v.dist0=w,v}function Ki(i,t){let{nx:e,ny:n,N:s,c:r}=i,o=new Float32Array(s),a=r,l=r*1.4142;for(let c=0;c<s;c++)o[c]=t(c)?0:1e6;for(let c=0,h=0;c<n;c++)for(let u=0;u<e;u++,h++){let d=o[h];u&&(d=Math.min(d,o[h-1]+a)),c&&(d=Math.min(d,o[h-e]+a),u&&(d=Math.min(d,o[h-e-1]+l)),u<e-1&&(d=Math.min(d,o[h-e+1]+l))),o[h]=d}for(let c=n-1,h=s-1;c>=0;c--)for(let u=e-1;u>=0;u--,h--){let d=o[h];u<e-1&&(d=Math.min(d,o[h+1]+a)),c<n-1&&(d=Math.min(d,o[h+e]+a),u<e-1&&(d=Math.min(d,o[h+e+1]+l)),u&&(d=Math.min(d,o[h+e-1]+l))),o[h]=d}return o}function ia(i,t,e,n,s=.24){let{nx:r,N:o,c:a}=i,l=i.at(...e),c=i.at(...n);if(l<0||c<0)return null;let h=A=>{if(t[A]>s)return A;let S=-1,w=1e9,[T,g]=i.pos(A);for(let y=0;y<o;y++)if(t[y]>s){let E=i.pos(y),R=Math.hypot(E[0]-T,E[1]-g);R<w&&(w=R,S=y)}return w<2?S:-1};if(l=h(l),c=h(c),l<0||c<0)return null;let u=new Float32Array(o).fill(1e9),d=new Int32Array(o).fill(-1),f=[[0,l]],M=c%r,_=c/r|0;u[l]=0;let m=A=>{let S=f.push(A)-1;for(;S;){let w=S-1>>1;if(f[w][0]<=A[0])break;f[S]=f[w],S=w}f[S]=A},p=()=>{let A=f[0],S=f.pop();if(f.length){let w=0;for(;;){let T=2*w+1;if(T>=f.length||(T+1<f.length&&f[T+1][0]<f[T][0]&&T++,f[T][0]>=S[0]))break;f[w]=f[T],w=T}f[w]=S}return A},b=[[1,1],[-1,1],[r,1],[-r,1],[r+1,1.414],[r-1,1.414],[-r+1,1.414],[-r-1,1.414]],x=new Uint8Array(o);for(;f.length;){let A=p()[1];if(!x[A]){if(x[A]=1,A===c)break;for(let[S,w]of b){let T=A+S;if(T<0||T>=o||t[T]<=s||x[T])continue;let g=u[A]+w*a*(1+.5*Math.max(0,.6-t[T])/.4);g<u[T]&&(u[T]=g,d[T]=A,m([g+Math.hypot(T%r-M,(T/r|0)-_)*a,T]))}}}if(!x[c])return null;let v=[];for(let A=c;A>=0;A=d[A])v.push(i.pos(A));v.reverse(),v=v.filter((A,S)=>S%4===0||S===v.length-1);for(let A=0;A<6;A++)v=v.map((S,w)=>!w||w===v.length-1?S:[(v[w-1][0]+2*S[0]+v[w+1][0])/4,(v[w-1][1]+2*S[1]+v[w+1][1])/4]);return v}function Vo(i,t){let e=i.map(n=>({...n}));return i.forEach((n,s)=>{let r=se(e[s]);for(let o of[0,1]){let a=o?e[s].x2:e[s].x1,l=o?e[s].y2:e[s].y1,c=null,h=1e9;e.forEach((u,d)=>{if(d===s)return;let f=se(u),M=r.ux*f.uy-r.uy*f.ux;if(Math.abs(M)<.25)return;let _=((u.x1-a)*f.uy-(u.y1-l)*f.ux)/M,m=a+r.ux*_,p=l+r.uy*_,b=(m-u.x1)*f.ux+(p-u.y1)*f.uy,x=t+u.t/2+n.t/2;b<-x||b>f.L+x||Math.abs(_)>x||Math.abs(_)<h&&(h=Math.abs(_),c=[m,p])}),c&&(o?(n.x2=c[0],n.y2=c[1]):(n.x1=c[0],n.y1=c[1]))}}),i.filter(n=>Math.hypot(n.x2-n.x1,n.y2-n.y1)>.08)}function Go(i){if(!i.walls.length)return i;let t=1e9,e=1e9;for(let n of i.walls)t=Math.min(t,n.x1,n.x2),e=Math.min(e,n.y1,n.y2);for(let n of i.walls)n.x1-=t,n.x2-=t,n.y1-=e,n.y2-=e;for(let n of[...i.labels,...i.boxes||[],...i.items||[]])n.x-=t,n.y-=e;return i.off=[t,e],i}function Wo(i){let t=i.split(/\r\n|\r|\n/),e=[];for(let S=0;S+1<t.length;S+=2)e.push([parseInt(t[S],10),t[S+1].trim()]);if(!e.some(S=>S[0]===0&&S[1]==="SECTION"))throw new Error("not-dxf");let n=0,s=0,r={},o=[];for(let S=0;S<e.length;S++)if(e[S][0]===9&&e[S][1]==="$INSUNITS"){n=+e[S+1][1];break}let a=(S,w)=>{let T=null;for(;s<e.length;){if(e[s][0]!==0){s++;continue}let g=e[s][1];if(w.includes(g))return;s++;let y=[];for(;s<e.length&&e[s][0]!==0;)y.push(e[s++]);let E=(P,L=0)=>{let F=y.find(O=>O[0]===P);return F?parseFloat(F[1]):L},R=P=>(y.find(L=>L[0]===P)||[0,""])[1],U={type:g,layer:R(8)||"0"};if(g==="LINE")S.push({...U,pts:[[E(10),E(20)],[E(11),E(21)]]});else if(g==="LWPOLYLINE"){let P=[];for(let[L,F]of y)L===10?P.push([+F,0]):L===20&&P.length&&(P[P.length-1][1]=+F);S.push({...U,pts:P,closed:E(70)&1})}else g==="POLYLINE"?(T={...U,type:"LWPOLYLINE",pts:[],closed:E(70)&1},S.push(T)):g==="VERTEX"&&T?T.pts.push([E(10),E(20)]):g==="SEQEND"?T=null:g==="ARC"?S.push({...U,c:[E(10),E(20)],r:E(40),a0:E(50),a1:E(51)}):g==="INSERT"?S.push({...U,name:R(2),p:[E(10),E(20)],sx:E(41,1),sy:E(42,1),rot:E(50)*Math.PI/180}):(g==="TEXT"||g==="MTEXT")&&S.push({...U,type:"TEXT",p:g==="TEXT"&&y.some(P=>P[0]===11)&&E(72)?[E(11),E(21)]:[E(10),E(20)],text:y.filter(P=>P[0]===3||P[0]===1).map(P=>P[1]).join("")})}};for(;s<e.length;)if(e[s][0]===2&&e[s][1]==="BLOCKS")for(s++;s<e.length&&!(e[s][0]===0&&e[s][1]==="ENDSEC");)if(e[s][0]===0&&e[s][1]==="BLOCK"){s++;let S="",w=[0,0];for(;e[s]&&e[s][0]!==0;)e[s][0]===2&&(S=e[s][1]),e[s][0]===10&&(w[0]=+e[s][1]),e[s][0]===20&&(w[1]=+e[s][1]),s++;let T=[];a(T,["ENDBLK","ENDSEC"]),r[S]={b:w,a:T}}else s++;else e[s][0]===2&&e[s][1]==="ENTITIES"&&e[s-1][1]==="SECTION"?(s++,a(o,["ENDSEC"])):s++;let l={segs:[],arcs:[],texts:[],ins:[]},c=S=>S.replace(/\\U\+([0-9a-f]{4})/gi,(w,T)=>String.fromCharCode(parseInt(T,16))).replace(/\\P/g," ").replace(/\\[A-Za-z][^;\\]*;/g,"").replace(/[{}]/g,"").replace(/%%./g,"").trim(),h=(S,w,T,g,y)=>{for(let E of S){let R=E.layer==="0"&&T?T:E.layer;if(E.pts){let U=E.pts.map(w);for(let P=1;P<U.length;P++)l.segs.push({a:U[P-1],b:U[P],layer:R,blk:g});E.closed&&U.length>2&&l.segs.push({a:U[U.length-1],b:U[0],layer:R,blk:g})}else if(E.type==="ARC"){let U=w(E.c),P=w([E.c[0]+E.r,E.c[1]]),L=E.a1-E.a0;L<0&&(L+=360);let F=O=>w([E.c[0]+E.r*Math.cos(O*Math.PI/180),E.c[1]+E.r*Math.sin(O*Math.PI/180)]);l.arcs.push({c:U,r:Math.hypot(P[0]-U[0],P[1]-U[1]),sw:L,p0:F(E.a0),p1:F(E.a0+L),layer:R,blk:g})}else if(E.type==="TEXT")l.texts.push({p:w(E.p),text:c(E.text),layer:R});else if(E.type==="INSERT"&&r[E.name]&&y<6){let U=r[E.name],P=Math.cos(E.rot),L=Math.sin(E.rot),F=O=>{let H=(O[0]-U.b[0])*E.sx,V=(O[1]-U.b[1])*E.sy;return w([E.p[0]+H*P-V*L,E.p[1]+H*L+V*P])};l.ins.push({p:w(E.p),name:E.name,layer:R}),h(U.a,F,R,g||E.name,y+1)}}};if(h(o,S=>S,"","",0),!l.segs.length)throw new Error("empty-dxf");let u={1:.0254,2:.3048,4:.001,5:.01,6:1,14:.1}[n],d=1e18,f=-1e18;for(let S of l.segs)for(let w of[S.a,S.b])d=Math.min(d,w[0]),f=Math.max(f,w[0]);let M=f-d,_=M>3e3?.001:M>200?.01:1,m=!1;(!u||M*u<1.5||M*u>400)&&(u=_,m=!0);let p=S=>[S[0]*u,-S[1]*u];for(let S of l.segs)S.a=p(S.a),S.b=p(S.b);for(let S of l.arcs)S.c=p(S.c),S.p0=p(S.p0),S.p1=p(S.p1),S.r*=u;for(let S of l.texts)S.p=p(S.p);for(let S of l.ins)S.p=p(S.p);let b={};for(let S of l.segs)b[S.layer]=(b[S.layer]||0)+1;let x=S=>/wall|קיר|muro|mur\b|wand|kir/i.test(S)&&!/hatch|patt|text|dim/i.test(S),v=Object.keys(b).sort((S,w)=>b[w]-b[S]),A=v.filter(x);return{...l,unit:u,guessed:m,layers:v.map(S=>({name:S,n:b[S],on:A.length?x(S):!/dim|text|furn|hatch|ריהוט|מידות|טקסט|defpoints|door|win|דלת|חלון/i.test(S)})),found:A.length>0}}function Xo(i,t,e){let n=new Set(t),s=[];for(let _ of i.segs)if(n.has(_.layer)){let m=_.b[0]-_.a[0],p=_.b[1]-_.a[1];if(Math.hypot(m,p)<.04)continue;let x=Math.atan2(p,m);x<-1e-4&&(x+=Math.PI),x>=Math.PI-1e-4&&(x-=Math.PI),x=Math.abs(x)<1e-4?0:x;let v=Math.cos(x),A=Math.sin(x),S=_.a[0]*v+_.a[1]*A,w=_.b[0]*v+_.b[1]*A;s.push({a:x,ux:v,uy:A,off:-_.a[0]*A+_.a[1]*v,s0:Math.min(S,w),s1:Math.max(S,w)})}let r=[];for(let _ of s){let m=r.find(x=>Math.abs(x.a-_.a)<.006||Math.abs(Math.abs(x.a-_.a)-Math.PI)<.006);m||r.push(m={a:_.a,ux:_.ux,uy:_.uy,s:[]});let p=(_.s0+_.s1)/2,b=m.ux*_.ux+m.uy*_.uy<0?-1:1;m.s.push({off:_.off*b,s0:b>0?_.s0:-_.s1,s1:b>0?_.s1:-_.s0})}let o=(_,m,p)=>{_.sort((x,v)=>x.off-v.off||x.s0-v.s0);let b=[];for(let x of _){let v=b.find(A=>Math.abs(A.off-x.off)<m);v||b.push(v={off:x.off,r:[]}),v.r.push([x.s0,x.s1])}for(let x of b){x.r.sort((A,S)=>A[0]-S[0]);let v=[];for(let A of x.r){let S=v[v.length-1];S&&A[0]<=S[1]+p?S[1]=Math.max(S[1],A[1]):v.push([...A])}x.r=v}return b},a=[];for(let _ of r){let m=o(_.s,.004,.004),p=[];for(let b=0;b<m.length;b++){let x=m[b].r.map(v=>[...v]);for(let v=b+1;v<m.length&&m[v].off-m[b].off<=.46;v++){let A=m[v].off-m[b].off,S=[];for(let w of x){let T=[w];for(let g of m[v].r){let y=[];for(let E of T){let R=Math.max(E[0],g[0]),U=Math.min(E[1],g[1]);U-R>.03?(A>=.055&&U-R>.05&&p.push({off:(m[b].off+m[v].off)/2,t:A,s0:R,s1:U}),R-E[0]>.02&&y.push([E[0],R]),E[1]-U>.02&&y.push([U,E[1]])):y.push(E)}T=y}S.push(...T)}if(x=S,!x.length)break}}_.pieces=p.filter(b=>b.s1-b.s0>b.t*.55||b.s1-b.s0>.3)}let l=!1;if(!r.some(_=>_.pieces.length)){l=!0;for(let _ of r)_.pieces=o(_.s,.02,.01).flatMap(m=>m.r.map(p=>({off:m.off,t:.15,s0:p[0],s1:p[1]}))).filter(m=>m.s1-m.s0>.3)}let c=[],h=_=>/door|דלת/i.test(_||""),u=_=>/win|glaz|חלון|glass|זכוכית/i.test(_||"");for(let _ of r){let m=_.pieces.sort((v,A)=>v.off-A.off||v.s0-A.s0),p=new Set,b=(v,A)=>[v*_.ux-A*_.uy,v*_.uy+A*_.ux],x=v=>[v[0]*_.ux+v[1]*_.uy,-v[0]*_.uy+v[1]*_.ux];for(let v of m){if(p.has(v))continue;p.add(v);let A=[v],S={...v},w=[],T=m.filter(R=>!p.has(R)&&Math.abs(R.off-v.off)<.035&&Math.abs(R.t-v.t)<.035).sort((R,U)=>R.s0-U.s0);for(let R of T){let U=R.s0-S.s1;if(R.s1<=S.s1+.01){p.add(R);continue}if(U<=.02){S.s1=R.s1,p.add(R);continue}if(U>6.5)break;let P=S.s1,L=R.s0,F=(X,tt)=>{let[et,ot]=x(X);return et>P-tt&&et<L+tt&&Math.abs(ot-v.off)<v.t/2+tt},O=i.arcs.find(X=>X.r>.45&&X.r<1.6&&X.sw>40&&X.sw<125&&F(X.c,.15)&&(F(X.p0,.15)||F(X.p1,.15))),H=i.ins.some(X=>h(X.name+X.layer)&&F(X.p,.1)),V=i.segs.filter(X=>F([(X.a[0]+X.b[0])/2,(X.a[1]+X.b[1])/2],0)&&Math.abs(x(X.a)[1]-x(X.b)[1])<.02&&Math.abs(x(X.a)[0]-x(X.b)[0])>U*.4),N=V.some(X=>u(X.layer+X.blk))||i.ins.some(X=>u(X.name+X.layer)&&F(X.p,.1))||V.length>=1&&!O&&!H,B=O||H&&U<1.5?"door":N?"window":null,Z=r.some(X=>X!==_&&X.pieces.some(tt=>{let et=b((P+L)/2,v.off),ot=-et[0]*X.uy+et[1]*X.ux,ut=et[0]*X.ux+et[1]*X.uy;return Math.abs(ot-tt.off)<tt.t/2+.02&&ut>tt.s0-.3&&ut<tt.s1+.3&&Math.abs(tt.t-U)<.08}));if(!B&&U<=.5&&(Z||U<.3)){S.s1=R.s1,p.add(R);continue}if(!B&&U>.55&&U<=1.3&&(B="open"),!B)break;let k=Ls(B==="window"&&U>2.3?"slide":B),J=!1,Y=!1;if(O){let X=x(O.c)[0],tt=x(Math.abs(x(O.p0)[1]-v.off)>Math.abs(x(O.p1)[1]-v.off)?O.p0:O.p1);J=X>(P+L)/2,Y=tt[1]>v.off}w.push({s:(P+L)/2,len:U,type:B==="window"&&U>2.3?"slide":B,sill:k.sill,head:k.head,flip:J,side:Y}),S.s1=R.s1,p.add(R)}if(S.s1-S.s0<.12)continue;let g=b(S.s0,v.off),y=b(S.s1,v.off),E=Oe();a.push({id:E,x1:g[0],y1:g[1],x2:y[0],y2:y[1],t:Math.round(v.t*1e3)/1e3,_s:S.s0,_g:_});for(let R of w)c.push({id:Oe(),w:E,s:R.s,len:R.len,type:R.type,sill:R.sill,head:R.head,flip:R.flip,side:R.side})}}let d=Vo(a,.12);for(let _ of c){let m=d.find(p=>p.id===_.w);m&&(_.p=_.s-(m.x1*m._g.ux+m.y1*m._g.uy))}let f=i.texts.filter(_=>_.text.length>1&&_.text.length<30&&!/^[\d.,\s+±x×*m'"%-]+$/.test(_.text)&&Ho(_.text)!=="other").map(_=>({x:_.p[0],y:_.p[1],name:_.text}));d.forEach(_=>{delete _._s,delete _._g});let M=Go(fn({name:e,walls:d,ops:c,labels:f}));return M.single=l,M}function yh(i,t){for(let e of i){let n=Math.abs(e.y2-e.y1)<Math.abs(e.x2-e.x1)*.06,s=Math.abs(e.x2-e.x1)<Math.abs(e.y2-e.y1)*.06;if(!n&&!s)continue;let r=n?(e.y1+e.y2)/2:(e.x1+e.x2)/2,o=Math.round(n?Math.min(e.x1,e.x2):Math.min(e.y1,e.y2)),a=Math.round(n?Math.max(e.x1,e.x2):Math.max(e.y1,e.y2)),l=Math.round(Math.max(12,e.t*1.6)),c=Math.round(r),h=new Float32Array(2*l+1);for(let m=-l;m<=l;m++){let p=0,b=0;for(let x=o+3;x<a-3;x+=2){let v=n?x:c+m,A=n?c+m:x;v<0||A<0||v>=t.w||A>=t.h||(p+=t.d[A*t.w+v],b++)}h[m+l]=b?p/b/255:0}let u=m=>h[Ht(m+l,0,2*l)],d=-1,f=0,M=e.t;for(let m=-l+2;m<l-2;m++)for(let p=m+2;p<l-1&&p-m<e.t*2.2+4;p++){let b=p-m+1,x=(m+p)/2,v=u(m)+u(p)-u(m-2)-u(p+2)-Math.abs(x)*.012-Math.abs(b-e.t)*.015;v>d&&(d=v,f=x,M=b)}let _=d>.25?c+f+.5:r;d>.25&&(e.t=M),n?e.y1=e.y2=_:e.x1=e.x2=_}return i}function qo(i,t,e){let n=(Array.isArray(i.walls)?i.walls:[]).map(f=>({id:Oe(),x1:+f.x1,y1:+f.y1,x2:+f.x2,y2:+f.y2,t:Ht(+f.t||8,2,80)})).filter(f=>[f.x1,f.y1,f.x2,f.y2].every(Number.isFinite)&&Math.hypot(f.x2-f.x1,f.y2-f.y1)>6);if(n.length<3)throw new Error("no-walls");t&&yh(n,t);let s=n.map(f=>f.t).sort((f,M)=>f-M)[n.length>>1];n=Vo(n,s*1.2);let r=(i.dimensions||[]).map(f=>({px:Math.hypot(f.x2-f.x1,f.y2-f.y1),m:+f.meters})).filter(f=>f.px>20&&f.m>.3&&f.m<100),o=r.map(f=>f.m/f.px).sort((f,M)=>f-M),a=(i.openings||[]).filter(f=>f.type==="door").map(f=>Math.hypot(f.x2-f.x1,f.y2-f.y1)).filter(f=>f>4).sort((f,M)=>f-M),l,c;o.length?(l=o[o.length>>1],c="dims"):a.length?(l=.85/a[a.length>>1],c="door"):(l=.2/s,c="wall");let h=o.filter(f=>Math.abs(f/l-1)<.04).length;for(let f of n)for(let M of["x1","y1","x2","y2","t"])f[M]*=l;n.forEach(f=>f.t=Ht(Math.round(f.t*100)/100,.07,.6));let u=[];for(let f of i.openings||[]){let M=(f.x1+f.x2)/2*l,_=(f.y1+f.y2)/2*l,m=null,p=1e9;for(let w of n){let T=Rn(M,_,w);T.d<p&&(p=T.d,m={w,s:T.s})}if(!m||!(p<.5))continue;let b=["door","window","slide","open"].includes(f.type)?f.type:"door",x=Ls(b),v=se(m.w),A=!1,S=!1;f.hinge&&(A=(f.hinge[0]*l-m.w.x1)*v.ux+(f.hinge[1]*l-m.w.y1)*v.uy>m.s),f.swing&&(S=(f.swing[0]*l-m.w.x1)*v.nx+(f.swing[1]*l-m.w.y1)*v.ny>0),u.push({id:Oe(),w:m.w.id,p:m.s,len:Ht(Math.hypot(f.x2-f.x1,f.y2-f.y1)*l,.4,8),type:b,sill:x.sill,head:x.head,flip:A,side:S})}let d=Go(fn({name:e,walls:n,ops:u,labels:(i.rooms||[]).map(f=>({x:f.x*l,y:f.y*l,name:f.name}))}));return d.scale={sc:l,from:c,good:h,n:o.length},d}var vt="b",te="r",xe="c",vh=(i,t,e,n="metal",s=.035)=>[[-1,-1],[1,-1],[-1,1],[1,1]].map(([r,o])=>[vt,r*(i/2-.05),0,o*(t/2-.05),s,e,s,n]),Ds=(i,t,e)=>[[te,i,.42,t,.46,.07,.46,"fabric2"],[te,i,.5,t-e*.21,.44,.36,.06,"fabric2"],...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([s,r])=>[vt,i+s*.19,0,t+r*.19,.025,.42,.025,"metal"])],Mh=()=>{let i=[[xe,0,0,0,.34,.36,.34,"stone"]];for(let t=0;t<26;t++){let e=t*2.4,n=.08+.2*(t*37%26/26);i.push(["l",Math.cos(e)*n*.45,.34,Math.sin(e)*n*.45,.11,.55+.5*(t*17%26/26),e,"leaf"])}return i},Yt={cabinet:(i=1.8,t=.4,e=2.6)=>{let n=Math.max(1,Math.round(i/.6)),s=.02,r=[[vt,0,0,0,i,.06,t-.03,"metal"],[vt,0,.06,0,i,.74,t-.02,"graphite"],[vt,0,e-s,0,i,s,t,"veneer"],[vt,0,.8,0,i,.025,t,"stone"],[vt,0,.825,-t/2+.008,i,e-.845,.016,"graphite"]];for(let o=0;o<=n;o++)r.push([vt,-i/2+s/2+(i-s)*o/n,.06,0,s,e-.06,t,"veneer"]);for(let o=0;o<n;o++){let a=-i/2+(o+.5)*i/n,l=i/n-.026;r.push([vt,a,.075,t/2-.012,l,.71,.02,"veneer"]);for(let c of[1.27,1.72,2.16])c<e-.2&&r.push([vt,a,c,.005,l,.02,t-.04,"graphite"]);r.push([xe,a-l*.22,.825,0,.11,.24,.11,"white"],[vt,a+l*.16,1.29,0,.14,.22,Math.min(.18,t*.6),o%2?"accent":"white"],[xe,a,1.74,0,.16,.12,.16,"stone"],[vt,a-l*.15,2.18,0,.2,.16,Math.min(.16,t*.6),"fabric"])}return{w:i,d:t,tall:!0,p:r}},stool:(i=.46)=>({w:.4,d:.4,p:[[xe,0,i-.06,0,.36,.06,.36,"fabric2"],...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([t,e])=>[vt,t*.11,0,e*.11,.02,i-.06,.02,"metal"]),[te,0,i+.1,-.17,.34,.22,.035,"fabric2"]]}),seat:()=>({w:.46,d:.5,p:Ds(0,0,1)}),table:(i=1.8,t=.8,e=.75)=>({w:i,d:t,p:[[te,0,e-.035,0,i,.035,t,"stone"],[vt,-i*.34,0,0,.06,e-.035,t*.62,"metal"],[vt,i*.34,0,0,.06,e-.035,t*.62,"metal"]]}),square:(i=.66,t=.4)=>({w:i,d:i,p:[[te,0,t-.05,0,i,.05,i,"stone"],[vt,0,0,0,i*.6,t-.05,i*.6,"veneer"]]}),round:(i=.3,t=.42)=>({w:2*i,d:2*i,p:[[xe,0,t-.03,0,2*i,.03,2*i,"stone"],[xe,0,0,0,i*.45,t-.03,i*.45,"metal"],[xe,0,0,0,i*1.1,.015,i*1.1,"metal"]]}),basin:()=>({w:.5,d:.32,p:[[vt,0,.45,0,.5,.38,.32,"veneer"],[te,0,.83,0,.5,.12,.32,"ceramic"],[vt,0,.95,-.11,.025,.13,.025,"handle"],[vt,0,1.06,-.05,.022,.02,.13,"handle"],[vt,0,1.25,-.225,.5,.8,.02,"mirror"]]}),sofa:(i=2.4)=>({w:i,d:.98,clear:.5,tall:!1,p:[[te,0,.06,0,i,.3,.96,"fabric"],[te,0,.3,-.38,i,.5,.22,"fabric"],[te,-i/2+.1,.3,.04,.2,.32,.88,"fabric"],[te,i/2-.1,.3,.04,.2,.32,.88,"fabric"],...[-1,1].flatMap(t=>[[te,t*(i-.4)/4,.35,.08,(i-.42)/2,.16,.74,"fabric"],[te,t*(i-.4)/4,.48,-.2,(i-.5)/2,.4,.17,"fabric"]]),[te,-i/2+.42,.5,-.06,.42,.38,.13,"accent"],[te,i/2-.45,.5,-.05,.4,.36,.13,"fabric2"]]}),coffee:()=>({w:1.15,d:.65,p:[[te,0,.33,0,1.15,.045,.65,"stone"],[vt,-.36,0,0,.05,.33,.46,"metal"],[vt,.36,0,0,.05,.33,.46,"metal"],[vt,.2,.375,.06,.3,.03,.22,"accent"],[xe,-.26,.375,-.05,.13,.2,.13,"white"]]}),tv:()=>({w:2,d:.42,clear:.5,p:[[vt,0,.18,0,2,.34,.42,"wood"],[vt,0,.14,-.02,1.9,.04,.34,"metal"],[vt,0,.72,-.17,1.45,.83,.035,"screen"]]}),rug:(i=2.8,t=2)=>({w:i,d:t,flat:!0,p:[[vt,0,0,0,i,.012,t,"rug"]]}),plant:()=>({w:.5,d:.5,p:Mh()}),floorlamp:()=>({w:.4,d:.4,p:[[xe,0,0,0,.3,.02,.3,"metal"],[vt,0,0,0,.022,1.5,.022,"metal"],[xe,0,1.42,0,.36,.26,.36,"shade"]]}),dining:(i=6)=>{let t=i>4?1.9:1.3,e=[[te,0,.72,0,t,.035,.92,"wood"],[vt,-t*.34,0,0,.06,.72,.6,"metal"],[vt,t*.34,0,0,.06,.72,.6,"metal"],[xe,0,.755,0,.24,.09,.24,"stone"]],n=i/2;for(let s=0;s<n;s++){let r=(s-(n-1)/2)*(t/n);e.push(...Ds(r,.62,-1),...Ds(r,-.62,1))}return{w:t+.1,d:1.75,p:e,pend:!0}},bed:(i=1.6,t=!0)=>{let e=[[te,0,.1,.04,i+.06,.22,2.02,"fabric2"],[te,0,.3,.05,i,.24,1.98,"white"],[te,0,.4,.4,i+.1,.17,1.3,"linen"],[te,0,.1,-1,i+.12,1,.1,"fabric"]],n=i>1.2?2:1;for(let s=0;s<n;s++){let r=n>1?(s-.5)*i*.5:0;e.push([te,r,.53,-.68,.64,.15,.42,"white"]),i>1.2&&e.push([te,r,.56,-.42,.46,.32,.14,"accent"])}if(t)for(let s of[-1,1])e.push([vt,s*(i/2+.32),.12,-.8,.44,.36,.4,"wood"],[xe,s*(i/2+.32),.48,-.82,.1,.22,.1,"metal"],[xe,s*(i/2+.32),.68,-.82,.24,.19,.24,"shade"]);return{w:t?i+1.1:i+.12,d:2.12,clear:.3,p:e}},wardrobe:(i=1.8)=>{let t=Math.round(i/.5),e=[[vt,0,0,0,i,2.35,.6,"cab"]];for(let n=0;n<t;n++)e.push([vt,(n-(t-1)/2)*i/t,.06,.306,i/t-.008,2.26,.02,"cab"],[vt,(n-(t-1)/2)*i/t+(n%2?-1:1)*(i/t/2-.04),.95,.325,.012,.35,.02,"handle"]);return{w:i,d:.64,clear:.6,tall:!0,p:e}},kitchen:(i=3.6,t=!0)=>{let e=[],s=i-.72,r=Math.max(2,Math.round(s/.6)),o=-i/2+.72;e.push([vt,-i/2+.72/2,.02,0,.72-.01,2.3,.64,"cab"],[vt,-i/2+.72-.06,.9,.335,.014,.5,.025,"handle"],[vt,-i/2+.72/2,.82,.322,.72-.02,.006,.004,"metal"],[vt,o+s/2,.1,-.01,s,.77,.58,"cab"],[vt,o+s/2,0,-.05,s,.1,.5,"metal"],[vt,o+s/2,.87,0,s,.04,.64,"stone"],[vt,o+s/2,.91,-.31,s,t?.54:.12,.02,"stone"]);for(let a=0;a<r;a++){let l=o+(a+.5)*s/r;e.push([vt,l,.12,.285,s/r-.008,.735,.02,"cab"],[vt,l,.8,.3,s/r*.5,.014,.02,"handle"]),t&&e.push([vt,l,1.47,-.13,s/r-.008,.8,.36,"cab2"])}return e.push([vt,o+s*.72,.912,0,.58,.008,.5,"screen"],[vt,o+s*.28,.905,.02,.5,.008,.38,"metal"],[xe,o+s*.28,.91,-.22,.03,.28,.03,"handle"],[vt,o+s*.28,1.18,-.13,.022,.022,.2,"handle"]),{w:i,d:.66,clear:.85,tall:t,noWin:t,p:e}},island:()=>({w:1.8,d:1.35,pend:!0,p:[[vt,0,.08,-.2,1.7,.79,.8,"cab"],[vt,0,0,-.2,1.6,.08,.7,"metal"],[vt,0,.87,-.08,1.8,.045,1.1,"stone"],...[-.5,.5].flatMap(i=>[[xe,i,.64,.5,.36,.06,.36,"fabric2"],[xe,i,.02,.5,.04,.62,.04,"metal"],[xe,i,0,.5,.34,.02,.34,"metal"]])]}),vanity:()=>({w:.95,d:.5,clear:.5,noWin:!0,p:[[vt,0,.38,0,.95,.44,.48,"wood"],[vt,0,.82,0,.97,.03,.5,"stone"],[te,0,.85,.02,.48,.13,.36,"ceramic"],[xe,0,.85,-.2,.03,.27,.03,"handle"],[vt,0,1.1,-.13,.022,.02,.16,"handle"],[vt,0,1.12,-.235,.86,.92,.02,"mirror"]]}),toilet:()=>({w:.5,d:.68,clear:.4,p:[[te,0,.1,.08,.37,.3,.52,"ceramic"],[te,0,.4,.08,.38,.04,.5,"ceramic"],[te,0,.1,-.26,.4,.9,.14,"ceramic"],[vt,0,.86,-.185,.2,.1,.012,"handle"]]}),shower:()=>({w:1.2,d:.9,noWin:!0,p:[[vt,0,0,0,1.2,.025,.9,"stone"],[vt,0,.03,.44,1.2,1.98,.012,"glass"],[vt,0,2,.44,1.2,.025,.025,"handle"],[xe,-.35,2.1,-.1,.26,.015,.26,"handle"],[vt,-.35,2.115,-.28,.02,.02,.36,"handle"],[vt,-.35,1,-.43,.03,1.13,.03,"handle"]]}),desk:()=>({w:1.4,d:1.2,p:[[te,0,.72,-.25,1.4,.03,.68,"wood"],...vh(1.4,.68,.72).map(i=>[i[0],i[1],i[2],i[3]-.25,...i.slice(4)]),[vt,0,.86,-.4,.62,.36,.02,"screen"],[vt,0,.75,-.42,.04,.14,.04,"metal"],...Ds(0,.36,-1)]}),shelf:()=>({w:1,d:.32,clear:.4,tall:!0,noWin:!0,p:[[vt,-.49,0,0,.025,2,.3,"wood"],[vt,.49,0,0,.025,2,.3,"wood"],...[0,.4,.8,1.2,1.6,1.98].map(i=>[vt,0,i,0,.96,.025,.3,"wood"]),...[.425,.825,1.225].flatMap((i,t)=>[0,1,2,3,4,5].map(e=>[vt,-.4+e*.055+t*.2,i,0,.04,.22+.05*((e*7+t)%4)/3,.2,["accent","white","fabric","stone"][(e+t)%4]]))]})};function Us(i){let t=[];for(let e of i.items){let n=e.k==="raw"?{w:0,d:0,p:e.p,flat:e.flat}:typeof Yt[e.k]=="function"&&Object.hasOwn(Yt,e.k)?Yt[e.k](...e.a):null;if(!n)continue;let s=e.r*Math.PI/180;t.push({x:e.x,z:e.y,ux:e.k==="raw"?1:Math.sin(s),uz:e.k==="raw"?0:-Math.cos(s),P:n,room:-1})}return{items:t}}function Yo(i,t){let{c:e,N:n,zone:s}=t,r=Uint8Array.from(t.solid),o=[],a=(x,v,A,S,w,T,g)=>{let y=Math.max(2,Math.ceil(w/e)+1),E=Math.max(2,Math.ceil(T/e)+1);for(let R=0;R<E;R++)for(let U=0;U<y;U++){let P=-w/2+w*U/(y-1),L=-T/2+T*R/(E-1),F=t.at(x+A*P-S*L,v+S*P+A*L);if(g(F)===!1)return!1}return!0},l=[],c=new Uint8Array(n);for(let x of i.walls){let v=se(x);for(let A of tn(i,x)){let S=(A.a+A.b)/2,w=x.x1+v.ux*S,T=x.y1+v.uy*S,g=A.b-A.a;if(A.lo<.3){let y=A.o.type==="door"?.95:.8;a(w,T,v.ux,v.uy,g+.1,x.t+2*y,E=>{E>=0&&(r[E]=Math.max(r[E],2))})}else a(w,T,v.ux,v.uy,g,x.t+.7,y=>{y>=0&&(c[y]=1)})}}let h=(x,v,A,S,w,T,g)=>a(A,S,w,T,v.w-.02,v.d-.02,y=>!!(y>=0&&x.has(s[y])&&!r[y]&&!(g&&c[y]))),u=(x,v,A,S,w,T)=>{if(o.push({x:v,z:A,ux:S,uz:w,P:x,room:T}),!x.flat)return a(v,A,S,w,x.w,x.d,g=>{g>=0&&!r[g]&&(r[g]=3)}),x.clear&&a(v-w*(x.d+x.clear)/2,A+S*(x.d+x.clear)/2,S,w,x.w,x.clear,g=>{g>=0&&!r[g]&&(r[g]=4)}),o[o.length-1]},d=(x,v,A=()=>0)=>{let S=new Set([x]),w=null,T=-1e9;for(let g of i.walls){let y=se(g);for(let E of[1,-1]){let R=y.nx*E,U=y.ny*E,P=U,L=-R,F=g.t/2+v.d/2+.012,O=[],H=()=>{if(!O.length)return;let V=(O[0]+O[O.length-1])/2,N=O[O.length-1]-O[0],B=[V,O[0],O[O.length-1],...O.filter((Z,k)=>k%5===0)];for(let Z of B){let k=g.x1+y.ux*Z+R*F,J=g.y1+y.uy*Z+U*F,Y=A(k,J,R,U,Z===V,N,Z===O[0]||Z===O[O.length-1]);Y>T&&(T=Y,w={x:k,z:J,ux:P,uz:L,nx:R,nz:U})}O=[]};for(let V=v.w/2;V<=y.L-v.w/2+1e-6;V+=.1){let N=g.x1+y.ux*V+R*F,B=g.y1+y.uy*V+U*F;h(S,v,N,B,P,L,v.noWin)&&(!v.clear||a(N+R*(v.d+v.clear)/2,B+U*(v.d+v.clear)/2,P,L,v.w-.1,v.clear,k=>k>=0&&t.reg[k]>1&&r[k]!==3&&!t.solid[k]))?O.push(V):H()}H()}}return w},f=(x,v,A)=>{for(let S of v){let w=d(x,S,A);if(w)return Object.assign(w,{item:u(S,w.x,w.z,w.ux,w.uz,x),P:S})}return null},M=[];for(let x of i.walls){let v=se(x);for(let A of tn(i,x))A.lo<.3&&A.o.type!=="slide"&&M.push([x.x1+v.ux*A.o.p,x.y1+v.uy*A.o.p])}let _=(x,v)=>Math.min(6,...M.map(A=>Math.hypot(A[0]-x,A[1]-v))),m=(x,v,A=.5)=>{let S=Ki(t,g=>s[g]!==x||r[g]===3||r[g]===1),w=null,T=-1;for(let[g,y]of[[1,0],[0,1]])for(let E=0;E<n;E+=3){if(S[E]<v.d/2+A*.6||S[E]<=T)continue;let[R,U]=t.pos(E);h(new Set([x]),v,R,U,g,y)&&(T=S[E],w={x:R,z:U,ux:g,uz:y})}return w&&u(v,w.x,w.z,w.ux,w.uz,x),w},p=x=>t.zones.some(v=>v.type===x),b=t.zones.map((x,v)=>[x,v]);for(let[x,v]of b){let A=x.c,S=(w,T,g,y,E,R)=>R*.4+(E?.5:0)+_(w,T)*.35;if(x.type==="living"){let w=f(v,[Yt.sofa(2.7),Yt.sofa(2.3),Yt.sofa(1.8)].filter(g=>x.area>16||g.w<2.5),(g,y,E,R,U,P)=>(U?1:0)+_(g,y)*.3+((A[0]-g)*E+(A[1]-y)*R)*.6-Math.abs((A[0]-g)*R-(A[1]-y)*E)*.8);if(w){let g=U=>[w.x+w.nx*U,w.z+w.nz*U],y=g(1.15);x.area>13&&u(Yt.rug(3,2.1),...y,w.ux,w.uz,v);let E=Yt.coffee(),R=g(1.25);(h(new Set([v]),E,...R,w.ux,w.uz)||t.zone[t.at(...R)]===v)&&u(E,...R,w.ux,w.uz,v),f(v,[Yt.tv()],(U,P,L,F)=>(L*w.nx+F*w.nz<-.9?6:L*w.nx+F*w.nz<.5?1:-4)-Math.abs((U-w.x)*w.ux+(P-w.z)*w.uz)*1.5)}!p("dining")&&!p("kitchen")&&x.area>26&&m(v,Yt.dining(6));let T=(g,y,E,R,U,P,L)=>(L?2:0)+_(g,y)*.1;f(v,[Yt.plant()],T),f(v,[Yt.floorlamp()],(g,y,...E)=>T(g,y,...E)-(w?Math.hypot(g-w.x,y-w.z)*.7:0))}else if(x.type==="kitchen"){let w=f(v,[4.8,4.2,3.6,3,2.4,1.9].flatMap(T=>[Yt.kitchen(T,!0)]).concat([3.6,2.4,1.8].map(T=>Yt.kitchen(T,!1))),S);x.area>17?p("dining")||m(v,Yt.dining(6),.8):x.area>12?m(v,Yt.island(),.8):x.area>9&&!p("dining")&&m(v,Yt.dining(4),.4)}else if(x.type==="dining")m(v,Yt.dining(x.area>9?6:4),.3);else if(x.type==="master"||x.type==="bed"){let w=x.type==="master"||x.area>13,T=f(v,w?[Yt.bed(1.8),Yt.bed(1.6),Yt.bed(1.4),Yt.bed(1.4,!1),Yt.bed(.9,!1)]:[Yt.bed(1.2,!1),Yt.bed(.9,!1)],(g,y,E,R,U,P,L)=>_(g,y)*.5+(w?U?1.2:0:L?1:0)+(c[t.at(g-E*.7,y-R*.7)]?-1:0));T&&w&&x.area>12&&u(Yt.rug(2.6,1.7),T.x+T.nx*.55,T.z+T.nz*.55,T.ux,T.uz,v),f(v,[2.4,1.8,1.2,.9].map(g=>Yt.wardrobe(g)),(g,y,E,R,U,P,L)=>(L?1:0)+P*.1),!w&&x.area>7.5&&f(v,[Yt.desk()],(g,y)=>_(g,y)*.3),w&&x.area>14&&f(v,[Yt.plant()],(g,y,E,R,U,P,L)=>L?1:0)}else x.type==="bath"?(x.area>2.6&&f(v,[Yt.shower()],(w,T,g,y,E,R,U)=>(U?2:0)+_(w,T)*.8),f(v,[Yt.toilet()],(w,T,g,y,E,R,U)=>_(w,T)*.4),x.area>1.8&&f(v,[Yt.vanity()],(w,T,g,y,E)=>(E?1:0)-_(w,T)*.2)):x.type==="office"?(f(v,[Yt.desk()],(w,T,g,y,E)=>(E?1:0)+_(w,T)*.3),f(v,[Yt.shelf()],S),x.area>9&&f(v,[Yt.plant()],(w,T,g,y,E,R,U)=>U?1:0)):x.type==="store"?f(v,[Yt.shelf(),Yt.wardrobe(1.2)],S):x.type==="balcony"&&f(v,[Yt.plant()],(w,T,g,y,E,R,U)=>U?1:0)}return{items:o,busy:r}}var Ns=class{constructor(t,e,n){this.cv=t,this.g=t.getContext("2d"),this.tool="sel",this.sel=null,this.v={s:50,x:0,y:0},this.hist=[],this.onchange=e,this.onselect=n,this.under=null,this.showU=!0,this.P=new Map,this.draft=null,t.addEventListener("pointerdown",s=>this.down(s)),t.addEventListener("pointermove",s=>this.move(s));for(let s of["pointerup","pointercancel"])t.addEventListener(s,r=>this.up(r));t.addEventListener("wheel",s=>{s.preventDefault(),this.zoom(Math.exp(-s.deltaY*.0015),s.offsetX,s.offsetY)},{passive:!1})}set(t){this.plan=t,this.sel=null,this.R=null,this.hist=[],this.calc()}snap(){this.hist.push(JSON.stringify(this.plan)),this.hist.length>60&&this.hist.shift()}undo(){let t=this.hist.pop();if(!t)return;let e=JSON.parse(t);for(let n in this.plan)delete this.plan[n];Object.assign(this.plan,e),this.sel=null,this.onselect(null),this.changed()}changed(){this.onchange(),this.draw(),clearTimeout(this.t),this.t=setTimeout(()=>this.calc(),200)}calc(){try{this.R=this.plan.walls.length?Is(this.plan):null}catch{this.R=null}this.draw()}size(t,e){let n=this.d=Math.min(devicePixelRatio||1,2);this.cv.width=t*n,this.cv.height=e*n,this.w=t,this.h=e,this.draw()}fit(){let t=1e9,e=1e9,n=-1e9,s=-1e9;for(let o of this.plan.walls)t=Math.min(t,o.x1,o.x2),n=Math.max(n,o.x1,o.x2),e=Math.min(e,o.y1,o.y2),s=Math.max(s,o.y1,o.y2);if(this.plan.walls.length===0){let o=this.under;o?(t=o.x,e=o.y,n=o.x+o.cv.width*o.s,s=o.y+o.cv.height*o.s):(t=e=0,n=12,s=9)}let r=this.v.s=Math.min((this.w-90)/(n-t+.1),(this.h-90)/(s-e+.1));this.v.x=this.w/2-(t+n)/2*r,this.v.y=this.h/2-(e+s)/2*r,this.draw()}zoom(t,e,n){let s=this.v,r=Ht(s.s*t,4,900);t=r/s.s,s.x=e-(e-s.x)*t,s.y=n-(n-s.y)*t,s.s=r,this.draw()}m(t){return[(t.offsetX-this.v.x)/this.v.s,(t.offsetY-this.v.y)/this.v.s]}hit(t,e){let n=12/this.v.s;for(let o of this.plan.labels)if(Math.abs(o.x-t)<34/this.v.s&&Math.abs(o.y-e)<18/this.v.s)return{k:"label",id:o.id};let s=null,r=1e9;for(let o of this.plan.ops){let a=this.wall(o.w),l=se(a),c=Rn(t,e,a);Math.abs(c.s-o.p)<o.len/2+n*.3&&c.d<a.t/2+n&&c.d<r&&(r=c.d,s={k:"op",id:o.id})}if(s)return s;for(let o of this.plan.walls){let a=Rn(t,e,o).d-o.t/2;a<n&&a<r&&(r=a,s={k:"wall",id:o.id})}return s}wall(t){return this.plan.walls.find(e=>e.id===t)}get(){let t=this.sel;return t?this.plan[{wall:"walls",op:"ops",label:"labels"}[t.k]].find(e=>e.id===t.id):null}snapPt(t,e,n,s){let r=11/this.v.s,o=Math.round(t*20)/20,a=Math.round(e*20)/20,l=r,c=r;n&&(Math.abs(t-n[0])<r*1.4&&(o=n[0]),Math.abs(e-n[1])<r*1.4&&(a=n[1]));for(let h of this.plan.walls)if(!s?.has(h.id))for(let[u,d]of[[h.x1,h.y1],[h.x2,h.y2]])Math.abs(u-t)<l&&(l=Math.abs(u-t),o=u),Math.abs(d-e)<c&&(c=Math.abs(d-e),a=d);if(l===r&&c===r){for(let h of this.plan.walls)if(!s?.has(h.id)){let u=Rn(t,e,h),d=se(h);u.d<r&&(o=h.x1+d.ux*u.s,a=h.y1+d.uy*u.s)}}return[o,a]}ends(t,e){let n=[];for(let s of this.plan.walls)for(let r of[1,2])Math.hypot(s["x"+r]-t,s["y"+r]-e)<.03&&n.push([s,r]);return n}down(t){if(this.cv.setPointerCapture(t.pointerId),this.P.set(t.pointerId,[t.offsetX,t.offsetY]),this.P.size===2){this.drag=null,this.draft=null,this.pinch=this.pd();return}let[e,n]=this.m(t),s=this.tool;if(this.start=[t.offsetX,t.offsetY],s==="wall"){let l=this.snapPt(e,n);this.draft=[...l,...l];return}if(s==="label"){this.snap();let l={id:Oe(),x:e,y:n,name:"\u05D7\u05D3\u05E8"};this.plan.labels.push(l),this.pick({k:"label",id:l.id}),this.changed();return}if(s!=="sel"){let l=null,c=30/this.v.s;for(let h of this.plan.walls){let u=Rn(e,n,h);u.d<c&&(c=u.d,l=[h,u])}if(l){this.snap();let h=Ls(s),u=l[1].L,d=Math.min(h.len,u*.9),f={id:Oe(),w:l[0].id,p:Ht(l[1].s,d/2,u-d/2),len:d,type:s,sill:h.sill,head:h.head,flip:!1,side:!1};this.plan.ops.push(f),this.pick({k:"op",id:f.id}),this.changed()}return}let r=this.get();if(this.sel?.k==="wall"&&r){for(let l of[1,2])if(Math.hypot(r["x"+l]-e,r["y"+l]-n)<15/this.v.s){this.drag={k:"end",L:this.ends(r["x"+l],r["y"+l]),o:l===1?[r.x2,r.y2]:[r.x1,r.y1]};return}}let o=this.hit(e,n);if(this.pick(o),!o){this.drag={k:"pan",x:t.offsetX,y:t.offsetY};return}let a=this.get();this.drag=o.k==="wall"?{k:"wall",o:a,A:this.ends(a.x1,a.y1),B:this.ends(a.x2,a.y2),i:se(a),b:[a.x1,a.y1,a.x2,a.y2],s:[e,n]}:{k:o.k,o:a,dx:a.x-e,dy:a.y-n}}pd(){let[t,e]=[...this.P.values()];return[Math.hypot(t[0]-e[0],t[1]-e[1]),(t[0]+e[0])/2,(t[1]+e[1])/2]}move(t){if(!this.P.has(t.pointerId))return;if(this.P.set(t.pointerId,[t.offsetX,t.offsetY]),this.P.size===2){let r=this.pd(),o=this.pinch;this.v.x+=r[1]-o[1],this.v.y+=r[2]-o[2],this.zoom(r[0]/o[0],r[1],r[2]),this.pinch=r;return}let[e,n]=this.m(t);if(this.draft){let r=this.snapPt(e,n,this.draft);return this.draft[2]=r[0],this.draft[3]=r[1],this.draw()}let s=this.drag;if(s){if(s.k==="pan")return this.v.x+=t.offsetX-s.x,this.v.y+=t.offsetY-s.y,s.x=t.offsetX,s.y=t.offsetY,this.draw();if(!s.on){if(Math.hypot(t.offsetX-this.start[0],t.offsetY-this.start[1])<5)return;s.on=!0,this.snap()}if(s.k==="end"){let r=this.snapPt(e,n,s.o,new Set(s.L.map(o=>o[0].id)));for(let[o,a]of s.L)o["x"+a]=r[0],o["y"+a]=r[1]}else if(s.k==="wall"){let r=Math.round(((e-s.s[0])*s.i.nx+(n-s.s[1])*s.i.ny)*20)/20;for(let[o,a]of s.A)o["x"+a]=s.b[0]+s.i.nx*r,o["y"+a]=s.b[1]+s.i.ny*r;for(let[o,a]of s.B)o["x"+a]=s.b[2]+s.i.nx*r,o["y"+a]=s.b[3]+s.i.ny*r}else if(s.k==="op"){let r=Rn(e,n,this.wall(s.o.w));s.o.p=Ht(Math.round(r.s*20)/20,s.o.len/2,Math.max(s.o.len/2,r.L-s.o.len/2))}else s.o.x=e+s.dx,s.o.y=n+s.dy;this.onselect(this.sel,!0),this.changed()}}up(t){if(this.P.delete(t.pointerId),this.draft){let[e,n,s,r]=this.draft;if(this.draft=null,Math.hypot(s-e,r-n)>.15){this.snap();let o=this.plan.walls.map(l=>l.t).sort((l,c)=>l-c),a={id:Oe(),x1:e,y1:n,x2:s,y2:r,t:o[o.length>>1]||.2};this.plan.walls.push(a),this.pick({k:"wall",id:a.id}),this.changed()}else this.draw()}this.drag=null}pick(t){this.sel=t,this.onselect(t),this.draw()}del(){let t=this.sel;if(!t)return;this.snap();let e={wall:"walls",op:"ops",label:"labels"}[t.k];this.plan[e]=this.plan[e].filter(n=>n.id!==t.id),t.k==="wall"&&(this.plan.ops=this.plan.ops.filter(n=>n.w!==t.id)),this.pick(null),this.changed()}length(t,e){let n=se(t),s=this.ends(t.x2,t.y2);this.snap();for(let[r,o]of s)r["x"+o]=t.x1+n.ux*e,r["y"+o]=t.y1+n.uy*e;this.changed()}scale(t){this.snap();let e=this.plan;for(let s of e.walls)for(let r of["x1","y1","x2","y2"])s[r]*=t;for(let s of e.ops)s.p*=t,s.len*=t;for(let s of[...e.labels,...e.boxes||[],...e.items||[]])s.x*=t,s.y*=t;for(let s of e.boxes||[])s.w*=t,s.d*=t;let n=this.under;n&&(n.s*=t,n.x*=t,n.y*=t),this.hist=[],this.fit(),this.changed()}draw(){if(!this.plan||!this.w)return;let t=this.g,{s:e,x:n,y:s}=this.v,r=getComputedStyle(this.cv),o=getComputedStyle(document.body).color,a=matchMedia("(prefers-color-scheme:dark)").matches&&document.documentElement.dataset.theme!=="light"||document.documentElement.dataset.theme==="dark",l=a?"#ff6a45":"#d23512",c=r.backgroundColor;t.setTransform(this.d,0,0,this.d,0,0),t.clearRect(0,0,this.w,this.h);let h=b=>b*e+n,u=b=>b*e+s;if(e>14){t.strokeStyle=a?"#262523":"#eeece8",t.lineWidth=1,t.beginPath();for(let b=Math.floor(-n/e);b<(this.w-n)/e;b++)t.moveTo(h(b),0),t.lineTo(h(b),this.h);for(let b=Math.floor(-s/e);b<(this.h-s)/e;b++)t.moveTo(0,u(b)),t.lineTo(this.w,u(b));t.stroke()}let d=this.under;d&&this.showU&&(t.globalAlpha=this.plan.walls.length?.5:.9,t.drawImage(d.cv,h(d.x),u(d.y),d.cv.width*d.s*e,d.cv.height*d.s*e),t.globalAlpha=1);let f=Ji(this.plan),M=d&&this.showU;for(let b of this.plan.walls){let x=se(b),v=f[b.id],A=this.sel?.id===b.id,S=(T,g,y,E)=>{t.strokeStyle=y,t.lineWidth=Math.max(E*e,1.5),t.beginPath(),t.moveTo(h(b.x1+x.ux*T),u(b.y1+x.uy*T)),t.lineTo(h(b.x1+x.ux*g),u(b.y1+x.uy*g)),t.stroke()};t.globalAlpha=M?.72:1;let w=-v.e0;for(let T of tn(this.plan,b))S(w,T.a,A?l:o,b.t),w=T.b;S(w,x.L+v.e1,A?l:o,b.t),t.globalAlpha=1;for(let T of tn(this.plan,b)){let g=T.o,y=this.sel?.id===g.id,E=y?l:o,R=(P,L)=>[h(b.x1+x.ux*P+x.nx*L),u(b.y1+x.uy*P+x.ny*L)];t.strokeStyle=E,t.lineWidth=y?2.5:1.3;let U=(...P)=>{t.beginPath(),P.forEach(L=>t.lineTo(...L)),t.stroke()};if(g.type==="window"||g.type==="slide"){t.fillStyle=c,t.beginPath();for(let P of[R(T.a,-b.t/2),R(T.b,-b.t/2),R(T.b,b.t/2),R(T.a,b.t/2)])t.lineTo(...P);t.closePath(),t.fill(),t.stroke(),U(R(T.a,0),R(T.b,0))}else if(g.type==="door"||g.type==="gdoor"){let P=g.flip?T.b:T.a,L=g.side?1:-1,F=T.b-T.a,O=R(P,L*b.t/2),H=R(P,L*(b.t/2+F)),V=R(g.flip?T.a:T.b,L*b.t/2);U(O,H);let N=Math.atan2(H[1]-O[1],H[0]-O[0]),B=Math.atan2(V[1]-O[1],V[0]-O[0]),Z=B-N;Z>Math.PI&&(Z-=2*Math.PI),Z<-Math.PI&&(Z+=2*Math.PI),t.lineWidth=y?2:.8,t.beginPath(),t.arc(...O,F*e,N,B,Z<0),t.stroke()}else t.setLineDash([5,4]),U(R(T.a,b.t/2),R(T.b,b.t/2)),U(R(T.a,-b.t/2),R(T.b,-b.t/2)),t.setLineDash([])}}for(let b of this.plan.boxes||[])t.fillStyle=b.lo<.1?"#808080":"transparent",t.strokeStyle=a?"#77736c":"#a5a19a",t.lineWidth=1,t.setLineDash(b.lo<.1?[]:[7,5]),t.fillRect(h(b.x),u(b.y),b.w*e,b.d*e),t.strokeRect(h(b.x),u(b.y),b.w*e,b.d*e);if(t.setLineDash([]),this.plan.items){this.itm!==this.plan.items&&(this.itm=this.plan.items,this.fp=Us(this.plan).items),t.strokeStyle=a?"#8d8981":"#8a867f",t.lineWidth=.8;for(let b of this.fp)for(let x of b.P.p){if(x[0]==="l")continue;let v=x[0]==="p"?x[1]:x[0]==="c"?Array.from({length:20},(A,S)=>[x[1]+Math.cos(S*.314)*x[4]/2,x[3]+Math.sin(S*.314)*x[6]/2]):[[-1,-1],[1,-1],[1,1],[-1,1]].map(A=>[x[1]+A[0]*x[4]/2,x[3]+A[1]*x[6]/2]);t.beginPath();for(let[A,S]of v)t.lineTo(h(b.x+b.ux*A-b.uz*S),u(b.z+b.uz*A+b.ux*S));t.closePath(),t.stroke()}}t.textAlign="center",t.textBaseline="middle";let _=(b,x)=>t.font=`${x||400} ${b}px "IBM Plex Sans Hebrew",Arial`,m=(b,x,v,A,S="rtl")=>{t.direction=S,t.lineWidth=4,t.strokeStyle=c,t.strokeText(b,x,v),t.fillStyle=A,t.fillText(b,x,v)},p=this.sel?.k==="wall"&&this.get();if(e>24||p)for(let b of this.plan.walls){if(b!==p&&e<=24)continue;let x=se(b);if(x.L*e<46)continue;let v=Math.abs(x.ux)>.7,A=b.t/2*e+12,S=h((b.x1+b.x2)/2),w=u((b.y1+b.y2)/2);_(13,b===p?700:400),t.save(),t.translate(S+(v?0:-A),w+(v?-A:0)),v||t.rotate(-Math.PI/2),m(x.L.toFixed(2),0,0,b===p?l:a?"#aaa69f":"#5d5b57","ltr"),t.restore()}if(p)for(let b of[1,2])t.fillStyle=c,t.strokeStyle=l,t.lineWidth=3,t.beginPath(),t.arc(h(p["x"+b]),u(p["y"+b]),7,0,7),t.fill(),t.stroke();for(let b of this.plan.labels){let x=this.R?.at(b.x,b.y),v=x>=0&&this.R?this.R.zone[x]:-1,A=this.sel?.id===b.id;e<34&&v>=0&&!A&&(this.R.zones[v].open||this.R.zones[v].area*e*e<5200)||(_(15,700),m(b.name,h(b.x),u(b.y)-8,A?l:o),_(13),this.R&&m(v>=0?this.R.zones[v].open?"\u05D7\u05DC\u05DC \u05E4\u05EA\u05D5\u05D7":this.R.zones[v].area.toFixed(1)+" \u05DE\u05F4\u05E8":"\u05D7\u05D3\u05E8 \u05DC\u05D0 \u05E1\u05D2\u05D5\u05E8",h(b.x),u(b.y)+10,v>=0?a?"#aaa69f":"#5d5b57":l))}if(this.draft){let[b,x,v,A]=this.draft;t.strokeStyle=l,t.lineWidth=4,t.beginPath(),t.moveTo(h(b),u(x)),t.lineTo(h(v),u(A)),t.stroke(),_(15,700),m(Math.hypot(v-b,A-x).toFixed(2),h((b+v)/2),u((x+A)/2)-16,l,"ltr")}}};var Zo=`// Light baking worker: traces rays from every lightmap texel. Channels: sky, lamps, sun bounce.
let S = null;
const CELL = .5, HC = .3;
onmessage = e => { const m = e.data; if (m.init) { S = m.init; setup(); } sunPass(m.sun); const out = compose(); postMessage({ id: m.id, out }, [out.buffer]); };
let gx, gz, gw, gd, cells, HX, HY, HZ, key, lk, cnt, hits, R, valid, Esky, Elamp, Esun, dirSun, sun;
function setup() {
  const { box, nb, x0, z0, x1, z1, h, n, pos, nor } = S; gx = x0; gz = z0; gw = Math.ceil((x1 - x0) / CELL); gd = Math.ceil((z1 - z0) / CELL); cells = Array.from({ length: gw * gd }, () => []);
  for (let b = 0; b < nb; b++) { const o = b * 9, ex = Math.abs(box[o + 2]) * box[o + 4] + Math.abs(box[o + 3]) * box[o + 5], ez = Math.abs(box[o + 3]) * box[o + 4] + Math.abs(box[o + 2]) * box[o + 5]; const a = Math.max(0, Math.floor((box[o] - ex - x0) / CELL)), c = Math.min(gw - 1, Math.floor((box[o] + ex - x0) / CELL)), d = Math.max(0, Math.floor((box[o + 1] - ez - z0) / CELL)), f = Math.min(gd - 1, Math.floor((box[o + 1] + ez - z0) / CELL)); for (let z = d; z <= f; z++) for (let x = a; x <= c; x++) cells[z * gw + x].push(b); }
  HX = Math.ceil((x1 - x0) / HC) + 1; HZ = Math.ceil((z1 - z0) / HC) + 1; HY = Math.ceil(h / HC) + 1; lk = new Int32Array(HX * HY * HZ * 6).fill(-1); key = new Int32Array(n).fill(-1); valid = new Uint8Array(n); let nk = 0; cnt = [];
  for (let i = 0; i < n; i++) { const p = i * 3; if (inside(pos[p], pos[p + 1], pos[p + 2])) continue; valid[i] = 1; const k = hk(pos[p], pos[p + 1], pos[p + 2], nor[p], nor[p + 1], nor[p + 2]); if (k < 0) continue; if (lk[k] < 0) { lk[k] = nk++; cnt.push(0); } key[i] = lk[k]; cnt[lk[k]]++; }
  R = Math.max(32, Math.min(144, Math.floor(7e6 / n))); hits = new Int32Array(n * R); const D = []; for (let k = 0; k < R; k++) { const r = Math.sqrt((k + .5) / R), a = k * 2.399963; D.push([r * Math.cos(a), r * Math.sin(a), Math.sqrt(1 - r * r)]); }
  Esky = new Float32Array(n); Elamp = new Float32Array(n); const T = {};
  for (let i = 0; i < n; i++) { if (!valid[i]) continue; const p = i * 3, X = pos[p], Y = pos[p + 1], Z = pos[p + 2], nx = nor[p], ny = nor[p + 1], nz = nor[p + 2]; let tx, ty, tz; if (Math.abs(ny) > .9) { tx = 1; ty = 0; tz = 0; } else { const l = Math.hypot(nx, nz); tx = -nz / l; ty = 0; tz = nx / l; } const bx = ny * tz - nz * ty, by = nz * tx - nx * tz, bz = nx * ty - ny * tx; const rot = ((i * 0.754877) % 1) * 6.2832, co = Math.cos(rot), si = Math.sin(rot); let sky = 0;
    for (let k = 0; k < R; k++) { const d = D[k], a = d[0] * co - d[1] * si, b = d[0] * si + d[1] * co, dx = a * tx + b * bx + d[2] * nx, dy = a * ty + b * by + d[2] * ny, dz = a * tz + b * bz + d[2] * nz; const r = trace(X, Y, Z, dx, dy, dz, T); hits[i * R + k] = r; if (r === -1) sky += .55 + .45 * Math.max(0, dy); }
    Esky[i] = sky / R; let lamp = 0; for (const l of S.lamps) { const lx = l[0] - X, ly = l[1] - Y, lz = l[2] - Z, d2 = lx * lx + ly * ly + lz * lz; if (d2 > 80) continue; const d = Math.sqrt(d2), c = (lx * nx + ly * ny + lz * nz) / d; if (c <= 0 || ly <= 0) continue; if (blocked(X, Y, Z, lx / d, ly / d, lz / d, d - .02)) continue; lamp += c * (ly / d) / Math.max(d2, .15); } Elamp[i] = lamp; }
  Esky = bounce(Esky, .22); Elamp = bounce(Elamp, 0);
}
function hk(x, y, z, a, b, c) { const i = Math.floor((x - S.x0) / HC), j = Math.min(HY - 1, Math.max(0, Math.floor(y / HC))), k = Math.floor((z - S.z0) / HC); if (i < 0 || k < 0 || i >= HX || k >= HZ) return -1; const A = Math.abs(a), B = Math.abs(b), C = Math.abs(c), f = B >= A && B >= C ? (b > 0 ? 2 : 3) : A >= C ? (a > 0 ? 0 : 1) : (c > 0 ? 4 : 5); return ((k * HX + i) * HY + j) * 6 + f; }
function inside(x, y, z) { const cx = Math.floor((x - gx) / CELL), cz = Math.floor((z - gz) / CELL); if (cx < 0 || cz < 0 || cx >= gw || cz >= gd) return false; const B = S.box; for (const b of cells[cz * gw + cx]) { const o = b * 9, px = x - B[o], pz = z - B[o + 1]; if (Math.abs(px * B[o + 2] + pz * B[o + 3]) < B[o + 4] && Math.abs(-px * B[o + 3] + pz * B[o + 2]) < B[o + 5] && y > B[o + 6] && y < B[o + 7]) return true; } return false; }
let hn = [0, 0, 0];
function boxes(ox, oy, oz, dx, dy, dz, tmax, any) {
  let cx = Math.floor((ox - gx) / CELL), cz = Math.floor((oz - gz) / CELL), best = tmax; const sx = dx > 0 ? 1 : -1, sz = dz > 0 ? 1 : -1, ix = Math.abs(dx) > 1e-9 ? 1 / dx : 1e18, iz = Math.abs(dz) > 1e-9 ? 1 / dz : 1e18; let tx = Math.abs(ix) > 1e17 ? 1e18 : ((cx + (dx > 0 ? 1 : 0)) * CELL + gx - ox) * ix, tz = Math.abs(iz) > 1e17 ? 1e18 : ((cz + (dz > 0 ? 1 : 0)) * CELL + gz - oz) * iz; const ddx = Math.abs(CELL * ix), ddz = Math.abs(CELL * iz), B = S.box; let t = 0;
  while (cx >= 0 && cz >= 0 && cx < gw && cz < gd && t < best) { const L = cells[cz * gw + cx];
    for (let q = 0; q < L.length; q++) { const o = L[q] * 9, ux = B[o + 2], uz = B[o + 3], px = ox - B[o], pz = oz - B[o + 1], a = px * ux + pz * uz, c = -px * uz + pz * ux, da = dx * ux + dz * uz, dc = -dx * uz + dz * ux; let t0 = -1e9, t1 = 1e9, f = 0, v, w;
      if (Math.abs(da) < 1e-9) { if (Math.abs(a) > B[o + 4]) continue; } else { v = (-B[o + 4] - a) / da; w = (B[o + 4] - a) / da; if (v > w) { const s = v; v = w; w = s; } if (v > t0) { t0 = v; f = 0; } if (w < t1) t1 = w; }
      if (Math.abs(dc) < 1e-9) { if (Math.abs(c) > B[o + 5]) continue; } else { v = (-B[o + 5] - c) / dc; w = (B[o + 5] - c) / dc; if (v > w) { const s = v; v = w; w = s; } if (v > t0) { t0 = v; f = 1; } if (w < t1) t1 = w; }
      if (Math.abs(dy) < 1e-9) { if (oy < B[o + 6] || oy > B[o + 7]) continue; } else { v = (B[o + 6] - oy) / dy; w = (B[o + 7] - oy) / dy; if (v > w) { const s = v; v = w; w = s; } if (v > t0) { t0 = v; f = 2; } if (w < t1) t1 = w; }
      if (t0 > t1 || t0 < 1e-4 || t0 >= best) continue; if (any) return t0; best = t0; if (f === 0) { const s = da > 0 ? -1 : 1; hn = [ux * s, 0, uz * s]; } else if (f === 1) { const s = dc > 0 ? -1 : 1; hn = [-uz * s, 0, ux * s]; } else hn = [0, dy > 0 ? -1 : 1, 0]; }
    if (tx < tz) { t = tx; tx += ddx; cx += sx; } else { t = tz; tz += ddz; cz += sz; } }
  return best;
}
function covered(x, z) { const i = Math.floor((x - S.x0) / S.c), k = Math.floor((z - S.z0) / S.c); return i >= 0 && k >= 0 && i < S.nx && k < S.nz && S.cover[k * S.nx + i]; }
function trace(ox, oy, oz, dx, dy, dz) { // -1 sky, -2 outside ground, -3 unknown, else patch
  let tp = 1e9, pn = 0; if (dy < -1e-6) { tp = -oy / dy; pn = 1; } else if (dy > 1e-6) { const t = (S.h - oy) / dy; if (t > 0) { tp = t; pn = -1; } } const t = boxes(ox, oy, oz, dx, dy, dz, Math.min(tp, 60), false); let x, y, z, n;
  if (t < Math.min(tp, 60)) { n = hn; } else { if (tp > 60) return -1; x = ox + dx * tp; z = oz + dz * tp; if (!covered(x, z)) return pn > 0 ? -2 : -1; n = [0, pn, 0]; }
  const T = Math.min(t, tp); const k = hk(ox + dx * T + n[0] * .03, oy + dy * T + n[1] * .03, oz + dz * T + n[2] * .03, n[0], n[1], n[2]); return k < 0 || lk[k] < 0 ? -3 : lk[k];
}
function blocked(ox, oy, oz, dx, dy, dz, d) { if (boxes(ox, oy, oz, dx, dy, dz, d, true) < d) return true; if (dy > 1e-6) { const t = (S.h - oy) / dy; if (t < d && covered(ox + dx * t, oz + dz * t)) return true; } return false; }
function bounce(direct, ground) { const n = S.n, nk = cnt.length; let E = Float32Array.from(direct); const P = new Float32Array(nk);
  for (let it = 0; it < 5; it++) { P.fill(0); for (let i = 0; i < n; i++) if (key[i] >= 0) P[key[i]] += E[i] * S.alb[i]; for (let k = 0; k < nk; k++) P[k] /= cnt[k]; const N = new Float32Array(n);
    for (let i = 0; i < n; i++) { if (!valid[i]) continue; let s = 0; const o = i * R; for (let k = 0; k < R; k++) { const h = hits[o + k]; if (h >= 0) s += P[h]; else if (h === -2) s += ground; } N[i] = direct[i] + s / R; } E = N; } return E; }
function sunPass(d) { const n = S.n, { pos, nor } = S; sun = d; const D = new Float32Array(n); if (d[1] > .02) for (let i = 0; i < n; i++) { if (!valid[i]) continue; const p = i * 3, c = nor[p] * d[0] + nor[p + 1] * d[1] + nor[p + 2] * d[2]; if (c > 0 && !blocked(pos[p], pos[p + 1], pos[p + 2], d[0], d[1], d[2], 60)) D[i] = c; } const t = bounce(D, .22 * Math.max(0, d[1])); Esun = t.map((v, i) => v - D[i]); }
function compose() { const n = S.n, o = new Float32Array(n * 3), ok = Uint8Array.from(valid); for (let i = 0; i < n; i++) { o[i * 3] = Esky[i]; o[i * 3 + 1] = Elamp[i]; o[i * 3 + 2] = Esun[i]; }
  for (const [s, nu, nv] of S.grids) { // fill hidden texels, then smooth
    for (let it = 0; it < nu + nv; it++) { let ch = false; const add = []; for (let v = 0; v < nv; v++) for (let u = 0; u < nu; u++) { const i = s + v * nu + u; if (ok[i]) continue; let c = 0, a = 0, b = 0, d = 0; for (const [q, w] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) { const x = u + q, y = v + w; if (x < 0 || y < 0 || x >= nu || y >= nv) continue; const j = s + y * nu + x; if (!ok[j]) continue; c++; a += o[j * 3]; b += o[j * 3 + 1]; d += o[j * 3 + 2]; } if (c) add.push([i, a / c, b / c, d / c]); } for (const [i, a, b, d] of add) { ok[i] = 1; o[i * 3] = a; o[i * 3 + 1] = b; o[i * 3 + 2] = d; ch = true; } if (!ch) break; }
    if (nu < 3 && nv < 3) continue; for (let it = 0; it < 2; it++) for (const [du, m] of [[1, 0], [0, 1]]) { const t = new Float32Array(nu * nv * 3); for (let v = 0; v < nv; v++) for (let u = 0; u < nu; u++) { const i = s + v * nu + u, a = du ? (u ? i - 1 : i) : (v ? i - nu : i), b = du ? (u < nu - 1 ? i + 1 : i) : (v < nv - 1 ? i + nu : i); for (let k = 0; k < 3; k++) t[(v * nu + u) * 3 + k] = .25 * o[a * 3 + k] + .5 * o[i * 3 + k] + .25 * o[b * 3 + k]; } o.set(t, s * 3); } }
  return o; }
`;var bh=0,$o=1,Sh=2;var Ec=1,Mo=2,_n=3,kn=0,Ce=1,Fe=2;var On=0,Ni=1,Jo=2,Ko=3,jo=4,wh=5,jn=100,Eh=101,Th=102,Qo=103,tl=104,Ah=200,Rh=201,Ch=202,Ph=203,Fa=204,Oa=205,Lh=206,Ih=207,Dh=208,Uh=209,Nh=210,Fh=211,Oh=212,zh=213,Bh=214,kh=0,Hh=1,Vh=2,lr=3,Gh=4,Wh=5,Xh=6,qh=7,Tc=0,Yh=1,Zh=2,zn=0,$h=1,Jh=2,Kh=3,bo=4,jh=5,Qh=6;var Ac=300,zi=301,Bi=302,za=303,Ba=304,Fr=306,ii=1e3,rn=1001,ka=1002,Ee=1003,el=1004;var sa=1005;var Be=1006,tu=1007;var os=1008;var Bn=1009,eu=1010,nu=1011,So=1012,Rc=1013,Un=1014,Nn=1015,Hn=1016,Cc=1017,Pc=1018,ti=1020,iu=1021,We=1023,su=1024,ru=1025,ei=1026,ki=1027,au=1028,Lc=1029,ou=1030,Ic=1031,Dc=1033,ra=33776,aa=33777,oa=33778,la=33779,nl=35840,il=35841,sl=35842,rl=35843,Uc=36196,al=37492,ol=37496,ll=37808,cl=37809,hl=37810,ul=37811,fl=37812,dl=37813,pl=37814,ml=37815,gl=37816,xl=37817,_l=37818,yl=37819,vl=37820,Ml=37821,ca=36492,bl=36494,Sl=36495,lu=36283,wl=36284,El=36285,Tl=36286;var cr=2300,hr=2301,ha=2302,Al=2400,Rl=2401,Cl=2402;var Nc=3e3,ni=3001,cu=3200,hu=3201,Fc=0,uu=1,Ke="",me="srgb",bn="srgb-linear",wo="display-p3",Or="display-p3-linear",ur="linear",ae="srgb",fr="rec709",dr="p3";var pi=7680;var Pl=519,fu=512,du=513,pu=514,Oc=515,mu=516,gu=517,xu=518,_u=519,Ll=35044;var Il="300 es",Ha=1035,Mn=2e3,pr=2001,Vn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ae=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ua=Math.PI/180,Va=180/Math.PI;function vs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ae[i&255]+Ae[i>>8&255]+Ae[i>>16&255]+Ae[i>>24&255]+"-"+Ae[t&255]+Ae[t>>8&255]+"-"+Ae[t>>16&15|64]+Ae[t>>24&255]+"-"+Ae[e&63|128]+Ae[e>>8&255]+"-"+Ae[e>>16&255]+Ae[e>>24&255]+Ae[n&255]+Ae[n>>8&255]+Ae[n>>16&255]+Ae[n>>24&255]).toLowerCase()}function Ue(i,t,e){return Math.max(t,Math.min(e,i))}function yu(i,t){return(i%t+t)%t}function fa(i,t,e){return(1-e)*i+e*t}function Dl(i){return(i&i-1)===0&&i!==0}function Ga(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ji(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ze(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Bt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],M=n[8],_=s[0],m=s[3],p=s[6],b=s[1],x=s[4],v=s[7],A=s[2],S=s[5],w=s[8];return r[0]=o*_+a*b+l*A,r[3]=o*m+a*x+l*S,r[6]=o*p+a*v+l*w,r[1]=c*_+h*b+u*A,r[4]=c*m+h*x+u*S,r[7]=c*p+h*v+u*w,r[2]=d*_+f*b+M*A,r[5]=d*m+f*x+M*S,r[8]=d*p+f*v+M*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,M=e*u+n*d+s*f;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/M;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(da.makeScale(t,e)),this}rotate(t){return this.premultiply(da.makeRotation(-t)),this}translate(t,e){return this.premultiply(da.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},da=new Zt;function zc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function mr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vu(){let i=mr("canvas");return i.style.display="block",i}var Ul={};function rs(i){i in Ul||(Ul[i]=!0,console.warn(i))}var Nl=new Zt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Fl=new Zt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Fs={[bn]:{transfer:ur,primaries:fr,toReference:i=>i,fromReference:i=>i},[me]:{transfer:ae,primaries:fr,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Or]:{transfer:ur,primaries:dr,toReference:i=>i.applyMatrix3(Fl),fromReference:i=>i.applyMatrix3(Nl)},[wo]:{transfer:ae,primaries:dr,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Fl),fromReference:i=>i.applyMatrix3(Nl).convertLinearToSRGB()}},Mu=new Set([bn,Or]),Qt={enabled:!0,_workingColorSpace:bn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Mu.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=Fs[t].toReference,s=Fs[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Fs[i].primaries},getTransfer:function(i){return i===Ke?ur:Fs[i].transfer}};function Fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function pa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var mi,gr=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{mi===void 0&&(mi=mr("canvas")),mi.width=t.width,mi.height=t.height;let n=mi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=mi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=mr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Fi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fi(e[n]/255)*255):e[n]=Fi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bu=0,xr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=vs(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ma(s[o].image)):r.push(ma(s[o]))}else r=ma(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ma(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?gr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Su=0,qe=class i extends Vn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=rn,s=rn,r=Be,o=os,a=We,l=Bn,c=i.DEFAULT_ANISOTROPY,h=Ke){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Su++}),this.uuid=vs(),this.name="",this.source=new xr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(rs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===ni?me:Ke),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ac)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ii:t.x=t.x-Math.floor(t.x);break;case rn:t.x=t.x<0?0:1;break;case ka:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ii:t.y=t.y-Math.floor(t.y);break;case rn:t.y=t.y<0?0:1;break;case ka:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return rs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===me?ni:Nc}set encoding(t){rs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===ni?me:Ke}};qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=Ac;qe.DEFAULT_ANISOTROPY=1;var we=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],M=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(M-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(M+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,v=(f+1)/2,A=(p+1)/2,S=(h+d)/4,w=(u+_)/4,T=(M+m)/4;return x>v&&x>A?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=S/n,r=w/n):v>A?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=T/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=w/r,s=T/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-M)*(m-M)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-M)/b,this.y=(u-_)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wa=class extends Vn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(rs("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===ni?me:Ke),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Be,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new qe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new xr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends Wa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},_r=class extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xa=class extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],M=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=M,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==M){let m=1-a,p=l*d+c*f+h*M+u*_,b=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let A=Math.sqrt(x),S=Math.atan2(A,p*b);m=Math.sin(m*S)/A,a=Math.sin(a*S)/A}let v=a*b;if(l=l*m+d*v,c=c*m+f*v,h=h*m+M*v,u=u*m+_*v,m===1-a){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],M=r[o+3];return t[e]=a*M+h*u+l*f-c*d,t[e+1]=l*M+h*d+c*u-a*f,t[e+2]=c*M+h*f+a*d-l*u,t[e+3]=h*M-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),M=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*M,this._y=c*f*u-d*h*M,this._z=c*h*M+d*f*u,this._w=c*h*u-d*f*M;break;case"YXZ":this._x=d*h*u+c*f*M,this._y=c*f*u-d*h*M,this._z=c*h*M-d*f*u,this._w=c*h*u+d*f*M;break;case"ZXY":this._x=d*h*u-c*f*M,this._y=c*f*u+d*h*M,this._z=c*h*M+d*f*u,this._w=c*h*u-d*f*M;break;case"ZYX":this._x=d*h*u-c*f*M,this._y=c*f*u+d*h*M,this._z=c*h*M-d*f*u,this._w=c*h*u+d*f*M;break;case"YZX":this._x=d*h*u+c*f*M,this._y=c*f*u+d*h*M,this._z=c*h*M-d*f*u,this._w=c*h*u-d*f*M;break;case"XZY":this._x=d*h*u-c*f*M,this._y=c*f*u-d*h*M,this._z=c*h*M+d*f*u,this._w=c*h*u+d*f*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ol.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ol.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ga.copy(this).projectOnVector(t),this.sub(ga)}reflect(t){return this.sub(ga.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ga=new G,Ol=new hn,wn=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(en.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(en.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=en.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,en):en.fromBufferAttribute(r,o),en.applyMatrix4(t.matrixWorld),this.expandByPoint(en);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Os.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Os.copy(n.boundingBox)),Os.applyMatrix4(t.matrixWorld),this.union(Os)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,en),en.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Qi),zs.subVectors(this.max,Qi),gi.subVectors(t.a,Qi),xi.subVectors(t.b,Qi),_i.subVectors(t.c,Qi),Cn.subVectors(xi,gi),Pn.subVectors(_i,xi),Yn.subVectors(gi,_i);let e=[0,-Cn.z,Cn.y,0,-Pn.z,Pn.y,0,-Yn.z,Yn.y,Cn.z,0,-Cn.x,Pn.z,0,-Pn.x,Yn.z,0,-Yn.x,-Cn.y,Cn.x,0,-Pn.y,Pn.x,0,-Yn.y,Yn.x,0];return!xa(e,gi,xi,_i,zs)||(e=[1,0,0,0,1,0,0,0,1],!xa(e,gi,xi,_i,zs))?!1:(Bs.crossVectors(Cn,Pn),e=[Bs.x,Bs.y,Bs.z],xa(e,gi,xi,_i,zs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,en).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(en).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(dn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},dn=[new G,new G,new G,new G,new G,new G,new G,new G],en=new G,Os=new wn,gi=new G,xi=new G,_i=new G,Cn=new G,Pn=new G,Yn=new G,Qi=new G,zs=new G,Bs=new G,Zn=new G;function xa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Zn.fromArray(i,r);let a=s.x*Math.abs(Zn.x)+s.y*Math.abs(Zn.y)+s.z*Math.abs(Zn.z),l=t.dot(Zn),c=e.dot(Zn),h=n.dot(Zn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var wu=new wn,ts=new G,_a=new G,si=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):wu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ts.subVectors(t,this.center);let e=ts.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ts,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_a.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ts.copy(t.center).add(_a)),this.expandByPoint(ts.copy(t.center).sub(_a))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},pn=new G,ya=new G,ks=new G,Ln=new G,va=new G,Hs=new G,Ma=new G,yr=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pn.copy(this.origin).addScaledVector(this.direction,e),pn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ya.copy(t).add(e).multiplyScalar(.5),ks.copy(e).sub(t).normalize(),Ln.copy(this.origin).sub(ya);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ks),a=Ln.dot(this.direction),l=-Ln.dot(ks),c=Ln.lengthSq(),h=Math.abs(1-o*o),u,d,f,M;if(h>0)if(u=o*l-a,d=o*a-l,M=r*h,u>=0)if(d>=-M)if(d<=M){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-M?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=M?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ya).addScaledVector(ks,d),f}intersectSphere(t,e){pn.subVectors(t.center,this.origin);let n=pn.dot(this.direction),s=pn.dot(pn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,pn)!==null}intersectTriangle(t,e,n,s,r){va.subVectors(e,t),Hs.subVectors(n,t),Ma.crossVectors(va,Hs);let o=this.direction.dot(Ma),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ln.subVectors(this.origin,t);let l=a*this.direction.dot(Hs.crossVectors(Ln,Hs));if(l<0)return null;let c=a*this.direction.dot(va.cross(Ln));if(c<0||l+c>o)return null;let h=-a*Ln.dot(Ma);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,M,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,M,_,m)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,M,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=M,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/yi.setFromMatrixColumn(t,0).length(),r=1/yi.setFromMatrixColumn(t,1).length(),o=1/yi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,M=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+M*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=M+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,M=c*h,_=c*u;e[0]=d+_*a,e[4]=M*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-M,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,M=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=M+f*a,e[1]=f+M*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,M=a*h,_=a*u;e[0]=l*h,e[4]=M*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-M,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,M=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=M*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+M,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*l,f=o*c,M=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-M,e[2]=M*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Eu,t,Tu)}lookAt(t,e,n){let s=this.elements;return Ve.subVectors(t,e),Ve.lengthSq()===0&&(Ve.z=1),Ve.normalize(),In.crossVectors(n,Ve),In.lengthSq()===0&&(Math.abs(n.z)===1?Ve.x+=1e-4:Ve.z+=1e-4,Ve.normalize(),In.crossVectors(n,Ve)),In.normalize(),Vs.crossVectors(Ve,In),s[0]=In.x,s[4]=Vs.x,s[8]=Ve.x,s[1]=In.y,s[5]=Vs.y,s[9]=Ve.y,s[2]=In.z,s[6]=Vs.z,s[10]=Ve.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],M=n[2],_=n[6],m=n[10],p=n[14],b=n[3],x=n[7],v=n[11],A=n[15],S=s[0],w=s[4],T=s[8],g=s[12],y=s[1],E=s[5],R=s[9],U=s[13],P=s[2],L=s[6],F=s[10],O=s[14],H=s[3],V=s[7],N=s[11],B=s[15];return r[0]=o*S+a*y+l*P+c*H,r[4]=o*w+a*E+l*L+c*V,r[8]=o*T+a*R+l*F+c*N,r[12]=o*g+a*U+l*O+c*B,r[1]=h*S+u*y+d*P+f*H,r[5]=h*w+u*E+d*L+f*V,r[9]=h*T+u*R+d*F+f*N,r[13]=h*g+u*U+d*O+f*B,r[2]=M*S+_*y+m*P+p*H,r[6]=M*w+_*E+m*L+p*V,r[10]=M*T+_*R+m*F+p*N,r[14]=M*g+_*U+m*O+p*B,r[3]=b*S+x*y+v*P+A*H,r[7]=b*w+x*E+v*L+A*V,r[11]=b*T+x*R+v*F+A*N,r[15]=b*g+x*U+v*O+A*B,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],M=t[3],_=t[7],m=t[11],p=t[15];return M*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+_*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],M=t[12],_=t[13],m=t[14],p=t[15],b=u*m*c-_*d*c+_*l*f-a*m*f-u*l*p+a*d*p,x=M*d*c-h*m*c-M*l*f+o*m*f+h*l*p-o*d*p,v=h*_*c-M*u*c+M*a*f-o*_*f-h*a*p+o*u*p,A=M*u*l-h*_*l-M*a*d+o*_*d+h*a*m-o*u*m,S=e*b+n*x+s*v+r*A;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/S;return t[0]=b*w,t[1]=(_*d*r-u*m*r-_*s*f+n*m*f+u*s*p-n*d*p)*w,t[2]=(a*m*r-_*l*r+_*s*c-n*m*c-a*s*p+n*l*p)*w,t[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*w,t[4]=x*w,t[5]=(h*m*r-M*d*r+M*s*f-e*m*f-h*s*p+e*d*p)*w,t[6]=(M*l*r-o*m*r-M*s*c+e*m*c+o*s*p-e*l*p)*w,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*w,t[8]=v*w,t[9]=(M*u*r-h*_*r-M*n*f+e*_*f+h*n*p-e*u*p)*w,t[10]=(o*_*r-M*a*r+M*n*c-e*_*c-o*n*p+e*a*p)*w,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*w,t[12]=A*w,t[13]=(h*_*s-M*u*s+M*n*d-e*_*d-h*n*m+e*u*m)*w,t[14]=(M*a*s-o*_*s-M*n*l+e*_*l+o*n*m-e*a*m)*w,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*d+e*a*d)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,M=r*u,_=o*h,m=o*u,p=a*u,b=l*c,x=l*h,v=l*u,A=n.x,S=n.y,w=n.z;return s[0]=(1-(_+p))*A,s[1]=(f+v)*A,s[2]=(M-x)*A,s[3]=0,s[4]=(f-v)*S,s[5]=(1-(d+p))*S,s[6]=(m+b)*S,s[7]=0,s[8]=(M+x)*w,s[9]=(m-b)*w,s[10]=(1-(d+_))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=yi.set(s[0],s[1],s[2]).length(),o=yi.set(s[4],s[5],s[6]).length(),a=yi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],nn.copy(this);let c=1/r,h=1/o,u=1/a;return nn.elements[0]*=c,nn.elements[1]*=c,nn.elements[2]*=c,nn.elements[4]*=h,nn.elements[5]*=h,nn.elements[6]*=h,nn.elements[8]*=u,nn.elements[9]*=u,nn.elements[10]*=u,e.setFromRotationMatrix(nn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Mn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),f,M;if(a===Mn)f=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===pr)f=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Mn){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*c,f=(n+s)*h,M,_;if(a===Mn)M=(o+r)*u,_=-2*u;else if(a===pr)M=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},yi=new G,nn=new le,Eu=new G(0,0,0),Tu=new G(1,1,1),In=new G,Vs=new G,Ve=new G,zl=new le,Bl=new hn,vr=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ue(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ue(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return zl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bl.setFromEuler(this),this.setFromQuaternion(Bl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vr.DEFAULT_ORDER="XYZ";var ls=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Au=0,kl=new G,vi=new hn,mn=new le,Gs=new G,es=new G,Ru=new G,Cu=new hn,Hl=new G(1,0,0),Vl=new G(0,1,0),Gl=new G(0,0,1),Pu={type:"added"},Lu={type:"removed"},ke=class i extends Vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new vr,n=new hn,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Zt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ls,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vi.setFromAxisAngle(t,e),this.quaternion.multiply(vi),this}rotateOnWorldAxis(t,e){return vi.setFromAxisAngle(t,e),this.quaternion.premultiply(vi),this}rotateX(t){return this.rotateOnAxis(Hl,t)}rotateY(t){return this.rotateOnAxis(Vl,t)}rotateZ(t){return this.rotateOnAxis(Gl,t)}translateOnAxis(t,e){return kl.copy(t).applyQuaternion(this.quaternion),this.position.add(kl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hl,t)}translateY(t){return this.translateOnAxis(Vl,t)}translateZ(t){return this.translateOnAxis(Gl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Gs.copy(t):Gs.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mn.lookAt(es,Gs,this.up):mn.lookAt(Gs,es,this.up),this.quaternion.setFromRotationMatrix(mn),s&&(mn.extractRotation(s.matrixWorld),vi.setFromRotationMatrix(mn),this.quaternion.premultiply(vi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Pu)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Lu)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mn.multiply(t.parent.matrixWorld)),t.applyMatrix4(mn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,t,Ru),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,Cu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),M=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),M.length>0&&(n.nodes=M)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ke.DEFAULT_UP=new G(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var sn=new G,gn=new G,ba=new G,xn=new G,Mi=new G,bi=new G,Wl=new G,Sa=new G,wa=new G,Ea=new G,Ws=!1,Li=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),sn.subVectors(t,e),s.cross(sn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){sn.subVectors(s,e),gn.subVectors(n,e),ba.subVectors(t,e);let o=sn.dot(sn),a=sn.dot(gn),l=sn.dot(ba),c=gn.dot(gn),h=gn.dot(ba),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,M=(o*h-a*l)*d;return r.set(1-f-M,M,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,xn)===null?!1:xn.x>=0&&xn.y>=0&&xn.x+xn.y<=1}static getUV(t,e,n,s,r,o,a,l){return Ws===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ws=!0),this.getInterpolation(t,e,n,s,r,o,a,l)}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xn.x),l.addScaledVector(o,xn.y),l.addScaledVector(a,xn.z),l)}static isFrontFacing(t,e,n,s){return sn.subVectors(n,e),gn.subVectors(t,e),sn.cross(gn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return sn.subVectors(this.c,this.b),gn.subVectors(this.a,this.b),sn.cross(gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return Ws===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ws=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Mi.subVectors(s,n),bi.subVectors(r,n),Sa.subVectors(t,n);let l=Mi.dot(Sa),c=bi.dot(Sa);if(l<=0&&c<=0)return e.copy(n);wa.subVectors(t,s);let h=Mi.dot(wa),u=bi.dot(wa);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Mi,o);Ea.subVectors(t,r);let f=Mi.dot(Ea),M=bi.dot(Ea);if(M>=0&&f<=M)return e.copy(r);let _=f*c-l*M;if(_<=0&&c>=0&&M<=0)return a=c/(c-M),e.copy(n).addScaledVector(bi,a);let m=h*M-f*u;if(m<=0&&u-h>=0&&f-M>=0)return Wl.subVectors(r,s),a=(u-h)/(u-h+(f-M)),e.copy(s).addScaledVector(Wl,a);let p=1/(m+_+d);return o=_*p,a=d*p,e.copy(n).addScaledVector(Mi,o).addScaledVector(bi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},Xs={h:0,s:0,l:0};function Ta(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ut=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Qt.workingColorSpace){if(t=yu(t,1),e=Ue(e,0,1),n=Ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ta(o,r,t+1/3),this.g=Ta(o,r,t),this.b=Ta(o,r,t-1/3)}return Qt.toWorkingColorSpace(this,s),this}setStyle(t,e=me){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=me){let n=Bc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fi(t.r),this.g=Fi(t.g),this.b=Fi(t.b),this}copyLinearToSRGB(t){return this.r=pa(t.r),this.g=pa(t.g),this.b=pa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=me){return Qt.fromWorkingColorSpace(Re.copy(this),t),Math.round(Ue(Re.r*255,0,255))*65536+Math.round(Ue(Re.g*255,0,255))*256+Math.round(Ue(Re.b*255,0,255))}getHexString(t=me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.fromWorkingColorSpace(Re.copy(this),e);let n=Re.r,s=Re.g,r=Re.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Qt.workingColorSpace){return Qt.fromWorkingColorSpace(Re.copy(this),e),t.r=Re.r,t.g=Re.g,t.b=Re.b,t}getStyle(t=me){Qt.fromWorkingColorSpace(Re.copy(this),t);let e=Re.r,n=Re.g,s=Re.b;return t!==me?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Dn),this.setHSL(Dn.h+t,Dn.s+e,Dn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Dn),t.getHSL(Xs);let n=fa(Dn.h,Xs.h,e),s=fa(Dn.s,Xs.s,e),r=fa(Dn.l,Xs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Re=new Ut;Ut.NAMES=Bc;var Iu=0,ri=class extends Vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=vs(),this.name="",this.type="Material",this.blending=Ni,this.side=kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fa,this.blendDst=Oa,this.blendEquation=jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pi,this.stencilZFail=pi,this.stencilZPass=pi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ni&&(n.blending=this.blending),this.side!==kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fa&&(n.blendSrc=this.blendSrc),this.blendDst!==Oa&&(n.blendDst=this.blendDst),this.blendEquation!==jn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==lr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==pi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==pi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==pi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},En=class extends ri{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},vn=Du();function Du(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Uu(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Ue(i,-65504,65504),vn.floatView[0]=i;let t=vn.uint32View[0],e=t>>23&511;return vn.baseTable[e]+((t&8388607)>>vn.shiftTable[e])}function Nu(i){let t=i>>10;return vn.uint32View[0]=vn.mantissaTable[vn.offsetTable[t]+(i&1023)]+vn.exponentTable[t],vn.floatView[0]}var kc={toHalfFloat:Uu,fromHalfFloat:Nu},ge=new G,qs=new Bt,Xe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ll,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)qs.fromBufferAttribute(this,e),qs.applyMatrix3(t),this.setXY(e,qs.x,qs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix3(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix4(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyNormalMatrix(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.transformDirection(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ji(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ji(e,this.array)),e}setX(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ji(e,this.array)),e}setY(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ji(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ji(e,this.array)),e}setW(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array),r=ze(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ll&&(t.usage=this.usage),t}};var Mr=class extends Xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var br=class extends Xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var re=class extends Xe{constructor(t,e,n){super(new Float32Array(t),e,n)}};var Fu=0,Je=new le,Aa=new ke,Si=new G,Ge=new wn,ns=new wn,Se=new G,Ye=class i extends Vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=vs(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zc(t)?br:Mr)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Je.makeRotationFromQuaternion(t),this.applyMatrix4(Je),this}rotateX(t){return Je.makeRotationX(t),this.applyMatrix4(Je),this}rotateY(t){return Je.makeRotationY(t),this.applyMatrix4(Je),this}rotateZ(t){return Je.makeRotationZ(t),this.applyMatrix4(Je),this}translate(t,e,n){return Je.makeTranslation(t,e,n),this.applyMatrix4(Je),this}scale(t,e,n){return Je.makeScale(t,e,n),this.applyMatrix4(Je),this}lookAt(t){return Aa.lookAt(t),Aa.updateMatrix(),this.applyMatrix4(Aa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Si).negate(),this.translate(Si.x,Si.y,Si.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new re(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ge.setFromBufferAttribute(r),this.morphTargetsRelative?(Se.addVectors(this.boundingBox.min,Ge.min),this.boundingBox.expandByPoint(Se),Se.addVectors(this.boundingBox.max,Ge.max),this.boundingBox.expandByPoint(Se)):(this.boundingBox.expandByPoint(Ge.min),this.boundingBox.expandByPoint(Ge.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(Ge.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ns.setFromBufferAttribute(a),this.morphTargetsRelative?(Se.addVectors(Ge.min,ns.min),Ge.expandByPoint(Se),Se.addVectors(Ge.max,ns.max),Ge.expandByPoint(Se)):(Ge.expandByPoint(ns.min),Ge.expandByPoint(ns.max))}Ge.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Se.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Se));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Se.fromBufferAttribute(a,c),l&&(Si.fromBufferAttribute(t,c),Se.add(Si)),s=Math.max(s,n.distanceToSquared(Se))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xe(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let y=0;y<a;y++)c[y]=new G,h[y]=new G;let u=new G,d=new G,f=new G,M=new Bt,_=new Bt,m=new Bt,p=new G,b=new G;function x(y,E,R){u.fromArray(s,y*3),d.fromArray(s,E*3),f.fromArray(s,R*3),M.fromArray(o,y*2),_.fromArray(o,E*2),m.fromArray(o,R*2),d.sub(u),f.sub(u),_.sub(M),m.sub(M);let U=1/(_.x*m.y-m.x*_.y);isFinite(U)&&(p.copy(d).multiplyScalar(m.y).addScaledVector(f,-_.y).multiplyScalar(U),b.copy(f).multiplyScalar(_.x).addScaledVector(d,-m.x).multiplyScalar(U),c[y].add(p),c[E].add(p),c[R].add(p),h[y].add(b),h[E].add(b),h[R].add(b))}let v=this.groups;v.length===0&&(v=[{start:0,count:n.length}]);for(let y=0,E=v.length;y<E;++y){let R=v[y],U=R.start,P=R.count;for(let L=U,F=U+P;L<F;L+=3)x(n[L+0],n[L+1],n[L+2])}let A=new G,S=new G,w=new G,T=new G;function g(y){w.fromArray(r,y*3),T.copy(w);let E=c[y];A.copy(E),A.sub(w.multiplyScalar(w.dot(E))).normalize(),S.crossVectors(T,E);let U=S.dot(h[y])<0?-1:1;l[y*4]=A.x,l[y*4+1]=A.y,l[y*4+2]=A.z,l[y*4+3]=U}for(let y=0,E=v.length;y<E;++y){let R=v[y],U=R.start,P=R.count;for(let L=U,F=U+P;L<F;L+=3)g(n[L+0]),g(n[L+1]),g(n[L+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new G,r=new G,o=new G,a=new G,l=new G,c=new G,h=new G,u=new G;if(t)for(let d=0,f=t.count;d<f;d+=3){let M=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,M),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,M),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(M,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Se.fromBufferAttribute(t,e),Se.normalize(),t.setXYZ(e,Se.x,Se.y,Se.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,M=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[M++]=c[f++]}return new Xe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xl=new le,$n=new yr,Ys=new si,ql=new G,wi=new G,Ei=new G,Ti=new G,Ra=new G,Zs=new G,$s=new Bt,Js=new Bt,Ks=new Bt,Yl=new G,Zl=new G,$l=new G,js=new G,Qs=new G,_e=class extends ke{constructor(t=new Ye,e=new En){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Zs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Ra.fromBufferAttribute(u,t),o?Zs.addScaledVector(Ra,h):Zs.addScaledVector(Ra.sub(e),h))}e.add(Zs)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ys.copy(n.boundingSphere),Ys.applyMatrix4(r),$n.copy(t.ray).recast(t.near),!(Ys.containsPoint($n.origin)===!1&&($n.intersectSphere(Ys,ql)===null||$n.origin.distanceToSquared(ql)>(t.far-t.near)**2))&&(Xl.copy(r).invert(),$n.copy(t.ray).applyMatrix4(Xl),!(n.boundingBox!==null&&$n.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,$n)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let M=0,_=d.length;M<_;M++){let m=d[M],p=o[m.materialIndex],b=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=b,A=x;v<A;v+=3){let S=a.getX(v),w=a.getX(v+1),T=a.getX(v+2);s=tr(this,p,t,n,c,h,u,S,w,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let M=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=M,p=_;m<p;m+=3){let b=a.getX(m),x=a.getX(m+1),v=a.getX(m+2);s=tr(this,o,t,n,c,h,u,b,x,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let M=0,_=d.length;M<_;M++){let m=d[M],p=o[m.materialIndex],b=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=b,A=x;v<A;v+=3){let S=v,w=v+1,T=v+2;s=tr(this,p,t,n,c,h,u,S,w,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let M=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=M,p=_;m<p;m+=3){let b=m,x=m+1,v=m+2;s=tr(this,o,t,n,c,h,u,b,x,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Ou(i,t,e,n,s,r,o,a){let l;if(t.side===Ce?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===kn,a),l===null)return null;Qs.copy(a),Qs.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Qs);return c<e.near||c>e.far?null:{distance:c,point:Qs.clone(),object:i}}function tr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,wi),i.getVertexPosition(l,Ei),i.getVertexPosition(c,Ti);let h=Ou(i,t,e,n,wi,Ei,Ti,js);if(h){s&&($s.fromBufferAttribute(s,a),Js.fromBufferAttribute(s,l),Ks.fromBufferAttribute(s,c),h.uv=Li.getInterpolation(js,wi,Ei,Ti,$s,Js,Ks,new Bt)),r&&($s.fromBufferAttribute(r,a),Js.fromBufferAttribute(r,l),Ks.fromBufferAttribute(r,c),h.uv1=Li.getInterpolation(js,wi,Ei,Ti,$s,Js,Ks,new Bt),h.uv2=h.uv1),o&&(Yl.fromBufferAttribute(o,a),Zl.fromBufferAttribute(o,l),$l.fromBufferAttribute(o,c),h.normal=Li.getInterpolation(js,wi,Ei,Ti,Yl,Zl,$l,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new G,materialIndex:0};Li.getNormal(wi,Ei,Ti,u.normal),h.face=u}return h}var ai=class i extends Ye{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;M("z","y","x",-1,-1,n,e,t,o,r,0),M("z","y","x",1,-1,n,e,-t,o,r,1),M("x","z","y",1,1,t,n,e,s,o,2),M("x","z","y",1,-1,t,n,-e,s,o,3),M("x","y","z",1,-1,t,e,n,s,r,4),M("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(u,2));function M(_,m,p,b,x,v,A,S,w,T,g){let y=v/w,E=A/T,R=v/2,U=A/2,P=S/2,L=w+1,F=T+1,O=0,H=0,V=new G;for(let N=0;N<F;N++){let B=N*E-U;for(let Z=0;Z<L;Z++){let k=Z*y-R;V[_]=k*b,V[m]=B*x,V[p]=P,c.push(V.x,V.y,V.z),V[_]=0,V[m]=0,V[p]=S>0?1:-1,h.push(V.x,V.y,V.z),u.push(Z/w),u.push(1-N/T),O+=1}}for(let N=0;N<T;N++)for(let B=0;B<w;B++){let Z=d+B+L*N,k=d+B+L*(N+1),J=d+(B+1)+L*(N+1),Y=d+(B+1)+L*N;l.push(Z,k,Y),l.push(k,J,Y),H+=6}a.addGroup(f,H,g),f+=H,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Hi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function De(i){let t={};for(let e=0;e<i.length;e++){let n=Hi(i[e]);for(let s in n)t[s]=n[s]}return t}function zu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Hc(i){return i.getRenderTarget()===null?i.outputColorSpace:Qt.workingColorSpace}var Bu={clone:Hi,merge:De},ku=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ze=class extends ri{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ku,this.fragmentShader=Hu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hi(t.uniforms),this.uniformsGroups=zu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Sr=class extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=Mn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ne=class extends Sr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Va*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ua*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Va*2*Math.atan(Math.tan(ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ua*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ai=-90,Ri=1,cs=class extends ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ne(Ai,Ri,t,e);s.layers=this.layers,this.add(s);let r=new Ne(Ai,Ri,t,e);r.layers=this.layers,this.add(r);let o=new Ne(Ai,Ri,t,e);o.layers=this.layers,this.add(o);let a=new Ne(Ai,Ri,t,e);a.layers=this.layers,this.add(a);let l=new Ne(Ai,Ri,t,e);l.layers=this.layers,this.add(l);let c=new Ne(Ai,Ri,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Mn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),M=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=M,n.texture.needsPMREMUpdate=!0}},wr=class extends qe{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:zi,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},hs=class extends Sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(rs("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===ni?me:Ke),this.texture=new wr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Be}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ai(5,5,5),r=new Ze({name:"CubemapFromEquirect",uniforms:Hi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ce,blending:On});r.uniforms.tEquirect.value=e;let o=new _e(s,r),a=e.minFilter;return e.minFilter===os&&(e.minFilter=Be),new cs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ca=new G,Vu=new G,Gu=new Zt,yn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ca.subVectors(n,e).cross(Vu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ca),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Gu.getNormalMatrix(t),s=this.coplanarPoint(Ca).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Jn=new si,er=new G,us=class{constructor(t=new yn,e=new yn,n=new yn,s=new yn,r=new yn,o=new yn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Mn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],M=s[9],_=s[10],m=s[11],p=s[12],b=s[13],x=s[14],v=s[15];if(n[0].setComponents(l-r,d-c,m-f,v-p).normalize(),n[1].setComponents(l+r,d+c,m+f,v+p).normalize(),n[2].setComponents(l+o,d+h,m+M,v+b).normalize(),n[3].setComponents(l-o,d-h,m-M,v-b).normalize(),n[4].setComponents(l-a,d-u,m-_,v-x).normalize(),e===Mn)n[5].setComponents(l+a,d+u,m+_,v+x).normalize();else if(e===pr)n[5].setComponents(a,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Jn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Jn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Jn)}intersectsSprite(t){return Jn.center.set(0,0,0),Jn.radius=.7071067811865476,Jn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Jn)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(er.x=s.normal.x>0?t.max.x:t.min.x,er.y=s.normal.y>0?t.max.y:t.min.y,er.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(er)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Vc(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Wu(i,t){let e=t.isWebGL2,n=new WeakMap;function s(c,h){let u=c.array,d=c.usage,f=u.byteLength,M=i.createBuffer();i.bindBuffer(h,M),i.bufferData(h,u,d),c.onUploadCallback();let _;if(u instanceof Float32Array)_=i.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)_=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=i.SHORT;else if(u instanceof Uint32Array)_=i.UNSIGNED_INT;else if(u instanceof Int32Array)_=i.INT;else if(u instanceof Int8Array)_=i.BYTE;else if(u instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:M,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,h,u){let d=h.array,f=h._updateRange,M=h.updateRanges;if(i.bindBuffer(u,c),f.count===-1&&M.length===0&&i.bufferSubData(u,0,d),M.length!==0){for(let _=0,m=M.length;_<m;_++){let p=M[_];e?i.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):i.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}f.count!==-1&&(e?i.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):i.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}var oi=class i extends Ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],M=[],_=[],m=[];for(let p=0;p<h;p++){let b=p*d-o;for(let x=0;x<c;x++){let v=x*u-r;M.push(v,-b,0),_.push(0,0,1),m.push(x/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let x=b+c*p,v=b+c*(p+1),A=b+1+c*(p+1),S=b+1+c*p;f.push(x,v,S),f.push(v,A,S)}this.setIndex(f),this.setAttribute("position",new re(M,3)),this.setAttribute("normal",new re(_,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Xu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qu=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Yu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$u=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Ju=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ku=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ju=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qu=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,tf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,ef=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,rf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,af=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ff=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,df=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,pf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,mf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,gf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,xf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,_f=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sf=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,wf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Ef=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Tf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Af=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Cf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,If=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Df=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Uf=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Nf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ff=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Of=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Bf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,kf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Xf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,qf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Yf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Zf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$f=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,jf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Qf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,td=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ed=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,nd=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,id=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rd=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ad=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,od=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,ld=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,cd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,hd=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ud=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pd=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,md=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_d=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vd=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Md=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ed=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Td=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ad=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Rd=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Cd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Pd=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ld=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Id=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Dd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ud=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Nd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Od=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zd=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bd=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,kd=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Hd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Vd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Gd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Wd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qd=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zd=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$d=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kd=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,jd=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,Qd=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,tp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,np=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ip=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,ap=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,op=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cp=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,hp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,up=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,fp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,dp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,gp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xp=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_p=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yp=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,vp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Mp=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Sp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,wp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Vt={alphahash_fragment:Xu,alphahash_pars_fragment:qu,alphamap_fragment:Yu,alphamap_pars_fragment:Zu,alphatest_fragment:$u,alphatest_pars_fragment:Ju,aomap_fragment:Ku,aomap_pars_fragment:ju,batching_pars_vertex:Qu,batching_vertex:tf,begin_vertex:ef,beginnormal_vertex:nf,bsdfs:sf,iridescence_fragment:rf,bumpmap_pars_fragment:af,clipping_planes_fragment:of,clipping_planes_pars_fragment:lf,clipping_planes_pars_vertex:cf,clipping_planes_vertex:hf,color_fragment:uf,color_pars_fragment:ff,color_pars_vertex:df,color_vertex:pf,common:mf,cube_uv_reflection_fragment:gf,defaultnormal_vertex:xf,displacementmap_pars_vertex:_f,displacementmap_vertex:yf,emissivemap_fragment:vf,emissivemap_pars_fragment:Mf,colorspace_fragment:bf,colorspace_pars_fragment:Sf,envmap_fragment:wf,envmap_common_pars_fragment:Ef,envmap_pars_fragment:Tf,envmap_pars_vertex:Af,envmap_physical_pars_fragment:Bf,envmap_vertex:Rf,fog_vertex:Cf,fog_pars_vertex:Pf,fog_fragment:Lf,fog_pars_fragment:If,gradientmap_pars_fragment:Df,lightmap_fragment:Uf,lightmap_pars_fragment:Nf,lights_lambert_fragment:Ff,lights_lambert_pars_fragment:Of,lights_pars_begin:zf,lights_toon_fragment:kf,lights_toon_pars_fragment:Hf,lights_phong_fragment:Vf,lights_phong_pars_fragment:Gf,lights_physical_fragment:Wf,lights_physical_pars_fragment:Xf,lights_fragment_begin:qf,lights_fragment_maps:Yf,lights_fragment_end:Zf,logdepthbuf_fragment:$f,logdepthbuf_pars_fragment:Jf,logdepthbuf_pars_vertex:Kf,logdepthbuf_vertex:jf,map_fragment:Qf,map_pars_fragment:td,map_particle_fragment:ed,map_particle_pars_fragment:nd,metalnessmap_fragment:id,metalnessmap_pars_fragment:sd,morphcolor_vertex:rd,morphnormal_vertex:ad,morphtarget_pars_vertex:od,morphtarget_vertex:ld,normal_fragment_begin:cd,normal_fragment_maps:hd,normal_pars_fragment:ud,normal_pars_vertex:fd,normal_vertex:dd,normalmap_pars_fragment:pd,clearcoat_normal_fragment_begin:md,clearcoat_normal_fragment_maps:gd,clearcoat_pars_fragment:xd,iridescence_pars_fragment:_d,opaque_fragment:yd,packing:vd,premultiplied_alpha_fragment:Md,project_vertex:bd,dithering_fragment:Sd,dithering_pars_fragment:wd,roughnessmap_fragment:Ed,roughnessmap_pars_fragment:Td,shadowmap_pars_fragment:Ad,shadowmap_pars_vertex:Rd,shadowmap_vertex:Cd,shadowmask_pars_fragment:Pd,skinbase_vertex:Ld,skinning_pars_vertex:Id,skinning_vertex:Dd,skinnormal_vertex:Ud,specularmap_fragment:Nd,specularmap_pars_fragment:Fd,tonemapping_fragment:Od,tonemapping_pars_fragment:zd,transmission_fragment:Bd,transmission_pars_fragment:kd,uv_pars_fragment:Hd,uv_pars_vertex:Vd,uv_vertex:Gd,worldpos_vertex:Wd,background_vert:Xd,background_frag:qd,backgroundCube_vert:Yd,backgroundCube_frag:Zd,cube_vert:$d,cube_frag:Jd,depth_vert:Kd,depth_frag:jd,distanceRGBA_vert:Qd,distanceRGBA_frag:tp,equirect_vert:ep,equirect_frag:np,linedashed_vert:ip,linedashed_frag:sp,meshbasic_vert:rp,meshbasic_frag:ap,meshlambert_vert:op,meshlambert_frag:lp,meshmatcap_vert:cp,meshmatcap_frag:hp,meshnormal_vert:up,meshnormal_frag:fp,meshphong_vert:dp,meshphong_frag:pp,meshphysical_vert:mp,meshphysical_frag:gp,meshtoon_vert:xp,meshtoon_frag:_p,points_vert:yp,points_frag:vp,shadow_vert:Mp,shadow_frag:bp,sprite_vert:Sp,sprite_frag:wp},pt={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},cn={basic:{uniforms:De([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:De([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:De([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:De([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:De([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:De([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:De([pt.points,pt.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:De([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:De([pt.common,pt.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:De([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:De([pt.sprite,pt.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:De([pt.common,pt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:De([pt.lights,pt.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};cn.physical={uniforms:De([cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};var nr={r:0,b:0,g:0};function Ep(i,t,e,n,s,r,o){let a=new Ut(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function M(m,p){let b=!1,x=p.isScene===!0?p.background:null;x&&x.isTexture&&(x=(p.backgroundBlurriness>0?e:t).get(x)),x===null?_(a,l):x&&x.isColor&&(_(x,1),b=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Fr)?(h===void 0&&(h=new _e(new ai(1,1,1),new Ze({name:"BackgroundCubeMaterial",uniforms:Hi(cn.backgroundCube.uniforms),vertexShader:cn.backgroundCube.vertexShader,fragmentShader:cn.backgroundCube.fragmentShader,side:Ce,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,S,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=Qt.getTransfer(x.colorSpace)!==ae,(u!==x||d!==x.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,f=i.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new _e(new oi(2,2),new Ze({name:"BackgroundMaterial",uniforms:Hi(cn.background.uniforms),vertexShader:cn.background.vertexShader,fragmentShader:cn.background.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=Qt.getTransfer(x.colorSpace)!==ae,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,f=i.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function _(m,p){m.getRGB(nr,Hc(i)),n.buffers.color.setClear(nr.r,nr.g,nr.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),l=p,_(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,_(a,l)},render:M}}function Tp(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=m(null),c=l,h=!1;function u(P,L,F,O,H){let V=!1;if(o){let N=_(O,F,L);c!==N&&(c=N,f(c.object)),V=p(P,O,F,H),V&&b(P,O,F,H)}else{let N=L.wireframe===!0;(c.geometry!==O.id||c.program!==F.id||c.wireframe!==N)&&(c.geometry=O.id,c.program=F.id,c.wireframe=N,V=!0)}H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(V||h)&&(h=!1,T(P,L,F,O),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function d(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function f(P){return n.isWebGL2?i.bindVertexArray(P):r.bindVertexArrayOES(P)}function M(P){return n.isWebGL2?i.deleteVertexArray(P):r.deleteVertexArrayOES(P)}function _(P,L,F){let O=F.wireframe===!0,H=a[P.id];H===void 0&&(H={},a[P.id]=H);let V=H[L.id];V===void 0&&(V={},H[L.id]=V);let N=V[O];return N===void 0&&(N=m(d()),V[O]=N),N}function m(P){let L=[],F=[],O=[];for(let H=0;H<s;H++)L[H]=0,F[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:O,object:P,attributes:{},index:null}}function p(P,L,F,O){let H=c.attributes,V=L.attributes,N=0,B=F.getAttributes();for(let Z in B)if(B[Z].location>=0){let J=H[Z],Y=V[Z];if(Y===void 0&&(Z==="instanceMatrix"&&P.instanceMatrix&&(Y=P.instanceMatrix),Z==="instanceColor"&&P.instanceColor&&(Y=P.instanceColor)),J===void 0||J.attribute!==Y||Y&&J.data!==Y.data)return!0;N++}return c.attributesNum!==N||c.index!==O}function b(P,L,F,O){let H={},V=L.attributes,N=0,B=F.getAttributes();for(let Z in B)if(B[Z].location>=0){let J=V[Z];J===void 0&&(Z==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),Z==="instanceColor"&&P.instanceColor&&(J=P.instanceColor));let Y={};Y.attribute=J,J&&J.data&&(Y.data=J.data),H[Z]=Y,N++}c.attributes=H,c.attributesNum=N,c.index=O}function x(){let P=c.newAttributes;for(let L=0,F=P.length;L<F;L++)P[L]=0}function v(P){A(P,0)}function A(P,L){let F=c.newAttributes,O=c.enabledAttributes,H=c.attributeDivisors;F[P]=1,O[P]===0&&(i.enableVertexAttribArray(P),O[P]=1),H[P]!==L&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,L),H[P]=L)}function S(){let P=c.newAttributes,L=c.enabledAttributes;for(let F=0,O=L.length;F<O;F++)L[F]!==P[F]&&(i.disableVertexAttribArray(F),L[F]=0)}function w(P,L,F,O,H,V,N){N===!0?i.vertexAttribIPointer(P,L,F,H,V):i.vertexAttribPointer(P,L,F,O,H,V)}function T(P,L,F,O){if(n.isWebGL2===!1&&(P.isInstancedMesh||O.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();let H=O.attributes,V=F.getAttributes(),N=L.defaultAttributeValues;for(let B in V){let Z=V[B];if(Z.location>=0){let k=H[B];if(k===void 0&&(B==="instanceMatrix"&&P.instanceMatrix&&(k=P.instanceMatrix),B==="instanceColor"&&P.instanceColor&&(k=P.instanceColor)),k!==void 0){let J=k.normalized,Y=k.itemSize,X=e.get(k);if(X===void 0)continue;let tt=X.buffer,et=X.type,ot=X.bytesPerElement,ut=n.isWebGL2===!0&&(et===i.INT||et===i.UNSIGNED_INT||k.gpuType===Rc);if(k.isInterleavedBufferAttribute){let lt=k.data,W=lt.stride,Et=k.offset;if(lt.isInstancedInterleavedBuffer){for(let rt=0;rt<Z.locationSize;rt++)A(Z.location+rt,lt.meshPerAttribute);P.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let rt=0;rt<Z.locationSize;rt++)v(Z.location+rt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let rt=0;rt<Z.locationSize;rt++)w(Z.location+rt,Y/Z.locationSize,et,J,W*ot,(Et+Y/Z.locationSize*rt)*ot,ut)}else{if(k.isInstancedBufferAttribute){for(let lt=0;lt<Z.locationSize;lt++)A(Z.location+lt,k.meshPerAttribute);P.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let lt=0;lt<Z.locationSize;lt++)v(Z.location+lt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let lt=0;lt<Z.locationSize;lt++)w(Z.location+lt,Y/Z.locationSize,et,J,Y*ot,Y/Z.locationSize*lt*ot,ut)}}else if(N!==void 0){let J=N[B];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(Z.location,J);break;case 3:i.vertexAttrib3fv(Z.location,J);break;case 4:i.vertexAttrib4fv(Z.location,J);break;default:i.vertexAttrib1fv(Z.location,J)}}}}S()}function g(){R();for(let P in a){let L=a[P];for(let F in L){let O=L[F];for(let H in O)M(O[H].object),delete O[H];delete L[F]}delete a[P]}}function y(P){if(a[P.id]===void 0)return;let L=a[P.id];for(let F in L){let O=L[F];for(let H in O)M(O[H].object),delete O[H];delete L[F]}delete a[P.id]}function E(P){for(let L in a){let F=a[L];if(F[P.id]===void 0)continue;let O=F[P.id];for(let H in O)M(O[H].object),delete O[H];delete F[P.id]}}function R(){U(),h=!0,c!==l&&(c=l,f(c.object))}function U(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:R,resetDefaultState:U,dispose:g,releaseStatesOfGeometry:y,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:v,disableUnusedAttributes:S}}function Ap(i,t,e,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,u){i.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,d){if(d===0)return;let f,M;if(s)f=i,M="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),M="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[M](r,h,u,d),e.update(u,r,d)}function c(h,u,d){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let M=0;M<d;M++)this.render(h[M],u[M]);else{f.multiDrawArraysWEBGL(r,h,0,u,0,d);let M=0;for(let _=0;_<d;_++)M+=u[_];e.update(M,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function Rp(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_TEXTURE_SIZE),M=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),p=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),x=d>0,v=o||t.has("OES_texture_float"),A=x&&v,S=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:M,maxAttributes:_,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:b,vertexTextures:x,floatFragmentTextures:v,floatVertexTextures:A,maxSamples:S}}function Cp(i){let t=this,e=null,n=0,s=!1,r=!1,o=new yn,a=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let M=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||M===null||M.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,x=b*4,v=p.clippingState||null;l.value=v,v=h(M,d,x,f);for(let A=0;A!==x;++A)v[A]=e[A];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,M){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,M!==!0||m===null){let p=f+_*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,v=f;x!==_;++x,v+=4)o.copy(u[x]).applyMatrix4(b,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Pp(i){let t=new WeakMap;function e(o,a){return a===za?o.mapping=zi:a===Ba&&(o.mapping=Bi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===za||a===Ba)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new hs(l.height/2);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Er=class extends Sr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ii=4,Jl=[.125,.215,.35,.446,.526,.582],Qn=20,Pa=new Er,Kl=new Ut,La=null,Ia=0,Da=0,Kn=(1+Math.sqrt(5))/2,Ci=1/Kn,jl=[new G(1,1,1),new G(-1,1,1),new G(1,1,-1),new G(-1,1,-1),new G(0,Kn,Ci),new G(0,Kn,-Ci),new G(Ci,0,Kn),new G(-Ci,0,Kn),new G(Kn,Ci,0),new G(-Kn,Ci,0)],Vi=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){La=this._renderer.getRenderTarget(),Ia=this._renderer.getActiveCubeFace(),Da=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ec(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(La,Ia,Da),t.scissorTest=!1,ir(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===zi||t.mapping===Bi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),La=this._renderer.getRenderTarget(),Ia=this._renderer.getActiveCubeFace(),Da=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Be,minFilter:Be,generateMipmaps:!1,type:Hn,format:We,colorSpace:bn,depthBuffer:!1},s=Ql(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ql(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Lp(r)),this._blurMaterial=Ip(r,t,e)}return s}_compileMaterial(t){let e=new _e(this._lodPlanes[0],t);this._renderer.compile(e,Pa)}_sceneToCubeUV(t,e,n,s){let a=new Ne(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Kl),h.toneMapping=zn,h.autoClear=!1;let f=new En({name:"PMREM.Background",side:Ce,depthWrite:!1,depthTest:!1}),M=new _e(new ai,f),_=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(Kl),_=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):b===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let x=this._cubeSize;ir(s,b*x,p>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(M,a),h.render(t,a)}M.geometry.dispose(),M.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===zi||t.mapping===Bi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ec()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tc());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new _e(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;ir(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Pa)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=jl[(s-1)%jl.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new _e(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,M=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Qn-1),_=r/M,m=isFinite(r)?1+Math.floor(h*_):Qn;m>Qn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Qn}`);let p=[],b=0;for(let w=0;w<Qn;++w){let T=w/_,g=Math.exp(-T*T/2);p.push(g),w===0?b+=g:w<m&&(b+=2*g)}for(let w=0;w<p.length;w++)p[w]=p[w]/b;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:x}=this;d.dTheta.value=M,d.mipInt.value=x-n;let v=this._sizeLods[s],A=3*v*(s>x-Ii?s-x+Ii:0),S=4*(this._cubeSize-v);ir(e,A,S,3*v,2*v),l.setRenderTarget(e),l.render(u,Pa)}};function Lp(i){let t=[],e=[],n=[],s=i,r=i-Ii+1+Jl.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Ii?l=Jl[o-i+Ii-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,M=6,_=3,m=2,p=1,b=new Float32Array(_*M*f),x=new Float32Array(m*M*f),v=new Float32Array(p*M*f);for(let S=0;S<f;S++){let w=S%3*2/3-1,T=S>2?0:-1,g=[w,T,0,w+2/3,T,0,w+2/3,T+1,0,w,T,0,w+2/3,T+1,0,w,T+1,0];b.set(g,_*M*S),x.set(d,m*M*S);let y=[S,S,S,S,S,S];v.set(y,p*M*S)}let A=new Ye;A.setAttribute("position",new Xe(b,_)),A.setAttribute("uv",new Xe(x,m)),A.setAttribute("faceIndex",new Xe(v,p)),t.push(A),s>Ii&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ql(i,t,e){let n=new Sn(i,t,e);return n.texture.mapping=Fr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ir(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Ip(i,t,e){let n=new Float32Array(Qn),s=new G(0,1,0);return new Ze({name:"SphericalGaussianBlur",defines:{n:Qn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Eo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:On,depthTest:!1,depthWrite:!1})}function tc(){return new Ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Eo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:On,depthTest:!1,depthWrite:!1})}function ec(){return new Ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Eo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:On,depthTest:!1,depthWrite:!1})}function Eo(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Dp(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===za||l===Ba,h=l===zi||l===Bi;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new Vi(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(c&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new Vi(i));let d=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Up(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Np(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let M in d.attributes)t.remove(d.attributes[M]);for(let M in d.morphAttributes){let _=d.morphAttributes[M];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let M in d)t.update(d[M],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let M in f){let _=f[M];for(let m=0,p=_.length;m<p;m++)t.update(_[m],i.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,M=u.attributes.position,_=0;if(f!==null){let b=f.array;_=f.version;for(let x=0,v=b.length;x<v;x+=3){let A=b[x+0],S=b[x+1],w=b[x+2];d.push(A,S,S,w,w,A)}}else if(M!==void 0){let b=M.array;_=M.version;for(let x=0,v=b.length/3-1;x<v;x+=3){let A=x+0,S=x+1,w=x+2;d.push(A,S,S,w,w,A)}}else return;let m=new(zc(d)?br:Mr)(d,1);m.version=_;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Fp(i,t,e,n){let s=n.isWebGL2,r;function o(f){r=f}let a,l;function c(f){a=f.type,l=f.bytesPerElement}function h(f,M){i.drawElements(r,M,a,f*l),e.update(M,r,1)}function u(f,M,_){if(_===0)return;let m,p;if(s)m=i,p="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,M,a,f*l,_),e.update(M,r,_)}function d(f,M,_){if(_===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<_;p++)this.render(f[p]/l,M[p]);else{m.multiDrawElementsWEBGL(r,M,0,a,f,0,_);let p=0;for(let b=0;b<_;b++)p+=M[b];e.update(p,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function Op(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function zp(i,t){return i[0]-t[0]}function Bp(i,t){return Math.abs(t[1])-Math.abs(i[1])}function kp(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,o=new we,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(t.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,M=f!==void 0?f.length:0,_=r.get(h);if(_===void 0||_.count!==M){let P=function(){R.dispose(),r.delete(h),h.removeEventListener("dispose",P)};_!==void 0&&_.texture.dispose();let b=h.morphAttributes.position!==void 0,x=h.morphAttributes.normal!==void 0,v=h.morphAttributes.color!==void 0,A=h.morphAttributes.position||[],S=h.morphAttributes.normal||[],w=h.morphAttributes.color||[],T=0;b===!0&&(T=1),x===!0&&(T=2),v===!0&&(T=3);let g=h.attributes.position.count*T,y=1;g>t.maxTextureSize&&(y=Math.ceil(g/t.maxTextureSize),g=t.maxTextureSize);let E=new Float32Array(g*y*4*M),R=new _r(E,g,y,M);R.type=Nn,R.needsUpdate=!0;let U=T*4;for(let L=0;L<M;L++){let F=A[L],O=S[L],H=w[L],V=g*y*4*L;for(let N=0;N<F.count;N++){let B=N*U;b===!0&&(o.fromBufferAttribute(F,N),E[V+B+0]=o.x,E[V+B+1]=o.y,E[V+B+2]=o.z,E[V+B+3]=0),x===!0&&(o.fromBufferAttribute(O,N),E[V+B+4]=o.x,E[V+B+5]=o.y,E[V+B+6]=o.z,E[V+B+7]=0),v===!0&&(o.fromBufferAttribute(H,N),E[V+B+8]=o.x,E[V+B+9]=o.y,E[V+B+10]=o.z,E[V+B+11]=H.itemSize===4?o.w:1)}}_={count:M,texture:R,size:new Bt(g,y)},r.set(h,_),h.addEventListener("dispose",P)}let m=0;for(let b=0;b<d.length;b++)m+=d[b];let p=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",p),u.getUniforms().setValue(i,"morphTargetInfluences",d),u.getUniforms().setValue(i,"morphTargetsTexture",_.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}else{let f=d===void 0?0:d.length,M=n[h.id];if(M===void 0||M.length!==f){M=[];for(let x=0;x<f;x++)M[x]=[x,0];n[h.id]=M}for(let x=0;x<f;x++){let v=M[x];v[0]=x,v[1]=d[x]}M.sort(Bp);for(let x=0;x<8;x++)x<f&&M[x][1]?(a[x][0]=M[x][0],a[x][1]=M[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(zp);let _=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let x=0;x<8;x++){let v=a[x],A=v[0],S=v[1];A!==Number.MAX_SAFE_INTEGER&&S?(_&&h.getAttribute("morphTarget"+x)!==_[A]&&h.setAttribute("morphTarget"+x,_[A]),m&&h.getAttribute("morphNormal"+x)!==m[A]&&h.setAttribute("morphNormal"+x,m[A]),s[x]=S,p+=S):(_&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),m&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),s[x]=0)}let b=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(i,"morphTargetBaseInfluence",b),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function Hp(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Tr=class extends qe{constructor(t,e,n,s,r,o,a,l,c,h){if(h=h!==void 0?h:ei,h!==ei&&h!==ki)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ei&&(n=Un),n===void 0&&h===ki&&(n=ti),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ee,this.minFilter=l!==void 0?l:Ee,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Gc=new qe,Wc=new Tr(1,1);Wc.compareFunction=Oc;var Xc=new _r,qc=new Xa,Yc=new wr,nc=[],ic=[],sc=new Float32Array(16),rc=new Float32Array(9),ac=new Float32Array(4);function Xi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=nc[s];if(r===void 0&&(r=new Float32Array(s),nc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function zr(i,t){let e=ic[t];e===void 0&&(e=new Int32Array(t),ic[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Vp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Gp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;i.uniform2fv(this.addr,t),ve(e,t)}}function Wp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ye(e,t))return;i.uniform3fv(this.addr,t),ve(e,t)}}function Xp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;i.uniform4fv(this.addr,t),ve(e,t)}}function qp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ve(e,t)}else{if(ye(e,n))return;ac.set(n),i.uniformMatrix2fv(this.addr,!1,ac),ve(e,n)}}function Yp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ve(e,t)}else{if(ye(e,n))return;rc.set(n),i.uniformMatrix3fv(this.addr,!1,rc),ve(e,n)}}function Zp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ve(e,t)}else{if(ye(e,n))return;sc.set(n),i.uniformMatrix4fv(this.addr,!1,sc),ve(e,n)}}function $p(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Jp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;i.uniform2iv(this.addr,t),ve(e,t)}}function Kp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;i.uniform3iv(this.addr,t),ve(e,t)}}function jp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;i.uniform4iv(this.addr,t),ve(e,t)}}function Qp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function tm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;i.uniform2uiv(this.addr,t),ve(e,t)}}function em(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;i.uniform3uiv(this.addr,t),ve(e,t)}}function nm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;i.uniform4uiv(this.addr,t),ve(e,t)}}function im(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?Wc:Gc;e.setTexture2D(t||r,s)}function sm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||qc,s)}function rm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Yc,s)}function am(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Xc,s)}function om(i){switch(i){case 5126:return Vp;case 35664:return Gp;case 35665:return Wp;case 35666:return Xp;case 35674:return qp;case 35675:return Yp;case 35676:return Zp;case 5124:case 35670:return $p;case 35667:case 35671:return Jp;case 35668:case 35672:return Kp;case 35669:case 35673:return jp;case 5125:return Qp;case 36294:return tm;case 36295:return em;case 36296:return nm;case 35678:case 36198:case 36298:case 36306:case 35682:return im;case 35679:case 36299:case 36307:return sm;case 35680:case 36300:case 36308:case 36293:return rm;case 36289:case 36303:case 36311:case 36292:return am}}function lm(i,t){i.uniform1fv(this.addr,t)}function cm(i,t){let e=Xi(t,this.size,2);i.uniform2fv(this.addr,e)}function hm(i,t){let e=Xi(t,this.size,3);i.uniform3fv(this.addr,e)}function um(i,t){let e=Xi(t,this.size,4);i.uniform4fv(this.addr,e)}function fm(i,t){let e=Xi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function dm(i,t){let e=Xi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function pm(i,t){let e=Xi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function mm(i,t){i.uniform1iv(this.addr,t)}function gm(i,t){i.uniform2iv(this.addr,t)}function xm(i,t){i.uniform3iv(this.addr,t)}function _m(i,t){i.uniform4iv(this.addr,t)}function ym(i,t){i.uniform1uiv(this.addr,t)}function vm(i,t){i.uniform2uiv(this.addr,t)}function Mm(i,t){i.uniform3uiv(this.addr,t)}function bm(i,t){i.uniform4uiv(this.addr,t)}function Sm(i,t,e){let n=this.cache,s=t.length,r=zr(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Gc,r[o])}function wm(i,t,e){let n=this.cache,s=t.length,r=zr(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||qc,r[o])}function Em(i,t,e){let n=this.cache,s=t.length,r=zr(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Yc,r[o])}function Tm(i,t,e){let n=this.cache,s=t.length,r=zr(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Xc,r[o])}function Am(i){switch(i){case 5126:return lm;case 35664:return cm;case 35665:return hm;case 35666:return um;case 35674:return fm;case 35675:return dm;case 35676:return pm;case 5124:case 35670:return mm;case 35667:case 35671:return gm;case 35668:case 35672:return xm;case 35669:case 35673:return _m;case 5125:return ym;case 36294:return vm;case 36295:return Mm;case 36296:return bm;case 35678:case 36198:case 36298:case 36306:case 35682:return Sm;case 35679:case 36299:case 36307:return wm;case 35680:case 36300:case 36308:case 36293:return Em;case 36289:case 36303:case 36311:case 36292:return Tm}}var qa=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=om(e.type)}},Ya=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Am(e.type)}},Za=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ua=/(\w+)(\])?(\[|\.)?/g;function oc(i,t){i.seq.push(t),i.map[t.id]=t}function Rm(i,t,e){let n=i.name,s=n.length;for(Ua.lastIndex=0;;){let r=Ua.exec(n),o=Ua.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){oc(e,c===void 0?new qa(a,i,t):new Ya(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Za(a),oc(e,u)),e=u}}}var Oi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Rm(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function lc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Cm=37297,Pm=0;function Lm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function Im(i){let t=Qt.getPrimaries(Qt.workingColorSpace),e=Qt.getPrimaries(i),n;switch(t===e?n="":t===dr&&e===fr?n="LinearDisplayP3ToLinearSRGB":t===fr&&e===dr&&(n="LinearSRGBToLinearDisplayP3"),i){case bn:case Or:return[n,"LinearTransferOETF"];case me:case wo:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function cc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Lm(i.getShaderSource(t),o)}else return s}function Dm(i,t){let e=Im(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Um(i,t){let e;switch(t){case $h:e="Linear";break;case Jh:e="Reinhard";break;case Kh:e="OptimizedCineon";break;case bo:e="ACESFilmic";break;case Qh:e="AgX";break;case jh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Nm(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Di).join(`
`)}function Fm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Di).join(`
`)}function Om(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function zm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Di(i){return i!==""}function hc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function uc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Bm=/^[ \t]*#include +<([\w\d./]+)>/gm;function $a(i){return i.replace(Bm,Hm)}var km=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Hm(i,t){let e=Vt[t];if(e===void 0){let n=km.get(t);if(n!==void 0)e=Vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return $a(e)}var Vm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fc(i){return i.replace(Vm,Gm)}function Gm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dc(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Wm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ec?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Mo?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===_n&&(t="SHADOWMAP_TYPE_VSM"),t}function Xm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case zi:case Bi:t="ENVMAP_TYPE_CUBE";break;case Fr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function qm(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Bi&&(t="ENVMAP_MODE_REFRACTION"),t}function Ym(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Tc:t="ENVMAP_BLENDING_MULTIPLY";break;case Yh:t="ENVMAP_BLENDING_MIX";break;case Zh:t="ENVMAP_BLENDING_ADD";break}return t}function Zm(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function $m(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Wm(e),c=Xm(e),h=qm(e),u=Ym(e),d=Zm(e),f=e.isWebGL2?"":Nm(e),M=Fm(e),_=Om(r),m=s.createProgram(),p,b,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Di).join(`
`),p.length>0&&(p+=`
`),b=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Di).join(`
`),b.length>0&&(b+=`
`)):(p=[dc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Di).join(`
`),b=[f,dc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zn?"#define TONE_MAPPING":"",e.toneMapping!==zn?Vt.tonemapping_pars_fragment:"",e.toneMapping!==zn?Um("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,Dm("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Di).join(`
`)),o=$a(o),o=hc(o,e),o=uc(o,e),a=$a(a),a=hc(a,e),a=uc(a,e),o=fc(o),a=fc(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[M,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,b=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Il?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Il?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);let v=x+p+o,A=x+b+a,S=lc(s,s.VERTEX_SHADER,v),w=lc(s,s.FRAGMENT_SHADER,A);s.attachShader(m,S),s.attachShader(m,w),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(R){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(m).trim(),P=s.getShaderInfoLog(S).trim(),L=s.getShaderInfoLog(w).trim(),F=!0,O=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,S,w);else{let H=cc(s,S,"vertex"),V=cc(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+U+`
`+H+`
`+V)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(P===""||L==="")&&(O=!1);O&&(R.diagnostics={runnable:F,programLog:U,vertexShader:{log:P,prefix:p},fragmentShader:{log:L,prefix:b}})}s.deleteShader(S),s.deleteShader(w),g=new Oi(s,m),y=zm(s,m)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(m,Cm)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Pm++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=w,this}var Jm=0,Ja=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ka(t),e.set(t,n)),n}},Ka=class{constructor(t){this.id=Jm++,this.code=t,this.usedTimes=0}};function Km(i,t,e,n,s,r,o){let a=new ls,l=new Ja,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(g){return g===0?"uv":`uv${g}`}function m(g,y,E,R,U){let P=R.fog,L=U.geometry,F=g.isMeshStandardMaterial?R.environment:null,O=(g.isMeshStandardMaterial?e:t).get(g.envMap||F),H=O&&O.mapping===Fr?O.image.height:null,V=M[g.type];g.precision!==null&&(f=s.getMaxPrecision(g.precision),f!==g.precision&&console.warn("THREE.WebGLProgram.getParameters:",g.precision,"not supported, using",f,"instead."));let N=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,B=N!==void 0?N.length:0,Z=0;L.morphAttributes.position!==void 0&&(Z=1),L.morphAttributes.normal!==void 0&&(Z=2),L.morphAttributes.color!==void 0&&(Z=3);let k,J,Y,X;if(V){let Le=cn[V];k=Le.vertexShader,J=Le.fragmentShader}else k=g.vertexShader,J=g.fragmentShader,l.update(g),Y=l.getVertexShaderID(g),X=l.getFragmentShaderID(g);let tt=i.getRenderTarget(),et=U.isInstancedMesh===!0,ot=U.isBatchedMesh===!0,ut=!!g.map,lt=!!g.matcap,W=!!O,Et=!!g.aoMap,rt=!!g.lightMap,ft=!!g.bumpMap,st=!!g.normalMap,Ct=!!g.displacementMap,wt=!!g.emissiveMap,I=!!g.metalnessMap,C=!!g.roughnessMap,$=g.anisotropy>0,it=g.clearcoat>0,nt=g.iridescence>0,ct=g.sheen>0,Mt=g.transmission>0,gt=$&&!!g.anisotropyMap,bt=it&&!!g.clearcoatMap,It=it&&!!g.clearcoatNormalMap,Gt=it&&!!g.clearcoatRoughnessMap,at=nt&&!!g.iridescenceMap,jt=nt&&!!g.iridescenceThicknessMap,$t=ct&&!!g.sheenColorMap,Ft=ct&&!!g.sheenRoughnessMap,At=!!g.specularMap,St=!!g.specularColorMap,kt=!!g.specularIntensityMap,Kt=Mt&&!!g.transmissionMap,fe=Mt&&!!g.thicknessMap,Xt=!!g.gradientMap,dt=!!g.alphaMap,z=g.alphaTest>0,xt=!!g.alphaHash,_t=!!g.extensions,Dt=!!L.attributes.uv1,Pt=!!L.attributes.uv2,ee=!!L.attributes.uv3,ne=zn;return g.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(ne=i.toneMapping),{isWebGL2:h,shaderID:V,shaderType:g.type,shaderName:g.name,vertexShader:k,fragmentShader:J,defines:g.defines,customVertexShaderID:Y,customFragmentShaderID:X,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:f,batching:ot,instancing:et,instancingColor:et&&U.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:tt===null?i.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:bn,map:ut,matcap:lt,envMap:W,envMapMode:W&&O.mapping,envMapCubeUVHeight:H,aoMap:Et,lightMap:rt,bumpMap:ft,normalMap:st,displacementMap:d&&Ct,emissiveMap:wt,normalMapObjectSpace:st&&g.normalMapType===uu,normalMapTangentSpace:st&&g.normalMapType===Fc,metalnessMap:I,roughnessMap:C,anisotropy:$,anisotropyMap:gt,clearcoat:it,clearcoatMap:bt,clearcoatNormalMap:It,clearcoatRoughnessMap:Gt,iridescence:nt,iridescenceMap:at,iridescenceThicknessMap:jt,sheen:ct,sheenColorMap:$t,sheenRoughnessMap:Ft,specularMap:At,specularColorMap:St,specularIntensityMap:kt,transmission:Mt,transmissionMap:Kt,thicknessMap:fe,gradientMap:Xt,opaque:g.transparent===!1&&g.blending===Ni,alphaMap:dt,alphaTest:z,alphaHash:xt,combine:g.combine,mapUv:ut&&_(g.map.channel),aoMapUv:Et&&_(g.aoMap.channel),lightMapUv:rt&&_(g.lightMap.channel),bumpMapUv:ft&&_(g.bumpMap.channel),normalMapUv:st&&_(g.normalMap.channel),displacementMapUv:Ct&&_(g.displacementMap.channel),emissiveMapUv:wt&&_(g.emissiveMap.channel),metalnessMapUv:I&&_(g.metalnessMap.channel),roughnessMapUv:C&&_(g.roughnessMap.channel),anisotropyMapUv:gt&&_(g.anisotropyMap.channel),clearcoatMapUv:bt&&_(g.clearcoatMap.channel),clearcoatNormalMapUv:It&&_(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Gt&&_(g.clearcoatRoughnessMap.channel),iridescenceMapUv:at&&_(g.iridescenceMap.channel),iridescenceThicknessMapUv:jt&&_(g.iridescenceThicknessMap.channel),sheenColorMapUv:$t&&_(g.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&_(g.sheenRoughnessMap.channel),specularMapUv:At&&_(g.specularMap.channel),specularColorMapUv:St&&_(g.specularColorMap.channel),specularIntensityMapUv:kt&&_(g.specularIntensityMap.channel),transmissionMapUv:Kt&&_(g.transmissionMap.channel),thicknessMapUv:fe&&_(g.thicknessMap.channel),alphaMapUv:dt&&_(g.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(st||$),vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,vertexUv1s:Dt,vertexUv2s:Pt,vertexUv3s:ee,pointsUvs:U.isPoints===!0&&!!L.attributes.uv&&(ut||dt),fog:!!P,useFog:g.fog===!0,fogExp2:P&&P.isFogExp2,flatShading:g.flatShading===!0,sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:U.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:Z,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,useLegacyLights:i._useLegacyLights,decodeVideoTexture:ut&&g.map.isVideoTexture===!0&&Qt.getTransfer(g.map.colorSpace)===ae,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Fe,flipSided:g.side===Ce,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionDerivatives:_t&&g.extensions.derivatives===!0,extensionFragDepth:_t&&g.extensions.fragDepth===!0,extensionDrawBuffers:_t&&g.extensions.drawBuffers===!0,extensionShaderTextureLOD:_t&&g.extensions.shaderTextureLOD===!0,extensionClipCullDistance:_t&&g.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()}}function p(g){let y=[];if(g.shaderID?y.push(g.shaderID):(y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID)),g.defines!==void 0)for(let E in g.defines)y.push(E),y.push(g.defines[E]);return g.isRawShaderMaterial===!1&&(b(y,g),x(y,g),y.push(i.outputColorSpace)),y.push(g.customProgramCacheKey),y.join()}function b(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapCubeUVHeight),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.morphAttributeCount),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbes),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function x(g,y){a.disableAll(),y.isWebGL2&&a.enable(0),y.supportsVertexTextures&&a.enable(1),y.instancing&&a.enable(2),y.instancingColor&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),g.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.skinning&&a.enable(4),y.morphTargets&&a.enable(5),y.morphNormals&&a.enable(6),y.morphColors&&a.enable(7),y.premultipliedAlpha&&a.enable(8),y.shadowMapEnabled&&a.enable(9),y.useLegacyLights&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),g.push(a.mask)}function v(g){let y=M[g.type],E;if(y){let R=cn[y];E=Bu.clone(R.uniforms)}else E=g.uniforms;return E}function A(g,y){let E;for(let R=0,U=c.length;R<U;R++){let P=c[R];if(P.cacheKey===y){E=P,++E.usedTimes;break}}return E===void 0&&(E=new $m(i,y,g,r),c.push(E)),E}function S(g){if(--g.usedTimes===0){let y=c.indexOf(g);c[y]=c[c.length-1],c.pop(),g.destroy()}}function w(g){l.remove(g)}function T(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:A,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:T}}function jm(){let i=new WeakMap;function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function e(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function Qm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function pc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function mc(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,M,_,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:M,renderOrder:u.renderOrder,z:_,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=M,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,d,f,M,_,m){let p=o(u,d,f,M,_,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,M,_,m){let p=o(u,d,f,M,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||Qm),n.length>1&&n.sort(d||pc),s.length>1&&s.sort(d||pc)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function t0(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new mc,i.set(n,[o])):s>=r.length?(o=new mc,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function e0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new Ut};break;case"SpotLight":e={position:new G,direction:new G,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function n0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var i0=0;function s0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function r0(i,t){let e=new e0,n=n0(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new G);let r=new G,o=new le,a=new le;function l(h,u){let d=0,f=0,M=0;for(let R=0;R<9;R++)s.probe[R].set(0,0,0);let _=0,m=0,p=0,b=0,x=0,v=0,A=0,S=0,w=0,T=0,g=0;h.sort(s0);let y=u===!0?Math.PI:1;for(let R=0,U=h.length;R<U;R++){let P=h[R],L=P.color,F=P.intensity,O=P.distance,H=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)d+=L.r*F*y,f+=L.g*F*y,M+=L.b*F*y;else if(P.isLightProbe){for(let V=0;V<9;V++)s.probe[V].addScaledVector(P.sh.coefficients[V],F);g++}else if(P.isDirectionalLight){let V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity*y),P.castShadow){let N=P.shadow,B=n.get(P);B.shadowBias=N.bias,B.shadowNormalBias=N.normalBias,B.shadowRadius=N.radius,B.shadowMapSize=N.mapSize,s.directionalShadow[_]=B,s.directionalShadowMap[_]=H,s.directionalShadowMatrix[_]=P.shadow.matrix,v++}s.directional[_]=V,_++}else if(P.isSpotLight){let V=e.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(L).multiplyScalar(F*y),V.distance=O,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,s.spot[p]=V;let N=P.shadow;if(P.map&&(s.spotLightMap[w]=P.map,w++,N.updateMatrices(P),P.castShadow&&T++),s.spotLightMatrix[p]=N.matrix,P.castShadow){let B=n.get(P);B.shadowBias=N.bias,B.shadowNormalBias=N.normalBias,B.shadowRadius=N.radius,B.shadowMapSize=N.mapSize,s.spotShadow[p]=B,s.spotShadowMap[p]=H,S++}p++}else if(P.isRectAreaLight){let V=e.get(P);V.color.copy(L).multiplyScalar(F),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),s.rectArea[b]=V,b++}else if(P.isPointLight){let V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity*y),V.distance=P.distance,V.decay=P.decay,P.castShadow){let N=P.shadow,B=n.get(P);B.shadowBias=N.bias,B.shadowNormalBias=N.normalBias,B.shadowRadius=N.radius,B.shadowMapSize=N.mapSize,B.shadowCameraNear=N.camera.near,B.shadowCameraFar=N.camera.far,s.pointShadow[m]=B,s.pointShadowMap[m]=H,s.pointShadowMatrix[m]=P.shadow.matrix,A++}s.point[m]=V,m++}else if(P.isHemisphereLight){let V=e.get(P);V.skyColor.copy(P.color).multiplyScalar(F*y),V.groundColor.copy(P.groundColor).multiplyScalar(F*y),s.hemi[x]=V,x++}}b>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=pt.LTC_FLOAT_1,s.rectAreaLTC2=pt.LTC_FLOAT_2):(s.rectAreaLTC1=pt.LTC_HALF_1,s.rectAreaLTC2=pt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=pt.LTC_FLOAT_1,s.rectAreaLTC2=pt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=pt.LTC_HALF_1,s.rectAreaLTC2=pt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=f,s.ambient[2]=M;let E=s.hash;(E.directionalLength!==_||E.pointLength!==m||E.spotLength!==p||E.rectAreaLength!==b||E.hemiLength!==x||E.numDirectionalShadows!==v||E.numPointShadows!==A||E.numSpotShadows!==S||E.numSpotMaps!==w||E.numLightProbes!==g)&&(s.directional.length=_,s.spot.length=p,s.rectArea.length=b,s.point.length=m,s.hemi.length=x,s.directionalShadow.length=v,s.directionalShadowMap.length=v,s.pointShadow.length=A,s.pointShadowMap.length=A,s.spotShadow.length=S,s.spotShadowMap.length=S,s.directionalShadowMatrix.length=v,s.pointShadowMatrix.length=A,s.spotLightMatrix.length=S+w-T,s.spotLightMap.length=w,s.numSpotLightShadowsWithMaps=T,s.numLightProbes=g,E.directionalLength=_,E.pointLength=m,E.spotLength=p,E.rectAreaLength=b,E.hemiLength=x,E.numDirectionalShadows=v,E.numPointShadows=A,E.numSpotShadows=S,E.numSpotMaps=w,E.numLightProbes=g,s.version=i0++)}function c(h,u){let d=0,f=0,M=0,_=0,m=0,p=u.matrixWorldInverse;for(let b=0,x=h.length;b<x;b++){let v=h[b];if(v.isDirectionalLight){let A=s.directional[d];A.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(p),d++}else if(v.isSpotLight){let A=s.spot[M];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(p),M++}else if(v.isRectAreaLight){let A=s.rectArea[_];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(p),a.identity(),o.copy(v.matrixWorld),o.premultiply(p),a.extractRotation(o),A.halfWidth.set(v.width*.5,0,0),A.halfHeight.set(0,v.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let A=s.point[f];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){let A=s.hemi[m];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(p),m++}}}return{setup:l,setupView:c,state:s}}function gc(i,t){let e=new r0(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function o(u){n.push(u)}function a(u){s.push(u)}function l(u){e.setup(n,u)}function c(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function a0(i,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),l;return a===void 0?(l=new gc(i,t),e.set(r,[l])):o>=a.length?(l=new gc(i,t),a.push(l)):l=a[o],l}function s(){e=new WeakMap}return{get:n,dispose:s}}var ja=class extends ri{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Qa=class extends ri{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},o0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function c0(i,t,e){let n=new us,s=new Bt,r=new Bt,o=new we,a=new ja({depthPacking:hu}),l=new Qa,c={},h=e.maxTextureSize,u={[kn]:Ce,[Ce]:kn,[Fe]:Fe},d=new Ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:o0,fragmentShader:l0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let M=new Ye;M.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new _e(M,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ec;let p=this.type;this.render=function(S,w,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let g=i.getRenderTarget(),y=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),R=i.state;R.setBlending(On),R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let U=p!==_n&&this.type===_n,P=p===_n&&this.type!==_n;for(let L=0,F=S.length;L<F;L++){let O=S[L],H=O.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let V=H.getFrameExtents();if(s.multiply(V),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,H.mapSize.y=r.y)),H.map===null||U===!0||P===!0){let B=this.type!==_n?{minFilter:Ee,magFilter:Ee}:{};H.map!==null&&H.map.dispose(),H.map=new Sn(s.x,s.y,B),H.map.texture.name=O.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let N=H.getViewportCount();for(let B=0;B<N;B++){let Z=H.getViewport(B);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),R.viewport(o),H.updateMatrices(O,B),n=H.getFrustum(),v(w,T,H.camera,O,this.type)}H.isPointLightShadow!==!0&&this.type===_n&&b(H,T),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(g,y,E)};function b(S,w){let T=t.update(_);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Sn(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(w,null,T,d,_,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(w,null,T,f,_,null)}function x(S,w,T,g){let y=null,E=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(E!==void 0)y=E;else if(y=T.isPointLight===!0?l:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let R=y.uuid,U=w.uuid,P=c[R];P===void 0&&(P={},c[R]=P);let L=P[U];L===void 0&&(L=y.clone(),P[U]=L,w.addEventListener("dispose",A)),y=L}if(y.visible=w.visible,y.wireframe=w.wireframe,g===_n?y.side=w.shadowSide!==null?w.shadowSide:w.side:y.side=w.shadowSide!==null?w.shadowSide:u[w.side],y.alphaMap=w.alphaMap,y.alphaTest=w.alphaTest,y.map=w.map,y.clipShadows=w.clipShadows,y.clippingPlanes=w.clippingPlanes,y.clipIntersection=w.clipIntersection,y.displacementMap=w.displacementMap,y.displacementScale=w.displacementScale,y.displacementBias=w.displacementBias,y.wireframeLinewidth=w.wireframeLinewidth,y.linewidth=w.linewidth,T.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let R=i.properties.get(y);R.light=T}return y}function v(S,w,T,g,y){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&y===_n)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let U=t.update(S),P=S.material;if(Array.isArray(P)){let L=U.groups;for(let F=0,O=L.length;F<O;F++){let H=L[F],V=P[H.materialIndex];if(V&&V.visible){let N=x(S,V,g,y);S.onBeforeShadow(i,S,w,T,U,N,H),i.renderBufferDirect(T,null,U,N,S,H),S.onAfterShadow(i,S,w,T,U,N,H)}}}else if(P.visible){let L=x(S,P,g,y);S.onBeforeShadow(i,S,w,T,U,L,null),i.renderBufferDirect(T,null,U,L,S,null),S.onAfterShadow(i,S,w,T,U,L,null)}}let R=S.children;for(let U=0,P=R.length;U<P;U++)v(R[U],w,T,g,y)}function A(S){S.target.removeEventListener("dispose",A);for(let T in c){let g=c[T],y=S.target.uuid;y in g&&(g[y].dispose(),delete g[y])}}}function h0(i,t,e){let n=e.isWebGL2;function s(){let z=!1,xt=new we,_t=null,Dt=new we(0,0,0,0);return{setMask:function(Pt){_t!==Pt&&!z&&(i.colorMask(Pt,Pt,Pt,Pt),_t=Pt)},setLocked:function(Pt){z=Pt},setClear:function(Pt,ee,ne,Me,Le){Le===!0&&(Pt*=Me,ee*=Me,ne*=Me),xt.set(Pt,ee,ne,Me),Dt.equals(xt)===!1&&(i.clearColor(Pt,ee,ne,Me),Dt.copy(xt))},reset:function(){z=!1,_t=null,Dt.set(-1,0,0,0)}}}function r(){let z=!1,xt=null,_t=null,Dt=null;return{setTest:function(Pt){Pt?ot(i.DEPTH_TEST):ut(i.DEPTH_TEST)},setMask:function(Pt){xt!==Pt&&!z&&(i.depthMask(Pt),xt=Pt)},setFunc:function(Pt){if(_t!==Pt){switch(Pt){case kh:i.depthFunc(i.NEVER);break;case Hh:i.depthFunc(i.ALWAYS);break;case Vh:i.depthFunc(i.LESS);break;case lr:i.depthFunc(i.LEQUAL);break;case Gh:i.depthFunc(i.EQUAL);break;case Wh:i.depthFunc(i.GEQUAL);break;case Xh:i.depthFunc(i.GREATER);break;case qh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=Pt}},setLocked:function(Pt){z=Pt},setClear:function(Pt){Dt!==Pt&&(i.clearDepth(Pt),Dt=Pt)},reset:function(){z=!1,xt=null,_t=null,Dt=null}}}function o(){let z=!1,xt=null,_t=null,Dt=null,Pt=null,ee=null,ne=null,Me=null,Le=null;return{setTest:function(ie){z||(ie?ot(i.STENCIL_TEST):ut(i.STENCIL_TEST))},setMask:function(ie){xt!==ie&&!z&&(i.stencilMask(ie),xt=ie)},setFunc:function(ie,Ie,ln){(_t!==ie||Dt!==Ie||Pt!==ln)&&(i.stencilFunc(ie,Ie,ln),_t=ie,Dt=Ie,Pt=ln)},setOp:function(ie,Ie,ln){(ee!==ie||ne!==Ie||Me!==ln)&&(i.stencilOp(ie,Ie,ln),ee=ie,ne=Ie,Me=ln)},setLocked:function(ie){z=ie},setClear:function(ie){Le!==ie&&(i.clearStencil(ie),Le=ie)},reset:function(){z=!1,xt=null,_t=null,Dt=null,Pt=null,ee=null,ne=null,Me=null,Le=null}}}let a=new s,l=new r,c=new o,h=new WeakMap,u=new WeakMap,d={},f={},M=new WeakMap,_=[],m=null,p=!1,b=null,x=null,v=null,A=null,S=null,w=null,T=null,g=new Ut(0,0,0),y=0,E=!1,R=null,U=null,P=null,L=null,F=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,V=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(N)[1]),H=V>=1):N.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),H=V>=2);let B=null,Z={},k=i.getParameter(i.SCISSOR_BOX),J=i.getParameter(i.VIEWPORT),Y=new we().fromArray(k),X=new we().fromArray(J);function tt(z,xt,_t,Dt){let Pt=new Uint8Array(4),ee=i.createTexture();i.bindTexture(z,ee),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ne=0;ne<_t;ne++)n&&(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)?i.texImage3D(xt,0,i.RGBA,1,1,Dt,0,i.RGBA,i.UNSIGNED_BYTE,Pt):i.texImage2D(xt+ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pt);return ee}let et={};et[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),et[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(et[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),et[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),ot(i.DEPTH_TEST),l.setFunc(lr),wt(!1),I($o),ot(i.CULL_FACE),st(On);function ot(z){d[z]!==!0&&(i.enable(z),d[z]=!0)}function ut(z){d[z]!==!1&&(i.disable(z),d[z]=!1)}function lt(z,xt){return f[z]!==xt?(i.bindFramebuffer(z,xt),f[z]=xt,n&&(z===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=xt),z===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=xt)),!0):!1}function W(z,xt){let _t=_,Dt=!1;if(z)if(_t=M.get(xt),_t===void 0&&(_t=[],M.set(xt,_t)),z.isWebGLMultipleRenderTargets){let Pt=z.texture;if(_t.length!==Pt.length||_t[0]!==i.COLOR_ATTACHMENT0){for(let ee=0,ne=Pt.length;ee<ne;ee++)_t[ee]=i.COLOR_ATTACHMENT0+ee;_t.length=Pt.length,Dt=!0}}else _t[0]!==i.COLOR_ATTACHMENT0&&(_t[0]=i.COLOR_ATTACHMENT0,Dt=!0);else _t[0]!==i.BACK&&(_t[0]=i.BACK,Dt=!0);Dt&&(e.isWebGL2?i.drawBuffers(_t):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(_t))}function Et(z){return m!==z?(i.useProgram(z),m=z,!0):!1}let rt={[jn]:i.FUNC_ADD,[Eh]:i.FUNC_SUBTRACT,[Th]:i.FUNC_REVERSE_SUBTRACT};if(n)rt[Qo]=i.MIN,rt[tl]=i.MAX;else{let z=t.get("EXT_blend_minmax");z!==null&&(rt[Qo]=z.MIN_EXT,rt[tl]=z.MAX_EXT)}let ft={[Ah]:i.ZERO,[Rh]:i.ONE,[Ch]:i.SRC_COLOR,[Fa]:i.SRC_ALPHA,[Nh]:i.SRC_ALPHA_SATURATE,[Dh]:i.DST_COLOR,[Lh]:i.DST_ALPHA,[Ph]:i.ONE_MINUS_SRC_COLOR,[Oa]:i.ONE_MINUS_SRC_ALPHA,[Uh]:i.ONE_MINUS_DST_COLOR,[Ih]:i.ONE_MINUS_DST_ALPHA,[Fh]:i.CONSTANT_COLOR,[Oh]:i.ONE_MINUS_CONSTANT_COLOR,[zh]:i.CONSTANT_ALPHA,[Bh]:i.ONE_MINUS_CONSTANT_ALPHA};function st(z,xt,_t,Dt,Pt,ee,ne,Me,Le,ie){if(z===On){p===!0&&(ut(i.BLEND),p=!1);return}if(p===!1&&(ot(i.BLEND),p=!0),z!==wh){if(z!==b||ie!==E){if((x!==jn||S!==jn)&&(i.blendEquation(i.FUNC_ADD),x=jn,S=jn),ie)switch(z){case Ni:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jo:i.blendFunc(i.ONE,i.ONE);break;case Ko:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jo:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Ni:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ko:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jo:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}v=null,A=null,w=null,T=null,g.set(0,0,0),y=0,b=z,E=ie}return}Pt=Pt||xt,ee=ee||_t,ne=ne||Dt,(xt!==x||Pt!==S)&&(i.blendEquationSeparate(rt[xt],rt[Pt]),x=xt,S=Pt),(_t!==v||Dt!==A||ee!==w||ne!==T)&&(i.blendFuncSeparate(ft[_t],ft[Dt],ft[ee],ft[ne]),v=_t,A=Dt,w=ee,T=ne),(Me.equals(g)===!1||Le!==y)&&(i.blendColor(Me.r,Me.g,Me.b,Le),g.copy(Me),y=Le),b=z,E=!1}function Ct(z,xt){z.side===Fe?ut(i.CULL_FACE):ot(i.CULL_FACE);let _t=z.side===Ce;xt&&(_t=!_t),wt(_t),z.blending===Ni&&z.transparent===!1?st(On):st(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),l.setFunc(z.depthFunc),l.setTest(z.depthTest),l.setMask(z.depthWrite),a.setMask(z.colorWrite);let Dt=z.stencilWrite;c.setTest(Dt),Dt&&(c.setMask(z.stencilWriteMask),c.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),c.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),$(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ot(i.SAMPLE_ALPHA_TO_COVERAGE):ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function wt(z){R!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),R=z)}function I(z){z!==bh?(ot(i.CULL_FACE),z!==U&&(z===$o?i.cullFace(i.BACK):z===Sh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ut(i.CULL_FACE),U=z}function C(z){z!==P&&(H&&i.lineWidth(z),P=z)}function $(z,xt,_t){z?(ot(i.POLYGON_OFFSET_FILL),(L!==xt||F!==_t)&&(i.polygonOffset(xt,_t),L=xt,F=_t)):ut(i.POLYGON_OFFSET_FILL)}function it(z){z?ot(i.SCISSOR_TEST):ut(i.SCISSOR_TEST)}function nt(z){z===void 0&&(z=i.TEXTURE0+O-1),B!==z&&(i.activeTexture(z),B=z)}function ct(z,xt,_t){_t===void 0&&(B===null?_t=i.TEXTURE0+O-1:_t=B);let Dt=Z[_t];Dt===void 0&&(Dt={type:void 0,texture:void 0},Z[_t]=Dt),(Dt.type!==z||Dt.texture!==xt)&&(B!==_t&&(i.activeTexture(_t),B=_t),i.bindTexture(z,xt||et[z]),Dt.type=z,Dt.texture=xt)}function Mt(){let z=Z[B];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function gt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function bt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function It(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Gt(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function at(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function jt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function $t(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ft(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function At(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function St(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function kt(z){Y.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Y.copy(z))}function Kt(z){X.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),X.copy(z))}function fe(z,xt){let _t=u.get(xt);_t===void 0&&(_t=new WeakMap,u.set(xt,_t));let Dt=_t.get(z);Dt===void 0&&(Dt=i.getUniformBlockIndex(xt,z.name),_t.set(z,Dt))}function Xt(z,xt){let Dt=u.get(xt).get(z);h.get(xt)!==Dt&&(i.uniformBlockBinding(xt,Dt,z.__bindingPointIndex),h.set(xt,Dt))}function dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},B=null,Z={},f={},M=new WeakMap,_=[],m=null,p=!1,b=null,x=null,v=null,A=null,S=null,w=null,T=null,g=new Ut(0,0,0),y=0,E=!1,R=null,U=null,P=null,L=null,F=null,Y.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:ot,disable:ut,bindFramebuffer:lt,drawBuffers:W,useProgram:Et,setBlending:st,setMaterial:Ct,setFlipSided:wt,setCullFace:I,setLineWidth:C,setPolygonOffset:$,setScissorTest:it,activeTexture:nt,bindTexture:ct,unbindTexture:Mt,compressedTexImage2D:gt,compressedTexImage3D:bt,texImage2D:At,texImage3D:St,updateUBOMapping:fe,uniformBlockBinding:Xt,texStorage2D:$t,texStorage3D:Ft,texSubImage2D:It,texSubImage3D:Gt,compressedTexSubImage2D:at,compressedTexSubImage3D:jt,scissor:kt,viewport:Kt,reset:dt}}function u0(i,t,e,n,s,r,o){let a=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(I,C){return f?new OffscreenCanvas(I,C):mr("canvas")}function _(I,C,$,it){let nt=1;if((I.width>it||I.height>it)&&(nt=it/Math.max(I.width,I.height)),nt<1||C===!0)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap){let ct=C?Ga:Math.floor,Mt=ct(nt*I.width),gt=ct(nt*I.height);u===void 0&&(u=M(Mt,gt));let bt=$?M(Mt,gt):u;return bt.width=Mt,bt.height=gt,bt.getContext("2d").drawImage(I,0,0,Mt,gt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+I.width+"x"+I.height+") to ("+Mt+"x"+gt+")."),bt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+I.width+"x"+I.height+")."),I;return I}function m(I){return Dl(I.width)&&Dl(I.height)}function p(I){return a?!1:I.wrapS!==rn||I.wrapT!==rn||I.minFilter!==Ee&&I.minFilter!==Be}function b(I,C){return I.generateMipmaps&&C&&I.minFilter!==Ee&&I.minFilter!==Be}function x(I){i.generateMipmap(I)}function v(I,C,$,it,nt=!1){if(a===!1)return C;if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ct=C;if(C===i.RED&&($===i.FLOAT&&(ct=i.R32F),$===i.HALF_FLOAT&&(ct=i.R16F),$===i.UNSIGNED_BYTE&&(ct=i.R8)),C===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(ct=i.R8UI),$===i.UNSIGNED_SHORT&&(ct=i.R16UI),$===i.UNSIGNED_INT&&(ct=i.R32UI),$===i.BYTE&&(ct=i.R8I),$===i.SHORT&&(ct=i.R16I),$===i.INT&&(ct=i.R32I)),C===i.RG&&($===i.FLOAT&&(ct=i.RG32F),$===i.HALF_FLOAT&&(ct=i.RG16F),$===i.UNSIGNED_BYTE&&(ct=i.RG8)),C===i.RGBA){let Mt=nt?ur:Qt.getTransfer(it);$===i.FLOAT&&(ct=i.RGBA32F),$===i.HALF_FLOAT&&(ct=i.RGBA16F),$===i.UNSIGNED_BYTE&&(ct=Mt===ae?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(ct=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(ct=i.RGB5_A1)}return(ct===i.R16F||ct===i.R32F||ct===i.RG16F||ct===i.RG32F||ct===i.RGBA16F||ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function A(I,C,$){return b(I,$)===!0||I.isFramebufferTexture&&I.minFilter!==Ee&&I.minFilter!==Be?Math.log2(Math.max(C.width,C.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?C.mipmaps.length:1}function S(I){return I===Ee||I===el||I===sa?i.NEAREST:i.LINEAR}function w(I){let C=I.target;C.removeEventListener("dispose",w),g(C),C.isVideoTexture&&h.delete(C)}function T(I){let C=I.target;C.removeEventListener("dispose",T),E(C)}function g(I){let C=n.get(I);if(C.__webglInit===void 0)return;let $=I.source,it=d.get($);if(it){let nt=it[C.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&y(I),Object.keys(it).length===0&&d.delete($)}n.remove(I)}function y(I){let C=n.get(I);i.deleteTexture(C.__webglTexture);let $=I.source,it=d.get($);delete it[C.__cacheKey],o.memory.textures--}function E(I){let C=I.texture,$=n.get(I),it=n.get(C);if(it.__webglTexture!==void 0&&(i.deleteTexture(it.__webglTexture),o.memory.textures--),I.depthTexture&&I.depthTexture.dispose(),I.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray($.__webglFramebuffer[nt]))for(let ct=0;ct<$.__webglFramebuffer[nt].length;ct++)i.deleteFramebuffer($.__webglFramebuffer[nt][ct]);else i.deleteFramebuffer($.__webglFramebuffer[nt]);$.__webglDepthbuffer&&i.deleteRenderbuffer($.__webglDepthbuffer[nt])}else{if(Array.isArray($.__webglFramebuffer))for(let nt=0;nt<$.__webglFramebuffer.length;nt++)i.deleteFramebuffer($.__webglFramebuffer[nt]);else i.deleteFramebuffer($.__webglFramebuffer);if($.__webglDepthbuffer&&i.deleteRenderbuffer($.__webglDepthbuffer),$.__webglMultisampledFramebuffer&&i.deleteFramebuffer($.__webglMultisampledFramebuffer),$.__webglColorRenderbuffer)for(let nt=0;nt<$.__webglColorRenderbuffer.length;nt++)$.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer($.__webglColorRenderbuffer[nt]);$.__webglDepthRenderbuffer&&i.deleteRenderbuffer($.__webglDepthRenderbuffer)}if(I.isWebGLMultipleRenderTargets)for(let nt=0,ct=C.length;nt<ct;nt++){let Mt=n.get(C[nt]);Mt.__webglTexture&&(i.deleteTexture(Mt.__webglTexture),o.memory.textures--),n.remove(C[nt])}n.remove(C),n.remove(I)}let R=0;function U(){R=0}function P(){let I=R;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),R+=1,I}function L(I){let C=[];return C.push(I.wrapS),C.push(I.wrapT),C.push(I.wrapR||0),C.push(I.magFilter),C.push(I.minFilter),C.push(I.anisotropy),C.push(I.internalFormat),C.push(I.format),C.push(I.type),C.push(I.generateMipmaps),C.push(I.premultiplyAlpha),C.push(I.flipY),C.push(I.unpackAlignment),C.push(I.colorSpace),C.join()}function F(I,C){let $=n.get(I);if(I.isVideoTexture&&Ct(I),I.isRenderTargetTexture===!1&&I.version>0&&$.__version!==I.version){let it=I.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y($,I,C);return}}e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+C)}function O(I,C){let $=n.get(I);if(I.version>0&&$.__version!==I.version){Y($,I,C);return}e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+C)}function H(I,C){let $=n.get(I);if(I.version>0&&$.__version!==I.version){Y($,I,C);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+C)}function V(I,C){let $=n.get(I);if(I.version>0&&$.__version!==I.version){X($,I,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+C)}let N={[ii]:i.REPEAT,[rn]:i.CLAMP_TO_EDGE,[ka]:i.MIRRORED_REPEAT},B={[Ee]:i.NEAREST,[el]:i.NEAREST_MIPMAP_NEAREST,[sa]:i.NEAREST_MIPMAP_LINEAR,[Be]:i.LINEAR,[tu]:i.LINEAR_MIPMAP_NEAREST,[os]:i.LINEAR_MIPMAP_LINEAR},Z={[fu]:i.NEVER,[_u]:i.ALWAYS,[du]:i.LESS,[Oc]:i.LEQUAL,[pu]:i.EQUAL,[xu]:i.GEQUAL,[mu]:i.GREATER,[gu]:i.NOTEQUAL};function k(I,C,$){if($?(i.texParameteri(I,i.TEXTURE_WRAP_S,N[C.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,N[C.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,N[C.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,B[C.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,B[C.minFilter])):(i.texParameteri(I,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(I,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(C.wrapS!==rn||C.wrapT!==rn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(I,i.TEXTURE_MAG_FILTER,S(C.magFilter)),i.texParameteri(I,i.TEXTURE_MIN_FILTER,S(C.minFilter)),C.minFilter!==Ee&&C.minFilter!==Be&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),C.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Z[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let it=t.get("EXT_texture_filter_anisotropic");if(C.magFilter===Ee||C.minFilter!==sa&&C.minFilter!==os||C.type===Nn&&t.has("OES_texture_float_linear")===!1||a===!1&&C.type===Hn&&t.has("OES_texture_half_float_linear")===!1)return;(C.anisotropy>1||n.get(C).__currentAnisotropy)&&(i.texParameterf(I,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy)}}function J(I,C){let $=!1;I.__webglInit===void 0&&(I.__webglInit=!0,C.addEventListener("dispose",w));let it=C.source,nt=d.get(it);nt===void 0&&(nt={},d.set(it,nt));let ct=L(C);if(ct!==I.__cacheKey){nt[ct]===void 0&&(nt[ct]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),nt[ct].usedTimes++;let Mt=nt[I.__cacheKey];Mt!==void 0&&(nt[I.__cacheKey].usedTimes--,Mt.usedTimes===0&&y(C)),I.__cacheKey=ct,I.__webglTexture=nt[ct].texture}return $}function Y(I,C,$){let it=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(it=i.TEXTURE_3D);let nt=J(I,C),ct=C.source;e.bindTexture(it,I.__webglTexture,i.TEXTURE0+$);let Mt=n.get(ct);if(ct.version!==Mt.__version||nt===!0){e.activeTexture(i.TEXTURE0+$);let gt=Qt.getPrimaries(Qt.workingColorSpace),bt=C.colorSpace===Ke?null:Qt.getPrimaries(C.colorSpace),It=C.colorSpace===Ke||gt===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let Gt=p(C)&&m(C.image)===!1,at=_(C.image,Gt,!1,s.maxTextureSize);at=wt(C,at);let jt=m(at)||a,$t=r.convert(C.format,C.colorSpace),Ft=r.convert(C.type),At=v(C.internalFormat,$t,Ft,C.colorSpace,C.isVideoTexture);k(it,C,jt);let St,kt=C.mipmaps,Kt=a&&C.isVideoTexture!==!0&&At!==Uc,fe=Mt.__version===void 0||nt===!0,Xt=A(C,at,jt);if(C.isDepthTexture)At=i.DEPTH_COMPONENT,a?C.type===Nn?At=i.DEPTH_COMPONENT32F:C.type===Un?At=i.DEPTH_COMPONENT24:C.type===ti?At=i.DEPTH24_STENCIL8:At=i.DEPTH_COMPONENT16:C.type===Nn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),C.format===ei&&At===i.DEPTH_COMPONENT&&C.type!==So&&C.type!==Un&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),C.type=Un,Ft=r.convert(C.type)),C.format===ki&&At===i.DEPTH_COMPONENT&&(At=i.DEPTH_STENCIL,C.type!==ti&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),C.type=ti,Ft=r.convert(C.type))),fe&&(Kt?e.texStorage2D(i.TEXTURE_2D,1,At,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,At,at.width,at.height,0,$t,Ft,null));else if(C.isDataTexture)if(kt.length>0&&jt){Kt&&fe&&e.texStorage2D(i.TEXTURE_2D,Xt,At,kt[0].width,kt[0].height);for(let dt=0,z=kt.length;dt<z;dt++)St=kt[dt],Kt?e.texSubImage2D(i.TEXTURE_2D,dt,0,0,St.width,St.height,$t,Ft,St.data):e.texImage2D(i.TEXTURE_2D,dt,At,St.width,St.height,0,$t,Ft,St.data);C.generateMipmaps=!1}else Kt?(fe&&e.texStorage2D(i.TEXTURE_2D,Xt,At,at.width,at.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,at.width,at.height,$t,Ft,at.data)):e.texImage2D(i.TEXTURE_2D,0,At,at.width,at.height,0,$t,Ft,at.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Kt&&fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,At,kt[0].width,kt[0].height,at.depth);for(let dt=0,z=kt.length;dt<z;dt++)St=kt[dt],C.format!==We?$t!==null?Kt?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,St.width,St.height,at.depth,$t,St.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,At,St.width,St.height,at.depth,0,St.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,St.width,St.height,at.depth,$t,Ft,St.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,At,St.width,St.height,at.depth,0,$t,Ft,St.data)}else{Kt&&fe&&e.texStorage2D(i.TEXTURE_2D,Xt,At,kt[0].width,kt[0].height);for(let dt=0,z=kt.length;dt<z;dt++)St=kt[dt],C.format!==We?$t!==null?Kt?e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,St.width,St.height,$t,St.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,At,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?e.texSubImage2D(i.TEXTURE_2D,dt,0,0,St.width,St.height,$t,Ft,St.data):e.texImage2D(i.TEXTURE_2D,dt,At,St.width,St.height,0,$t,Ft,St.data)}else if(C.isDataArrayTexture)Kt?(fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,At,at.width,at.height,at.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,$t,Ft,at.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,At,at.width,at.height,at.depth,0,$t,Ft,at.data);else if(C.isData3DTexture)Kt?(fe&&e.texStorage3D(i.TEXTURE_3D,Xt,At,at.width,at.height,at.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,$t,Ft,at.data)):e.texImage3D(i.TEXTURE_3D,0,At,at.width,at.height,at.depth,0,$t,Ft,at.data);else if(C.isFramebufferTexture){if(fe)if(Kt)e.texStorage2D(i.TEXTURE_2D,Xt,At,at.width,at.height);else{let dt=at.width,z=at.height;for(let xt=0;xt<Xt;xt++)e.texImage2D(i.TEXTURE_2D,xt,At,dt,z,0,$t,Ft,null),dt>>=1,z>>=1}}else if(kt.length>0&&jt){Kt&&fe&&e.texStorage2D(i.TEXTURE_2D,Xt,At,kt[0].width,kt[0].height);for(let dt=0,z=kt.length;dt<z;dt++)St=kt[dt],Kt?e.texSubImage2D(i.TEXTURE_2D,dt,0,0,$t,Ft,St):e.texImage2D(i.TEXTURE_2D,dt,At,$t,Ft,St);C.generateMipmaps=!1}else Kt?(fe&&e.texStorage2D(i.TEXTURE_2D,Xt,At,at.width,at.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,$t,Ft,at)):e.texImage2D(i.TEXTURE_2D,0,At,$t,Ft,at);b(C,jt)&&x(it),Mt.__version=ct.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function X(I,C,$){if(C.image.length!==6)return;let it=J(I,C),nt=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+$);let ct=n.get(nt);if(nt.version!==ct.__version||it===!0){e.activeTexture(i.TEXTURE0+$);let Mt=Qt.getPrimaries(Qt.workingColorSpace),gt=C.colorSpace===Ke?null:Qt.getPrimaries(C.colorSpace),bt=C.colorSpace===Ke||Mt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let It=C.isCompressedTexture||C.image[0].isCompressedTexture,Gt=C.image[0]&&C.image[0].isDataTexture,at=[];for(let dt=0;dt<6;dt++)!It&&!Gt?at[dt]=_(C.image[dt],!1,!0,s.maxCubemapSize):at[dt]=Gt?C.image[dt].image:C.image[dt],at[dt]=wt(C,at[dt]);let jt=at[0],$t=m(jt)||a,Ft=r.convert(C.format,C.colorSpace),At=r.convert(C.type),St=v(C.internalFormat,Ft,At,C.colorSpace),kt=a&&C.isVideoTexture!==!0,Kt=ct.__version===void 0||it===!0,fe=A(C,jt,$t);k(i.TEXTURE_CUBE_MAP,C,$t);let Xt;if(It){kt&&Kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,fe,St,jt.width,jt.height);for(let dt=0;dt<6;dt++){Xt=at[dt].mipmaps;for(let z=0;z<Xt.length;z++){let xt=Xt[z];C.format!==We?Ft!==null?kt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,z,0,0,xt.width,xt.height,Ft,xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,z,St,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,z,0,0,xt.width,xt.height,Ft,At,xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,z,St,xt.width,xt.height,0,Ft,At,xt.data)}}}else{Xt=C.mipmaps,kt&&Kt&&(Xt.length>0&&fe++,e.texStorage2D(i.TEXTURE_CUBE_MAP,fe,St,at[0].width,at[0].height));for(let dt=0;dt<6;dt++)if(Gt){kt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,at[dt].width,at[dt].height,Ft,At,at[dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,St,at[dt].width,at[dt].height,0,Ft,At,at[dt].data);for(let z=0;z<Xt.length;z++){let _t=Xt[z].image[dt].image;kt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,z+1,0,0,_t.width,_t.height,Ft,At,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,z+1,St,_t.width,_t.height,0,Ft,At,_t.data)}}else{kt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,Ft,At,at[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,St,Ft,At,at[dt]);for(let z=0;z<Xt.length;z++){let xt=Xt[z];kt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,z+1,0,0,Ft,At,xt.image[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,z+1,St,Ft,At,xt.image[dt])}}}b(C,$t)&&x(i.TEXTURE_CUBE_MAP),ct.__version=nt.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function tt(I,C,$,it,nt,ct){let Mt=r.convert($.format,$.colorSpace),gt=r.convert($.type),bt=v($.internalFormat,Mt,gt,$.colorSpace);if(!n.get(C).__hasExternalTextures){let Gt=Math.max(1,C.width>>ct),at=Math.max(1,C.height>>ct);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,ct,bt,Gt,at,C.depth,0,Mt,gt,null):e.texImage2D(nt,ct,bt,Gt,at,0,Mt,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),st(C)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,nt,n.get($).__webglTexture,0,ft(C)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,nt,n.get($).__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function et(I,C,$){if(i.bindRenderbuffer(i.RENDERBUFFER,I),C.depthBuffer&&!C.stencilBuffer){let it=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if($||st(C)){let nt=C.depthTexture;nt&&nt.isDepthTexture&&(nt.type===Nn?it=i.DEPTH_COMPONENT32F:nt.type===Un&&(it=i.DEPTH_COMPONENT24));let ct=ft(C);st(C)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,it,C.width,C.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,it,C.width,C.height)}else i.renderbufferStorage(i.RENDERBUFFER,it,C.width,C.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,I)}else if(C.depthBuffer&&C.stencilBuffer){let it=ft(C);$&&st(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,it,i.DEPTH24_STENCIL8,C.width,C.height):st(C)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it,i.DEPTH24_STENCIL8,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,I)}else{let it=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let nt=0;nt<it.length;nt++){let ct=it[nt],Mt=r.convert(ct.format,ct.colorSpace),gt=r.convert(ct.type),bt=v(ct.internalFormat,Mt,gt,ct.colorSpace),It=ft(C);$&&st(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,It,bt,C.width,C.height):st(C)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It,bt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,bt,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ot(I,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(C.depthTexture).__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),F(C.depthTexture,0);let it=n.get(C.depthTexture).__webglTexture,nt=ft(C);if(C.depthTexture.format===ei)st(C)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(C.depthTexture.format===ki)st(C)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function ut(I){let C=n.get(I),$=I.isWebGLCubeRenderTarget===!0;if(I.depthTexture&&!C.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");ot(C.__webglFramebuffer,I)}else if($){C.__webglDepthbuffer=[];for(let it=0;it<6;it++)e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[it]),C.__webglDepthbuffer[it]=i.createRenderbuffer(),et(C.__webglDepthbuffer[it],I,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer=i.createRenderbuffer(),et(C.__webglDepthbuffer,I,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(I,C,$){let it=n.get(I);C!==void 0&&tt(it.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&ut(I)}function W(I){let C=I.texture,$=n.get(I),it=n.get(C);I.addEventListener("dispose",T),I.isWebGLMultipleRenderTargets!==!0&&(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=C.version,o.memory.textures++);let nt=I.isWebGLCubeRenderTarget===!0,ct=I.isWebGLMultipleRenderTargets===!0,Mt=m(I)||a;if(nt){$.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(a&&C.mipmaps&&C.mipmaps.length>0){$.__webglFramebuffer[gt]=[];for(let bt=0;bt<C.mipmaps.length;bt++)$.__webglFramebuffer[gt][bt]=i.createFramebuffer()}else $.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(a&&C.mipmaps&&C.mipmaps.length>0){$.__webglFramebuffer=[];for(let gt=0;gt<C.mipmaps.length;gt++)$.__webglFramebuffer[gt]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(ct)if(s.drawBuffers){let gt=I.texture;for(let bt=0,It=gt.length;bt<It;bt++){let Gt=n.get(gt[bt]);Gt.__webglTexture===void 0&&(Gt.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&I.samples>0&&st(I)===!1){let gt=ct?C:[C];$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let bt=0;bt<gt.length;bt++){let It=gt[bt];$.__webglColorRenderbuffer[bt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[bt]);let Gt=r.convert(It.format,It.colorSpace),at=r.convert(It.type),jt=v(It.internalFormat,Gt,at,It.colorSpace,I.isXRRenderTarget===!0),$t=ft(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,$t,jt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,$.__webglColorRenderbuffer[bt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),et($.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(nt){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),k(i.TEXTURE_CUBE_MAP,C,Mt);for(let gt=0;gt<6;gt++)if(a&&C.mipmaps&&C.mipmaps.length>0)for(let bt=0;bt<C.mipmaps.length;bt++)tt($.__webglFramebuffer[gt][bt],I,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,bt);else tt($.__webglFramebuffer[gt],I,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);b(C,Mt)&&x(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ct){let gt=I.texture;for(let bt=0,It=gt.length;bt<It;bt++){let Gt=gt[bt],at=n.get(Gt);e.bindTexture(i.TEXTURE_2D,at.__webglTexture),k(i.TEXTURE_2D,Gt,Mt),tt($.__webglFramebuffer,I,Gt,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,0),b(Gt,Mt)&&x(i.TEXTURE_2D)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(a?gt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(gt,it.__webglTexture),k(gt,C,Mt),a&&C.mipmaps&&C.mipmaps.length>0)for(let bt=0;bt<C.mipmaps.length;bt++)tt($.__webglFramebuffer[bt],I,C,i.COLOR_ATTACHMENT0,gt,bt);else tt($.__webglFramebuffer,I,C,i.COLOR_ATTACHMENT0,gt,0);b(C,Mt)&&x(gt),e.unbindTexture()}I.depthBuffer&&ut(I)}function Et(I){let C=m(I)||a,$=I.isWebGLMultipleRenderTargets===!0?I.texture:[I.texture];for(let it=0,nt=$.length;it<nt;it++){let ct=$[it];if(b(ct,C)){let Mt=I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,gt=n.get(ct).__webglTexture;e.bindTexture(Mt,gt),x(Mt),e.unbindTexture()}}}function rt(I){if(a&&I.samples>0&&st(I)===!1){let C=I.isWebGLMultipleRenderTargets?I.texture:[I.texture],$=I.width,it=I.height,nt=i.COLOR_BUFFER_BIT,ct=[],Mt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=n.get(I),bt=I.isWebGLMultipleRenderTargets===!0;if(bt)for(let It=0;It<C.length;It++)e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let It=0;It<C.length;It++){ct.push(i.COLOR_ATTACHMENT0+It),I.depthBuffer&&ct.push(Mt);let Gt=gt.__ignoreDepthValues!==void 0?gt.__ignoreDepthValues:!1;if(Gt===!1&&(I.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),bt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,gt.__webglColorRenderbuffer[It]),Gt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Mt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Mt])),bt){let at=n.get(C[It]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,at,0)}i.blitFramebuffer(0,0,$,it,0,0,$,it,nt,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ct)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),bt)for(let It=0;It<C.length;It++){e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,gt.__webglColorRenderbuffer[It]);let Gt=n.get(C[It]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,Gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}}function ft(I){return Math.min(s.maxSamples,I.samples)}function st(I){let C=n.get(I);return a&&I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Ct(I){let C=o.render.frame;h.get(I)!==C&&(h.set(I,C),I.update())}function wt(I,C){let $=I.colorSpace,it=I.format,nt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||I.format===Ha||$!==bn&&$!==Ke&&(Qt.getTransfer($)===ae?a===!1?t.has("EXT_sRGB")===!0&&it===We?(I.format=Ha,I.minFilter=Be,I.generateMipmaps=!1):C=gr.sRGBToLinear(C):(it!==We||nt!==Bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),C}this.allocateTextureUnit=P,this.resetTextureUnits=U,this.setTexture2D=F,this.setTexture2DArray=O,this.setTexture3D=H,this.setTextureCube=V,this.rebindTextures=lt,this.setupRenderTarget=W,this.updateRenderTargetMipmap=Et,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=st}function f0(i,t,e){let n=e.isWebGL2;function s(r,o=Ke){let a,l=Qt.getTransfer(o);if(r===Bn)return i.UNSIGNED_BYTE;if(r===Cc)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Pc)return i.UNSIGNED_SHORT_5_5_5_1;if(r===eu)return i.BYTE;if(r===nu)return i.SHORT;if(r===So)return i.UNSIGNED_SHORT;if(r===Rc)return i.INT;if(r===Un)return i.UNSIGNED_INT;if(r===Nn)return i.FLOAT;if(r===Hn)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===iu)return i.ALPHA;if(r===We)return i.RGBA;if(r===su)return i.LUMINANCE;if(r===ru)return i.LUMINANCE_ALPHA;if(r===ei)return i.DEPTH_COMPONENT;if(r===ki)return i.DEPTH_STENCIL;if(r===Ha)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===au)return i.RED;if(r===Lc)return i.RED_INTEGER;if(r===ou)return i.RG;if(r===Ic)return i.RG_INTEGER;if(r===Dc)return i.RGBA_INTEGER;if(r===ra||r===aa||r===oa||r===la)if(l===ae)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===ra)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===aa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===oa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===la)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===ra)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===aa)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===oa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===la)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===nl||r===il||r===sl||r===rl)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===nl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===il)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===sl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===rl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Uc)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===al||r===ol)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===al)return l===ae?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===ol)return l===ae?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===ll||r===cl||r===hl||r===ul||r===fl||r===dl||r===pl||r===ml||r===gl||r===xl||r===_l||r===yl||r===vl||r===Ml)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===ll)return l===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===cl)return l===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===hl)return l===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ul)return l===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===fl)return l===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===dl)return l===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===pl)return l===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===ml)return l===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===gl)return l===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===xl)return l===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===_l)return l===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===yl)return l===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===vl)return l===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ml)return l===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ca||r===bl||r===Sl)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===ca)return l===ae?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===bl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Sl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===lu||r===wl||r===El||r===Tl)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===ca)return a.COMPRESSED_RED_RGTC1_EXT;if(r===wl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===El)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Tl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ti?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var to=class extends Ne{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Fn=class extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},d0={type:"move"},as=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,M=.005;c.inputState.pinching&&d>f+M?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-M&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(d0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Fn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},eo=class extends Vn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,M=null,_=e.getContextAttributes(),m=null,p=null,b=[],x=[],v=new Bt,A=null,S=new Ne;S.layers.enable(1),S.viewport=new we;let w=new Ne;w.layers.enable(2),w.viewport=new we;let T=[S,w],g=new to;g.layers.enable(1),g.layers.enable(2);let y=null,E=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let J=b[k];return J===void 0&&(J=new as,b[k]=J),J.getTargetRaySpace()},this.getControllerGrip=function(k){let J=b[k];return J===void 0&&(J=new as,b[k]=J),J.getGripSpace()},this.getHand=function(k){let J=b[k];return J===void 0&&(J=new as,b[k]=J),J.getHandSpace()};function R(k){let J=x.indexOf(k.inputSource);if(J===-1)return;let Y=b[J];Y!==void 0&&(Y.update(k.inputSource,k.frame,c||o),Y.dispatchEvent({type:k.type,data:k.inputSource}))}function U(){s.removeEventListener("select",R),s.removeEventListener("selectstart",R),s.removeEventListener("selectend",R),s.removeEventListener("squeeze",R),s.removeEventListener("squeezestart",R),s.removeEventListener("squeezeend",R),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",P);for(let k=0;k<b.length;k++){let J=x[k];J!==null&&(x[k]=null,b[k].disconnect(J))}y=null,E=null,t.setRenderTarget(m),f=null,d=null,u=null,s=null,p=null,Z.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(v.width,v.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return M},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",R),s.addEventListener("selectstart",R),s.addEventListener("selectend",R),s.addEventListener("squeeze",R),s.addEventListener("squeezestart",R),s.addEventListener("squeezeend",R),s.addEventListener("end",U),s.addEventListener("inputsourceschange",P),_.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(v),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let J={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new Sn(f.framebufferWidth,f.framebufferHeight,{format:We,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let J=null,Y=null,X=null;_.depth&&(X=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=_.stencil?ki:ei,Y=_.stencil?ti:Un);let tt={colorFormat:e.RGBA8,depthFormat:X,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(tt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),p=new Sn(d.textureWidth,d.textureHeight,{format:We,type:Bn,depthTexture:new Tr(d.textureWidth,d.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0});let et=t.properties.get(p);et.__ignoreDepthValues=d.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Z.setContext(s),Z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function P(k){for(let J=0;J<k.removed.length;J++){let Y=k.removed[J],X=x.indexOf(Y);X>=0&&(x[X]=null,b[X].disconnect(Y))}for(let J=0;J<k.added.length;J++){let Y=k.added[J],X=x.indexOf(Y);if(X===-1){for(let et=0;et<b.length;et++)if(et>=x.length){x.push(Y),X=et;break}else if(x[et]===null){x[et]=Y,X=et;break}if(X===-1)break}let tt=b[X];tt&&tt.connect(Y)}}let L=new G,F=new G;function O(k,J,Y){L.setFromMatrixPosition(J.matrixWorld),F.setFromMatrixPosition(Y.matrixWorld);let X=L.distanceTo(F),tt=J.projectionMatrix.elements,et=Y.projectionMatrix.elements,ot=tt[14]/(tt[10]-1),ut=tt[14]/(tt[10]+1),lt=(tt[9]+1)/tt[5],W=(tt[9]-1)/tt[5],Et=(tt[8]-1)/tt[0],rt=(et[8]+1)/et[0],ft=ot*Et,st=ot*rt,Ct=X/(-Et+rt),wt=Ct*-Et;J.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(wt),k.translateZ(Ct),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert();let I=ot+Ct,C=ut+Ct,$=ft-wt,it=st+(X-wt),nt=lt*ut/C*I,ct=W*ut/C*I;k.projectionMatrix.makePerspective($,it,nt,ct,I,C),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}function H(k,J){J===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(J.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;g.near=w.near=S.near=k.near,g.far=w.far=S.far=k.far,(y!==g.near||E!==g.far)&&(s.updateRenderState({depthNear:g.near,depthFar:g.far}),y=g.near,E=g.far);let J=k.parent,Y=g.cameras;H(g,J);for(let X=0;X<Y.length;X++)H(Y[X],J);Y.length===2?O(g,S,w):g.projectionMatrix.copy(S.projectionMatrix),V(k,g,J)};function V(k,J,Y){Y===null?k.matrix.copy(J.matrixWorld):(k.matrix.copy(Y.matrixWorld),k.matrix.invert(),k.matrix.multiply(J.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(J.projectionMatrix),k.projectionMatrixInverse.copy(J.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Va*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return g},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(k){l=k,d!==null&&(d.fixedFoveation=k),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=k)};let N=null;function B(k,J){if(h=J.getViewerPose(c||o),M=J,h!==null){let Y=h.views;f!==null&&(t.setRenderTargetFramebuffer(p,f.framebuffer),t.setRenderTarget(p));let X=!1;Y.length!==g.cameras.length&&(g.cameras.length=0,X=!0);for(let tt=0;tt<Y.length;tt++){let et=Y[tt],ot=null;if(f!==null)ot=f.getViewport(et);else{let lt=u.getViewSubImage(d,et);ot=lt.viewport,tt===0&&(t.setRenderTargetTextures(p,lt.colorTexture,d.ignoreDepthValues?void 0:lt.depthStencilTexture),t.setRenderTarget(p))}let ut=T[tt];ut===void 0&&(ut=new Ne,ut.layers.enable(tt),ut.viewport=new we,T[tt]=ut),ut.matrix.fromArray(et.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(et.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(ot.x,ot.y,ot.width,ot.height),tt===0&&(g.matrix.copy(ut.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale)),X===!0&&g.cameras.push(ut)}}for(let Y=0;Y<b.length;Y++){let X=x[Y],tt=b[Y];X!==null&&tt!==void 0&&tt.update(X,J,c||o)}N&&N(k,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),M=null}let Z=new Vc;Z.setAnimationLoop(B),this.setAnimationLoop=function(k){N=k},this.dispose=function(){}}};function p0(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Hc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),M(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,b,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ce&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ce&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=t.get(p).envMap;if(b&&(m.envMap.value=b,m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let x=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*x,e(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),t.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ce&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function M(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function m0(i,t,e,n){let s={},r={},o=[],a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(b,x){let v=x.program;n.uniformBlockBinding(b,v)}function c(b,x){let v=s[b.id];v===void 0&&(M(b),v=h(b),s[b.id]=v,b.addEventListener("dispose",m));let A=x.program;n.updateUBOMapping(b,A);let S=t.render.frame;r[b.id]!==S&&(d(b),r[b.id]=S)}function h(b){let x=u();b.__bindingPointIndex=x;let v=i.createBuffer(),A=b.__size,S=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,A,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,v),v}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let x=s[b.id],v=b.uniforms,A=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let S=0,w=v.length;S<w;S++){let T=Array.isArray(v[S])?v[S]:[v[S]];for(let g=0,y=T.length;g<y;g++){let E=T[g];if(f(E,S,g,A)===!0){let R=E.__offset,U=Array.isArray(E.value)?E.value:[E.value],P=0;for(let L=0;L<U.length;L++){let F=U[L],O=_(F);typeof F=="number"||typeof F=="boolean"?(E.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,R+P,E.__data)):F.isMatrix3?(E.__data[0]=F.elements[0],E.__data[1]=F.elements[1],E.__data[2]=F.elements[2],E.__data[3]=0,E.__data[4]=F.elements[3],E.__data[5]=F.elements[4],E.__data[6]=F.elements[5],E.__data[7]=0,E.__data[8]=F.elements[6],E.__data[9]=F.elements[7],E.__data[10]=F.elements[8],E.__data[11]=0):(F.toArray(E.__data,P),P+=O.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,x,v,A){let S=b.value,w=x+"_"+v;if(A[w]===void 0)return typeof S=="number"||typeof S=="boolean"?A[w]=S:A[w]=S.clone(),!0;{let T=A[w];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return A[w]=S,!0}else if(T.equals(S)===!1)return T.copy(S),!0}return!1}function M(b){let x=b.uniforms,v=0,A=16;for(let w=0,T=x.length;w<T;w++){let g=Array.isArray(x[w])?x[w]:[x[w]];for(let y=0,E=g.length;y<E;y++){let R=g[y],U=Array.isArray(R.value)?R.value:[R.value];for(let P=0,L=U.length;P<L;P++){let F=U[P],O=_(F),H=v%A;H!==0&&A-H<O.boundary&&(v+=A-H),R.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=v,v+=O.storage}}}let S=v%A;return S>0&&(v+=A-S),b.__size=v,b.__cache={},this}function _(b){let x={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(x.boundary=4,x.storage=4):b.isVector2?(x.boundary=8,x.storage=8):b.isVector3||b.isColor?(x.boundary=16,x.storage=12):b.isVector4?(x.boundary=16,x.storage=16):b.isMatrix3?(x.boundary=48,x.storage=48):b.isMatrix4?(x.boundary=64,x.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),x}function m(b){let x=b.target;x.removeEventListener("dispose",m);let v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var fs=class{constructor(t={}){let{canvas:e=vu(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=o;let f=new Uint32Array(4),M=new Int32Array(4),_=null,m=null,p=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=me,this._useLegacyLights=!1,this.toneMapping=zn,this.toneMappingExposure=1;let x=this,v=!1,A=0,S=0,w=null,T=-1,g=null,y=new we,E=new we,R=null,U=new Ut(0),P=0,L=e.width,F=e.height,O=1,H=null,V=null,N=new we(0,0,L,F),B=new we(0,0,L,F),Z=!1,k=new us,J=!1,Y=!1,X=null,tt=new le,et=new Bt,ot=new G,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function lt(){return w===null?O:1}let W=n;function Et(D,q){for(let j=0;j<D.length;j++){let Q=D[j],K=e.getContext(Q,q);if(K!==null)return K}return null}try{let D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",z,!1),e.addEventListener("webglcontextcreationerror",xt,!1),W===null){let q=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&q.shift(),W=Et(q,D),W===null)throw Et(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&W instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),W.getShaderPrecisionFormat===void 0&&(W.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let rt,ft,st,Ct,wt,I,C,$,it,nt,ct,Mt,gt,bt,It,Gt,at,jt,$t,Ft,At,St,kt,Kt;function fe(){rt=new Up(W),ft=new Rp(W,rt,t),rt.init(ft),St=new f0(W,rt,ft),st=new h0(W,rt,ft),Ct=new Op(W),wt=new jm,I=new u0(W,rt,st,wt,ft,St,Ct),C=new Pp(x),$=new Dp(x),it=new Wu(W,ft),kt=new Tp(W,rt,it,ft),nt=new Np(W,it,Ct,kt),ct=new Hp(W,nt,it,Ct),$t=new kp(W,ft,I),Gt=new Cp(wt),Mt=new Km(x,C,$,rt,ft,kt,Gt),gt=new p0(x,wt),bt=new t0,It=new a0(rt,ft),jt=new Ep(x,C,$,st,ct,d,l),at=new c0(x,ct,ft),Kt=new m0(W,Ct,ft,st),Ft=new Ap(W,rt,Ct,ft),At=new Fp(W,rt,Ct,ft),Ct.programs=Mt.programs,x.capabilities=ft,x.extensions=rt,x.properties=wt,x.renderLists=bt,x.shadowMap=at,x.state=st,x.info=Ct}fe();let Xt=new eo(x,W);this.xr=Xt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let D=rt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=rt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(D){D!==void 0&&(O=D,this.setSize(L,F,!1))},this.getSize=function(D){return D.set(L,F)},this.setSize=function(D,q,j=!0){if(Xt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=D,F=q,e.width=Math.floor(D*O),e.height=Math.floor(q*O),j===!0&&(e.style.width=D+"px",e.style.height=q+"px"),this.setViewport(0,0,D,q)},this.getDrawingBufferSize=function(D){return D.set(L*O,F*O).floor()},this.setDrawingBufferSize=function(D,q,j){L=D,F=q,O=j,e.width=Math.floor(D*j),e.height=Math.floor(q*j),this.setViewport(0,0,D,q)},this.getCurrentViewport=function(D){return D.copy(y)},this.getViewport=function(D){return D.copy(N)},this.setViewport=function(D,q,j,Q){D.isVector4?N.set(D.x,D.y,D.z,D.w):N.set(D,q,j,Q),st.viewport(y.copy(N).multiplyScalar(O).floor())},this.getScissor=function(D){return D.copy(B)},this.setScissor=function(D,q,j,Q){D.isVector4?B.set(D.x,D.y,D.z,D.w):B.set(D,q,j,Q),st.scissor(E.copy(B).multiplyScalar(O).floor())},this.getScissorTest=function(){return Z},this.setScissorTest=function(D){st.setScissorTest(Z=D)},this.setOpaqueSort=function(D){H=D},this.setTransparentSort=function(D){V=D},this.getClearColor=function(D){return D.copy(jt.getClearColor())},this.setClearColor=function(){jt.setClearColor.apply(jt,arguments)},this.getClearAlpha=function(){return jt.getClearAlpha()},this.setClearAlpha=function(){jt.setClearAlpha.apply(jt,arguments)},this.clear=function(D=!0,q=!0,j=!0){let Q=0;if(D){let K=!1;if(w!==null){let yt=w.texture.format;K=yt===Dc||yt===Ic||yt===Lc}if(K){let yt=w.texture.type,Tt=yt===Bn||yt===Un||yt===So||yt===ti||yt===Cc||yt===Pc,Lt=jt.getClearColor(),Nt=jt.getClearAlpha(),Wt=Lt.r,Ot=Lt.g,zt=Lt.b;Tt?(f[0]=Wt,f[1]=Ot,f[2]=zt,f[3]=Nt,W.clearBufferuiv(W.COLOR,0,f)):(M[0]=Wt,M[1]=Ot,M[2]=zt,M[3]=Nt,W.clearBufferiv(W.COLOR,0,M))}else Q|=W.COLOR_BUFFER_BIT}q&&(Q|=W.DEPTH_BUFFER_BIT),j&&(Q|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",z,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),bt.dispose(),It.dispose(),wt.dispose(),C.dispose(),$.dispose(),ct.dispose(),kt.dispose(),Kt.dispose(),Mt.dispose(),Xt.dispose(),Xt.removeEventListener("sessionstart",Le),Xt.removeEventListener("sessionend",ie),X&&(X.dispose(),X=null),Ie.stop()};function dt(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function z(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let D=Ct.autoReset,q=at.enabled,j=at.autoUpdate,Q=at.needsUpdate,K=at.type;fe(),Ct.autoReset=D,at.enabled=q,at.autoUpdate=j,at.needsUpdate=Q,at.type=K}function xt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function _t(D){let q=D.target;q.removeEventListener("dispose",_t),Dt(q)}function Dt(D){Pt(D),wt.remove(D)}function Pt(D){let q=wt.get(D).programs;q!==void 0&&(q.forEach(function(j){Mt.releaseProgram(j)}),D.isShaderMaterial&&Mt.releaseShaderCache(D))}this.renderBufferDirect=function(D,q,j,Q,K,yt){q===null&&(q=ut);let Tt=K.isMesh&&K.matrixWorld.determinant()<0,Lt=ph(D,q,j,Q,K);st.setMaterial(Q,Tt);let Nt=j.index,Wt=1;if(Q.wireframe===!0){if(Nt=nt.getWireframeAttribute(j),Nt===void 0)return;Wt=2}let Ot=j.drawRange,zt=j.attributes.position,pe=Ot.start*Wt,He=(Ot.start+Ot.count)*Wt;yt!==null&&(pe=Math.max(pe,yt.start*Wt),He=Math.min(He,(yt.start+yt.count)*Wt)),Nt!==null?(pe=Math.max(pe,0),He=Math.min(He,Nt.count)):zt!=null&&(pe=Math.max(pe,0),He=Math.min(He,zt.count));let be=He-pe;if(be<0||be===1/0)return;kt.setup(K,Q,Lt,j,Nt);let un,he=Ft;if(Nt!==null&&(un=it.get(Nt),he=At,he.setIndex(un)),K.isMesh)Q.wireframe===!0?(st.setLineWidth(Q.wireframeLinewidth*lt()),he.setMode(W.LINES)):he.setMode(W.TRIANGLES);else if(K.isLine){let qt=Q.linewidth;qt===void 0&&(qt=1),st.setLineWidth(qt*lt()),K.isLineSegments?he.setMode(W.LINES):K.isLineLoop?he.setMode(W.LINE_LOOP):he.setMode(W.LINE_STRIP)}else K.isPoints?he.setMode(W.POINTS):K.isSprite&&he.setMode(W.TRIANGLES);if(K.isBatchedMesh)he.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else if(K.isInstancedMesh)he.renderInstances(pe,be,K.count);else if(j.isInstancedBufferGeometry){let qt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,jr=Math.min(j.instanceCount,qt);he.renderInstances(pe,be,jr)}else he.render(pe,be)};function ee(D,q,j){D.transparent===!0&&D.side===Fe&&D.forceSinglePass===!1?(D.side=Ce,D.needsUpdate=!0,Ps(D,q,j),D.side=kn,D.needsUpdate=!0,Ps(D,q,j),D.side=Fe):Ps(D,q,j)}this.compile=function(D,q,j=null){j===null&&(j=D),m=It.get(j),m.init(),b.push(m),j.traverseVisible(function(K){K.isLight&&K.layers.test(q.layers)&&(m.pushLight(K),K.castShadow&&m.pushShadow(K))}),D!==j&&D.traverseVisible(function(K){K.isLight&&K.layers.test(q.layers)&&(m.pushLight(K),K.castShadow&&m.pushShadow(K))}),m.setupLights(x._useLegacyLights);let Q=new Set;return D.traverse(function(K){let yt=K.material;if(yt)if(Array.isArray(yt))for(let Tt=0;Tt<yt.length;Tt++){let Lt=yt[Tt];ee(Lt,j,K),Q.add(Lt)}else ee(yt,j,K),Q.add(yt)}),b.pop(),m=null,Q},this.compileAsync=function(D,q,j=null){let Q=this.compile(D,q,j);return new Promise(K=>{function yt(){if(Q.forEach(function(Tt){wt.get(Tt).currentProgram.isReady()&&Q.delete(Tt)}),Q.size===0){K(D);return}setTimeout(yt,10)}rt.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let ne=null;function Me(D){ne&&ne(D)}function Le(){Ie.stop()}function ie(){Ie.start()}let Ie=new Vc;Ie.setAnimationLoop(Me),typeof self<"u"&&Ie.setContext(self),this.setAnimationLoop=function(D){ne=D,Xt.setAnimationLoop(D),D===null?Ie.stop():Ie.start()},Xt.addEventListener("sessionstart",Le),Xt.addEventListener("sessionend",ie),this.render=function(D,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Xt.enabled===!0&&Xt.isPresenting===!0&&(Xt.cameraAutoUpdate===!0&&Xt.updateCamera(q),q=Xt.getCamera()),D.isScene===!0&&D.onBeforeRender(x,D,q,w),m=It.get(D,b.length),m.init(),b.push(m),tt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),k.setFromProjectionMatrix(tt),Y=this.localClippingEnabled,J=Gt.init(this.clippingPlanes,Y),_=bt.get(D,p.length),_.init(),p.push(_),ln(D,q,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(H,V),this.info.render.frame++,J===!0&&Gt.beginShadows();let j=m.state.shadowsArray;if(at.render(j,D,q),J===!0&&Gt.endShadows(),this.info.autoReset===!0&&this.info.reset(),jt.render(_,D),m.setupLights(x._useLegacyLights),q.isArrayCamera){let Q=q.cameras;for(let K=0,yt=Q.length;K<yt;K++){let Tt=Q[K];No(_,D,Tt,Tt.viewport)}}else No(_,D,q);w!==null&&(I.updateMultisampleRenderTarget(w),I.updateRenderTargetMipmap(w)),D.isScene===!0&&D.onAfterRender(x,D,q),kt.resetDefaultState(),T=-1,g=null,b.pop(),b.length>0?m=b[b.length-1]:m=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function ln(D,q,j,Q){if(D.visible===!1)return;if(D.layers.test(q.layers)){if(D.isGroup)j=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(q);else if(D.isLight)m.pushLight(D),D.castShadow&&m.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||k.intersectsSprite(D)){Q&&ot.setFromMatrixPosition(D.matrixWorld).applyMatrix4(tt);let Tt=ct.update(D),Lt=D.material;Lt.visible&&_.push(D,Tt,Lt,j,ot.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||k.intersectsObject(D))){let Tt=ct.update(D),Lt=D.material;if(Q&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),ot.copy(D.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),ot.copy(Tt.boundingSphere.center)),ot.applyMatrix4(D.matrixWorld).applyMatrix4(tt)),Array.isArray(Lt)){let Nt=Tt.groups;for(let Wt=0,Ot=Nt.length;Wt<Ot;Wt++){let zt=Nt[Wt],pe=Lt[zt.materialIndex];pe&&pe.visible&&_.push(D,Tt,pe,j,ot.z,zt)}}else Lt.visible&&_.push(D,Tt,Lt,j,ot.z,null)}}let yt=D.children;for(let Tt=0,Lt=yt.length;Tt<Lt;Tt++)ln(yt[Tt],q,j,Q)}function No(D,q,j,Q){let K=D.opaque,yt=D.transmissive,Tt=D.transparent;m.setupLightsView(j),J===!0&&Gt.setGlobalState(x.clippingPlanes,j),yt.length>0&&dh(K,yt,q,j),Q&&st.viewport(y.copy(Q)),K.length>0&&Cs(K,q,j),yt.length>0&&Cs(yt,q,j),Tt.length>0&&Cs(Tt,q,j),st.buffers.depth.setTest(!0),st.buffers.depth.setMask(!0),st.buffers.color.setMask(!0),st.setPolygonOffset(!1)}function dh(D,q,j,Q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;let yt=ft.isWebGL2;X===null&&(X=new Sn(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")?Hn:Bn,minFilter:os,samples:yt?4:0})),x.getDrawingBufferSize(et),yt?X.setSize(et.x,et.y):X.setSize(Ga(et.x),Ga(et.y));let Tt=x.getRenderTarget();x.setRenderTarget(X),x.getClearColor(U),P=x.getClearAlpha(),P<1&&x.setClearColor(16777215,.5),x.clear();let Lt=x.toneMapping;x.toneMapping=zn,Cs(D,j,Q),I.updateMultisampleRenderTarget(X),I.updateRenderTargetMipmap(X);let Nt=!1;for(let Wt=0,Ot=q.length;Wt<Ot;Wt++){let zt=q[Wt],pe=zt.object,He=zt.geometry,be=zt.material,un=zt.group;if(be.side===Fe&&pe.layers.test(Q.layers)){let he=be.side;be.side=Ce,be.needsUpdate=!0,Fo(pe,j,Q,He,be,un),be.side=he,be.needsUpdate=!0,Nt=!0}}Nt===!0&&(I.updateMultisampleRenderTarget(X),I.updateRenderTargetMipmap(X)),x.setRenderTarget(Tt),x.setClearColor(U,P),x.toneMapping=Lt}function Cs(D,q,j){let Q=q.isScene===!0?q.overrideMaterial:null;for(let K=0,yt=D.length;K<yt;K++){let Tt=D[K],Lt=Tt.object,Nt=Tt.geometry,Wt=Q===null?Tt.material:Q,Ot=Tt.group;Lt.layers.test(j.layers)&&Fo(Lt,q,j,Nt,Wt,Ot)}}function Fo(D,q,j,Q,K,yt){D.onBeforeRender(x,q,j,Q,K,yt),D.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),K.onBeforeRender(x,q,j,Q,D,yt),K.transparent===!0&&K.side===Fe&&K.forceSinglePass===!1?(K.side=Ce,K.needsUpdate=!0,x.renderBufferDirect(j,q,Q,K,D,yt),K.side=kn,K.needsUpdate=!0,x.renderBufferDirect(j,q,Q,K,D,yt),K.side=Fe):x.renderBufferDirect(j,q,Q,K,D,yt),D.onAfterRender(x,q,j,Q,K,yt)}function Ps(D,q,j){q.isScene!==!0&&(q=ut);let Q=wt.get(D),K=m.state.lights,yt=m.state.shadowsArray,Tt=K.state.version,Lt=Mt.getParameters(D,K.state,yt,q,j),Nt=Mt.getProgramCacheKey(Lt),Wt=Q.programs;Q.environment=D.isMeshStandardMaterial?q.environment:null,Q.fog=q.fog,Q.envMap=(D.isMeshStandardMaterial?$:C).get(D.envMap||Q.environment),Wt===void 0&&(D.addEventListener("dispose",_t),Wt=new Map,Q.programs=Wt);let Ot=Wt.get(Nt);if(Ot!==void 0){if(Q.currentProgram===Ot&&Q.lightsStateVersion===Tt)return zo(D,Lt),Ot}else Lt.uniforms=Mt.getUniforms(D),D.onBuild(j,Lt,x),D.onBeforeCompile(Lt,x),Ot=Mt.acquireProgram(Lt,Nt),Wt.set(Nt,Ot),Q.uniforms=Lt.uniforms;let zt=Q.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(zt.clippingPlanes=Gt.uniform),zo(D,Lt),Q.needsLights=gh(D),Q.lightsStateVersion=Tt,Q.needsLights&&(zt.ambientLightColor.value=K.state.ambient,zt.lightProbe.value=K.state.probe,zt.directionalLights.value=K.state.directional,zt.directionalLightShadows.value=K.state.directionalShadow,zt.spotLights.value=K.state.spot,zt.spotLightShadows.value=K.state.spotShadow,zt.rectAreaLights.value=K.state.rectArea,zt.ltc_1.value=K.state.rectAreaLTC1,zt.ltc_2.value=K.state.rectAreaLTC2,zt.pointLights.value=K.state.point,zt.pointLightShadows.value=K.state.pointShadow,zt.hemisphereLights.value=K.state.hemi,zt.directionalShadowMap.value=K.state.directionalShadowMap,zt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,zt.spotShadowMap.value=K.state.spotShadowMap,zt.spotLightMatrix.value=K.state.spotLightMatrix,zt.spotLightMap.value=K.state.spotLightMap,zt.pointShadowMap.value=K.state.pointShadowMap,zt.pointShadowMatrix.value=K.state.pointShadowMatrix),Q.currentProgram=Ot,Q.uniformsList=null,Ot}function Oo(D){if(D.uniformsList===null){let q=D.currentProgram.getUniforms();D.uniformsList=Oi.seqWithValue(q.seq,D.uniforms)}return D.uniformsList}function zo(D,q){let j=wt.get(D);j.outputColorSpace=q.outputColorSpace,j.batching=q.batching,j.instancing=q.instancing,j.instancingColor=q.instancingColor,j.skinning=q.skinning,j.morphTargets=q.morphTargets,j.morphNormals=q.morphNormals,j.morphColors=q.morphColors,j.morphTargetsCount=q.morphTargetsCount,j.numClippingPlanes=q.numClippingPlanes,j.numIntersection=q.numClipIntersection,j.vertexAlphas=q.vertexAlphas,j.vertexTangents=q.vertexTangents,j.toneMapping=q.toneMapping}function ph(D,q,j,Q,K){q.isScene!==!0&&(q=ut),I.resetTextureUnits();let yt=q.fog,Tt=Q.isMeshStandardMaterial?q.environment:null,Lt=w===null?x.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:bn,Nt=(Q.isMeshStandardMaterial?$:C).get(Q.envMap||Tt),Wt=Q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Ot=!!j.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),zt=!!j.morphAttributes.position,pe=!!j.morphAttributes.normal,He=!!j.morphAttributes.color,be=zn;Q.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(be=x.toneMapping);let un=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,he=un!==void 0?un.length:0,qt=wt.get(Q),jr=m.state.lights;if(J===!0&&(Y===!0||D!==g)){let $e=D===g&&Q.id===T;Gt.setState(Q,D,$e)}let de=!1;Q.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==jr.state.version||qt.outputColorSpace!==Lt||K.isBatchedMesh&&qt.batching===!1||!K.isBatchedMesh&&qt.batching===!0||K.isInstancedMesh&&qt.instancing===!1||!K.isInstancedMesh&&qt.instancing===!0||K.isSkinnedMesh&&qt.skinning===!1||!K.isSkinnedMesh&&qt.skinning===!0||K.isInstancedMesh&&qt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&qt.instancingColor===!1&&K.instanceColor!==null||qt.envMap!==Nt||Q.fog===!0&&qt.fog!==yt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==Gt.numPlanes||qt.numIntersection!==Gt.numIntersection)||qt.vertexAlphas!==Wt||qt.vertexTangents!==Ot||qt.morphTargets!==zt||qt.morphNormals!==pe||qt.morphColors!==He||qt.toneMapping!==be||ft.isWebGL2===!0&&qt.morphTargetsCount!==he)&&(de=!0):(de=!0,qt.__version=Q.version);let Xn=qt.currentProgram;de===!0&&(Xn=Ps(Q,q,K));let Bo=!1,$i=!1,Qr=!1,Te=Xn.getUniforms(),qn=qt.uniforms;if(st.useProgram(Xn.program)&&(Bo=!0,$i=!0,Qr=!0),Q.id!==T&&(T=Q.id,$i=!0),Bo||g!==D){Te.setValue(W,"projectionMatrix",D.projectionMatrix),Te.setValue(W,"viewMatrix",D.matrixWorldInverse);let $e=Te.map.cameraPosition;$e!==void 0&&$e.setValue(W,ot.setFromMatrixPosition(D.matrixWorld)),ft.logarithmicDepthBuffer&&Te.setValue(W,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Te.setValue(W,"isOrthographic",D.isOrthographicCamera===!0),g!==D&&(g=D,$i=!0,Qr=!0)}if(K.isSkinnedMesh){Te.setOptional(W,K,"bindMatrix"),Te.setOptional(W,K,"bindMatrixInverse");let $e=K.skeleton;$e&&(ft.floatVertexTextures?($e.boneTexture===null&&$e.computeBoneTexture(),Te.setValue(W,"boneTexture",$e.boneTexture,I)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}K.isBatchedMesh&&(Te.setOptional(W,K,"batchingTexture"),Te.setValue(W,"batchingTexture",K._matricesTexture,I));let ta=j.morphAttributes;if((ta.position!==void 0||ta.normal!==void 0||ta.color!==void 0&&ft.isWebGL2===!0)&&$t.update(K,j,Xn),($i||qt.receiveShadow!==K.receiveShadow)&&(qt.receiveShadow=K.receiveShadow,Te.setValue(W,"receiveShadow",K.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(qn.envMap.value=Nt,qn.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),$i&&(Te.setValue(W,"toneMappingExposure",x.toneMappingExposure),qt.needsLights&&mh(qn,Qr),yt&&Q.fog===!0&&gt.refreshFogUniforms(qn,yt),gt.refreshMaterialUniforms(qn,Q,O,F,X),Oi.upload(W,Oo(qt),qn,I)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Oi.upload(W,Oo(qt),qn,I),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Te.setValue(W,"center",K.center),Te.setValue(W,"modelViewMatrix",K.modelViewMatrix),Te.setValue(W,"normalMatrix",K.normalMatrix),Te.setValue(W,"modelMatrix",K.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let $e=Q.uniformsGroups;for(let ea=0,xh=$e.length;ea<xh;ea++)if(ft.isWebGL2){let ko=$e[ea];Kt.update(ko,Xn),Kt.bind(ko,Xn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Xn}function mh(D,q){D.ambientLightColor.needsUpdate=q,D.lightProbe.needsUpdate=q,D.directionalLights.needsUpdate=q,D.directionalLightShadows.needsUpdate=q,D.pointLights.needsUpdate=q,D.pointLightShadows.needsUpdate=q,D.spotLights.needsUpdate=q,D.spotLightShadows.needsUpdate=q,D.rectAreaLights.needsUpdate=q,D.hemisphereLights.needsUpdate=q}function gh(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(D,q,j){wt.get(D.texture).__webglTexture=q,wt.get(D.depthTexture).__webglTexture=j;let Q=wt.get(D);Q.__hasExternalTextures=!0,Q.__hasExternalTextures&&(Q.__autoAllocateDepthBuffer=j===void 0,Q.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(D,q){let j=wt.get(D);j.__webglFramebuffer=q,j.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(D,q=0,j=0){w=D,A=q,S=j;let Q=!0,K=null,yt=!1,Tt=!1;if(D){let Nt=wt.get(D);Nt.__useDefaultFramebuffer!==void 0?(st.bindFramebuffer(W.FRAMEBUFFER,null),Q=!1):Nt.__webglFramebuffer===void 0?I.setupRenderTarget(D):Nt.__hasExternalTextures&&I.rebindTextures(D,wt.get(D.texture).__webglTexture,wt.get(D.depthTexture).__webglTexture);let Wt=D.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Tt=!0);let Ot=wt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Ot[q])?K=Ot[q][j]:K=Ot[q],yt=!0):ft.isWebGL2&&D.samples>0&&I.useMultisampledRTT(D)===!1?K=wt.get(D).__webglMultisampledFramebuffer:Array.isArray(Ot)?K=Ot[j]:K=Ot,y.copy(D.viewport),E.copy(D.scissor),R=D.scissorTest}else y.copy(N).multiplyScalar(O).floor(),E.copy(B).multiplyScalar(O).floor(),R=Z;if(st.bindFramebuffer(W.FRAMEBUFFER,K)&&ft.drawBuffers&&Q&&st.drawBuffers(D,K),st.viewport(y),st.scissor(E),st.setScissorTest(R),yt){let Nt=wt.get(D.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+q,Nt.__webglTexture,j)}else if(Tt){let Nt=wt.get(D.texture),Wt=q||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,Nt.__webglTexture,j||0,Wt)}T=-1},this.readRenderTargetPixels=function(D,q,j,Q,K,yt,Tt){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=wt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Tt!==void 0&&(Lt=Lt[Tt]),Lt){st.bindFramebuffer(W.FRAMEBUFFER,Lt);try{let Nt=D.texture,Wt=Nt.format,Ot=Nt.type;if(Wt!==We&&St.convert(Wt)!==W.getParameter(W.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let zt=Ot===Hn&&(rt.has("EXT_color_buffer_half_float")||ft.isWebGL2&&rt.has("EXT_color_buffer_float"));if(Ot!==Bn&&St.convert(Ot)!==W.getParameter(W.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ot===Nn&&(ft.isWebGL2||rt.has("OES_texture_float")||rt.has("WEBGL_color_buffer_float")))&&!zt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=D.width-Q&&j>=0&&j<=D.height-K&&W.readPixels(q,j,Q,K,St.convert(Wt),St.convert(Ot),yt)}finally{let Nt=w!==null?wt.get(w).__webglFramebuffer:null;st.bindFramebuffer(W.FRAMEBUFFER,Nt)}}},this.copyFramebufferToTexture=function(D,q,j=0){let Q=Math.pow(2,-j),K=Math.floor(q.image.width*Q),yt=Math.floor(q.image.height*Q);I.setTexture2D(q,0),W.copyTexSubImage2D(W.TEXTURE_2D,j,0,0,D.x,D.y,K,yt),st.unbindTexture()},this.copyTextureToTexture=function(D,q,j,Q=0){let K=q.image.width,yt=q.image.height,Tt=St.convert(j.format),Lt=St.convert(j.type);I.setTexture2D(j,0),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,j.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,j.unpackAlignment),q.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Q,D.x,D.y,K,yt,Tt,Lt,q.image.data):q.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Q,D.x,D.y,q.mipmaps[0].width,q.mipmaps[0].height,Tt,q.mipmaps[0].data):W.texSubImage2D(W.TEXTURE_2D,Q,D.x,D.y,Tt,Lt,q.image),Q===0&&j.generateMipmaps&&W.generateMipmap(W.TEXTURE_2D),st.unbindTexture()},this.copyTextureToTexture3D=function(D,q,j,Q,K=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let yt=D.max.x-D.min.x+1,Tt=D.max.y-D.min.y+1,Lt=D.max.z-D.min.z+1,Nt=St.convert(Q.format),Wt=St.convert(Q.type),Ot;if(Q.isData3DTexture)I.setTexture3D(Q,0),Ot=W.TEXTURE_3D;else if(Q.isDataArrayTexture||Q.isCompressedArrayTexture)I.setTexture2DArray(Q,0),Ot=W.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,Q.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,Q.unpackAlignment);let zt=W.getParameter(W.UNPACK_ROW_LENGTH),pe=W.getParameter(W.UNPACK_IMAGE_HEIGHT),He=W.getParameter(W.UNPACK_SKIP_PIXELS),be=W.getParameter(W.UNPACK_SKIP_ROWS),un=W.getParameter(W.UNPACK_SKIP_IMAGES),he=j.isCompressedTexture?j.mipmaps[K]:j.image;W.pixelStorei(W.UNPACK_ROW_LENGTH,he.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,he.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,D.min.x),W.pixelStorei(W.UNPACK_SKIP_ROWS,D.min.y),W.pixelStorei(W.UNPACK_SKIP_IMAGES,D.min.z),j.isDataTexture||j.isData3DTexture?W.texSubImage3D(Ot,K,q.x,q.y,q.z,yt,Tt,Lt,Nt,Wt,he.data):j.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),W.compressedTexSubImage3D(Ot,K,q.x,q.y,q.z,yt,Tt,Lt,Nt,he.data)):W.texSubImage3D(Ot,K,q.x,q.y,q.z,yt,Tt,Lt,Nt,Wt,he),W.pixelStorei(W.UNPACK_ROW_LENGTH,zt),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,pe),W.pixelStorei(W.UNPACK_SKIP_PIXELS,He),W.pixelStorei(W.UNPACK_SKIP_ROWS,be),W.pixelStorei(W.UNPACK_SKIP_IMAGES,un),K===0&&Q.generateMipmaps&&W.generateMipmap(Ot),st.unbindTexture()},this.initTexture=function(D){D.isCubeTexture?I.setTextureCube(D,0):D.isData3DTexture?I.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?I.setTexture2DArray(D,0):I.setTexture2D(D,0),st.unbindTexture()},this.resetState=function(){A=0,S=0,w=null,st.reset(),kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===wo?"display-p3":"srgb",e.unpackColorSpace=Qt.workingColorSpace===Or?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===me?ni:Nc}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===ni?me:bn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},no=class extends fs{};no.prototype.isWebGL1Renderer=!0;var Ar=class extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var Rr=class extends qe{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ee,h=Ee,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cr=class extends Xe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Pi=new le,xc=new le,sr=[],_c=new wn,g0=new le,is=new _e,ss=new si,ds=class extends _e{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Cr(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,g0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Pi),_c.copy(t.boundingBox).applyMatrix4(Pi),this.boundingBox.union(_c)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new si),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Pi),ss.copy(t.boundingSphere).applyMatrix4(Pi),this.boundingSphere.union(ss)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(is.geometry=this.geometry,is.material=this.material,is.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ss.copy(this.boundingSphere),ss.applyMatrix4(n),t.ray.intersectsSphere(ss)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Pi),xc.multiplyMatrices(n,Pi),is.matrixWorld=xc,is.raycast(t,sr);for(let o=0,a=sr.length;o<a;o++){let l=sr[o];l.instanceId=r,l.object=this,e.push(l)}sr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Cr(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Gi=class extends qe{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pr=class i extends Ye{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new G,h=new Bt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(a,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ps=class i extends Ye{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],M=0,_=[],m=n/2,p=0;b(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(d,3)),this.setAttribute("uv",new re(f,2));function b(){let v=new G,A=new G,S=0,w=(e-t)/n;for(let T=0;T<=r;T++){let g=[],y=T/r,E=y*(e-t)+t;for(let R=0;R<=s;R++){let U=R/s,P=U*l+a,L=Math.sin(P),F=Math.cos(P);A.x=E*L,A.y=-y*n+m,A.z=E*F,u.push(A.x,A.y,A.z),v.set(L,w,F).normalize(),d.push(v.x,v.y,v.z),f.push(U,1-y),g.push(M++)}_.push(g)}for(let T=0;T<s;T++)for(let g=0;g<r;g++){let y=_[g][T],E=_[g+1][T],R=_[g+1][T+1],U=_[g][T+1];h.push(y,E,U),h.push(E,R,U),S+=6}c.addGroup(p,S,0),p+=S}function x(v){let A=M,S=new Bt,w=new G,T=0,g=v===!0?t:e,y=v===!0?1:-1;for(let R=1;R<=s;R++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),M++;let E=M;for(let R=0;R<=s;R++){let P=R/s*l+a,L=Math.cos(P),F=Math.sin(P);w.x=g*F,w.y=m*y,w.z=g*L,u.push(w.x,w.y,w.z),d.push(0,y,0),S.x=L*.5+.5,S.y=F*.5*y+.5,f.push(S.x,S.y),M++}for(let R=0;R<s;R++){let U=A+R,P=E+R;v===!0?h.push(P,P+1,U):h.push(P+1,P,U),T+=3}c.addGroup(p,T,v===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var io=class i extends Ye{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let x=new G,v=new G,A=new G;for(let S=0;S<e.length;S+=3)f(e[S+0],x),f(e[S+1],v),f(e[S+2],A),l(x,v,A,b)}function l(b,x,v,A){let S=A+1,w=[];for(let T=0;T<=S;T++){w[T]=[];let g=b.clone().lerp(v,T/S),y=x.clone().lerp(v,T/S),E=S-T;for(let R=0;R<=E;R++)R===0&&T===S?w[T][R]=g:w[T][R]=g.clone().lerp(y,R/E)}for(let T=0;T<S;T++)for(let g=0;g<2*(S-T)-1;g++){let y=Math.floor(g/2);g%2===0?(d(w[T][y+1]),d(w[T+1][y]),d(w[T][y])):(d(w[T][y+1]),d(w[T+1][y+1]),d(w[T+1][y]))}}function c(b){let x=new G;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(b),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function h(){let b=new G;for(let x=0;x<r.length;x+=3){b.x=r[x+0],b.y=r[x+1],b.z=r[x+2];let v=m(b)/2/Math.PI+.5,A=p(b)/Math.PI+.5;o.push(v,1-A)}M(),u()}function u(){for(let b=0;b<o.length;b+=6){let x=o[b+0],v=o[b+2],A=o[b+4],S=Math.max(x,v,A),w=Math.min(x,v,A);S>.9&&w<.1&&(x<.2&&(o[b+0]+=1),v<.2&&(o[b+2]+=1),A<.2&&(o[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function f(b,x){let v=b*3;x.x=t[v+0],x.y=t[v+1],x.z=t[v+2]}function M(){let b=new G,x=new G,v=new G,A=new G,S=new Bt,w=new Bt,T=new Bt;for(let g=0,y=0;g<r.length;g+=9,y+=6){b.set(r[g+0],r[g+1],r[g+2]),x.set(r[g+3],r[g+4],r[g+5]),v.set(r[g+6],r[g+7],r[g+8]),S.set(o[y+0],o[y+1]),w.set(o[y+2],o[y+3]),T.set(o[y+4],o[y+5]),A.copy(b).add(x).add(v).divideScalar(3);let E=m(A);_(S,y+0,b,E),_(w,y+2,x,E),_(T,y+4,v,E)}}function _(b,x,v,A){A<0&&b.x===1&&(o[x]=b.x-1),v.x===0&&v.z===0&&(o[x]=A/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var x0={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Zc(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(n&&(r=b0(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let M=e;M<s;M+=e)u=i[M],d=i[M+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return ms(r,o,e,a,l,f,0),o}};function Zc(i,t,e,n,s){let r,o;if(s===D0(i,t,e,n)>0)for(r=t;r<e;r+=n)o=yc(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=yc(r,i[r],i[r+1],o);return o&&Br(o,o.next)&&(xs(o),o=o.next),o}function li(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Br(e,e.next)||ue(e.prev,e,e.next)===0)){if(xs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ms(i,t,e,n,s,r,o){if(!i)return;!o&&r&&A0(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?y0(i,n,s,r):_0(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),xs(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=v0(li(i),t,e),ms(i,t,e,n,s,r,2)):o===2&&M0(i,t,e,n,s,r):ms(li(i),t,e,n,s,r,1);break}}}function _0(i){let t=i.prev,e=i,n=i.next;if(ue(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,M=n.next;for(;M!==t;){if(M.x>=h&&M.x<=d&&M.y>=u&&M.y<=f&&Ui(s,a,r,l,o,c,M.x,M.y)&&ue(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function y0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(ue(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,M=h<u?h<d?h:d:u<d?u:d,_=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=so(f,M,t,e,n),b=so(_,m,t,e,n),x=i.prevZ,v=i.nextZ;for(;x&&x.z>=p&&v&&v.z<=b;){if(x.x>=f&&x.x<=_&&x.y>=M&&x.y<=m&&x!==s&&x!==o&&Ui(a,h,l,u,c,d,x.x,x.y)&&ue(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=f&&v.x<=_&&v.y>=M&&v.y<=m&&v!==s&&v!==o&&Ui(a,h,l,u,c,d,v.x,v.y)&&ue(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=_&&x.y>=M&&x.y<=m&&x!==s&&x!==o&&Ui(a,h,l,u,c,d,x.x,x.y)&&ue(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=b;){if(v.x>=f&&v.x<=_&&v.y>=M&&v.y<=m&&v!==s&&v!==o&&Ui(a,h,l,u,c,d,v.x,v.y)&&ue(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function v0(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Br(s,r)&&$c(s,n,n.next,r)&&gs(s,r)&&gs(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),xs(n),xs(n.next),n=i=r),n=n.next}while(n!==i);return li(n)}function M0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&P0(o,a)){let l=Jc(o,a);o=li(o,o.next),l=li(l,l.next),ms(o,t,e,n,s,r,0),ms(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function b0(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Zc(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(C0(c));for(s.sort(S0),r=0;r<s.length;r++)e=w0(s[r],e);return e}function S0(i,t){return i.x-t.x}function w0(i,t){let e=E0(i,t);if(!e)return t;let n=Jc(e,i);return li(n,n.next),li(e,e.next)}function E0(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Ui(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),gs(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&T0(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function T0(i,t){return ue(i.prev,i,t.prev)<0&&ue(t.next,i,i.next)<0}function A0(i,t,e,n){let s=i;do s.z===0&&(s.z=so(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,R0(s)}function R0(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function so(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function C0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ui(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function P0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!L0(i,t)&&(gs(i,t)&&gs(t,i)&&I0(i,t)&&(ue(i.prev,i,t.prev)||ue(i,t.prev,t))||Br(i,t)&&ue(i.prev,i,i.next)>0&&ue(t.prev,t,t.next)>0)}function ue(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Br(i,t){return i.x===t.x&&i.y===t.y}function $c(i,t,e,n){let s=ar(ue(i,t,e)),r=ar(ue(i,t,n)),o=ar(ue(e,n,i)),a=ar(ue(e,n,t));return!!(s!==r&&o!==a||s===0&&rr(i,e,t)||r===0&&rr(i,n,t)||o===0&&rr(e,i,n)||a===0&&rr(e,t,n))}function rr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ar(i){return i>0?1:i<0?-1:0}function L0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&$c(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function gs(i,t){return ue(i.prev,i,i.next)<0?ue(i,t,i.next)>=0&&ue(i,i.prev,t)>=0:ue(i,t,i.prev)<0||ue(i,i.next,t)<0}function I0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Jc(i,t){let e=new ro(i.i,i.x,i.y),n=new ro(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function yc(i,t,e,n){let s=new ro(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function xs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ro(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function D0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Lr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];vc(t),Mc(n,t);let o=t.length;e.forEach(vc);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Mc(n,e[l]);let a=x0.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function vc(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Mc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ir=class i extends io{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Dr=class i extends Ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new G,d=new G,f=[],M=[],_=[],m=[];for(let p=0;p<=n;p++){let b=[],x=p/n,v=0;p===0&&o===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let A=0;A<=e;A++){let S=A/e;u.x=-t*Math.cos(s+S*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(s+S*r)*Math.sin(o+x*a),M.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(S+v,1-x),b.push(c++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){let x=h[p][b+1],v=h[p][b],A=h[p+1][b],S=h[p+1][b+1];(p!==0||o>0)&&f.push(x,v,S),(p!==n-1||l<Math.PI)&&f.push(v,A,S)}this.setIndex(f),this.setAttribute("position",new re(M,3)),this.setAttribute("normal",new re(_,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var _s=class extends ri{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fc,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function or(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function U0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Wi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ao=class extends Wi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Al,endingEnd:Al}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Rl:r=t,a=2*e-n;break;case Cl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Rl:o=t,l=2*n-e;break;case Cl:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,M=(n-e)/(s-e),_=M*M,m=_*M,p=-d*m+2*d*_-d*M,b=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*M+1,x=(-1-f)*m+(1.5+f)*_+.5*M,v=f*m-f*_;for(let A=0;A!==a;++A)r[A]=p*o[h+A]+b*o[c+A]+x*o[l+A]+v*o[u+A];return r}},oo=class extends Wi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},lo=class extends Wi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},an=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=or(e,this.TimeBufferType),this.values=or(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:or(t.times,Array),values:or(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new lo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ao(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case cr:e=this.InterpolantFactoryMethodDiscrete;break;case hr:e=this.InterpolantFactoryMethodLinear;break;case ha:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cr;case this.InterpolantFactoryMethodLinear:return hr;case this.InterpolantFactoryMethodSmooth:return ha}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&U0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ha,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let M=0;M!==n;++M){let _=e[u+M];if(_!==e[d+M]||_!==e[f+M]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};an.prototype.TimeBufferType=Float32Array;an.prototype.ValueBufferType=Float32Array;an.prototype.DefaultInterpolation=hr;var ci=class extends an{};ci.prototype.ValueTypeName="bool";ci.prototype.ValueBufferType=Array;ci.prototype.DefaultInterpolation=cr;ci.prototype.InterpolantFactoryMethodLinear=void 0;ci.prototype.InterpolantFactoryMethodSmooth=void 0;var co=class extends an{};co.prototype.ValueTypeName="color";var ho=class extends an{};ho.prototype.ValueTypeName="number";var uo=class extends Wi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)hn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ys=class extends an{InterpolantFactoryMethodLinear(t){return new uo(this.times,this.values,this.getValueSize(),t)}};ys.prototype.ValueTypeName="quaternion";ys.prototype.DefaultInterpolation=hr;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var hi=class extends an{};hi.prototype.ValueTypeName="string";hi.prototype.ValueBufferType=Array;hi.prototype.DefaultInterpolation=cr;hi.prototype.InterpolantFactoryMethodLinear=void 0;hi.prototype.InterpolantFactoryMethodSmooth=void 0;var fo=class extends an{};fo.prototype.ValueTypeName="vector";var po=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],M=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return M}return null}}},N0=new po,mo=class{constructor(t){this.manager=t!==void 0?t:N0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};mo.DEFAULT_MATERIAL_NAME="__DEFAULT";var go=class extends ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}};var Na=new le,bc=new G,Sc=new G,xo=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new us,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;bc.setFromMatrixPosition(t.matrixWorld),e.position.copy(bc),Sc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Sc),e.updateMatrixWorld(),Na.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Na),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Na)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var _o=class extends xo{constructor(){super(new Er(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ur=class extends go{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new _o}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var To="\\[\\]\\.:\\/",F0=new RegExp("["+To+"]","g"),Ao="[^"+To+"]",O0="[^"+To.replace("\\.","")+"]",z0=/((?:WC+[\/:])*)/.source.replace("WC",Ao),B0=/(WCOD+)?/.source.replace("WCOD",O0),k0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ao),H0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ao),V0=new RegExp("^"+z0+B0+k0+H0+"$"),G0=["material","materials","bones","map"],yo=class{constructor(t,e,n){let s=n||oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},oe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(F0,"")}static parseTrackName(t){let e=V0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);G0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};oe.Composite=yo;oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};oe.prototype.GetterByBindingType=[oe.prototype._getValue_direct,oe.prototype._getValue_array,oe.prototype._getValue_arrayElement,oe.prototype._getValue_toArray];oe.prototype.SetterByBindingTypeAndVersioning=[[oe.prototype._setValue_direct,oe.prototype._setValue_direct_setNeedsUpdate,oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_array,oe.prototype._setValue_array_setNeedsUpdate,oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_arrayElement,oe.prototype._setValue_arrayElement_setNeedsUpdate,oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_fromArray,oe.prototype._setValue_fromArray_setNeedsUpdate,oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dg=new Float32Array(1);var Nr=class{constructor(t,e,n=0,s=1/0){this.ray=new yr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ls,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return vo(t,this,n,e),n.sort(wc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)vo(t[s],this,n,e);return n.sort(wc),n}};function wc(i,t){return i.distance-t.distance}function vo(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){let s=i.children;for(let r=0,o=s.length;r<o;r++)vo(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Ms=new G;function je(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Ms.copy(t),Ms[n]=0,Ms.normalize();let c=.5*o/(o+a),h=1-Ms.angleTo(i)/l;return Math.sign(Ms[e])===1?h*c:a/(o+a)+c+c*(1-h)}var kr=class extends ai{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new G,l=new G,c=new G(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,M=new G,_=.5/s;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*r,h[m+1]=c.y*Math.sign(a.y)+l.y*r,h[m+2]=c.z*Math.sign(a.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/f)){case 0:M.set(1,0,0),d[p+0]=je(M,l,"z","y",r,n),d[p+1]=1-je(M,l,"y","z",r,e);break;case 1:M.set(-1,0,0),d[p+0]=1-je(M,l,"z","y",r,n),d[p+1]=1-je(M,l,"y","z",r,e);break;case 2:M.set(0,1,0),d[p+0]=1-je(M,l,"x","z",r,t),d[p+1]=je(M,l,"z","x",r,n);break;case 3:M.set(0,-1,0),d[p+0]=1-je(M,l,"x","z",r,t),d[p+1]=1-je(M,l,"z","x",r,n);break;case 4:M.set(0,0,1),d[p+0]=1-je(M,l,"x","y",r,t),d[p+1]=1-je(M,l,"y","x",r,e);break;case 5:M.set(0,0,-1),d[p+0]=je(M,l,"x","y",r,t),d[p+1]=1-je(M,l,"y","x",r,e);break}}};var bs=i=>()=>(i=i*16807%2147483647)/2147483647,qi=(i,t,e)=>{let n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d"),i,t),n},ui=(i,t,e,n)=>{let s=new Gi(i);return s.wrapS=s.wrapT=ii,s.repeat.set(1/t,1/e),s.anisotropy=8,n&&(s.colorSpace=me),s},Hr=(i,t,e)=>`hsl(${i} ${t}% ${e}%)`;function Ss([i,t,e],n=!0){let s=bs(7),r=1024,o=1024,a=n?6:1,l=o/a,c=[],h=[],u=d=>{let f;return qi(r,o,M=>{for(let _=0;_<a;_++){let m=n?_*397%r:0;for(let p of n?[m-r,m]:[0]){f=bs(1100+_*77),f(),f(),f();let b=n?(f()-.5)*9:0;M.save(),M.beginPath(),M.rect(p,_*l,r,l),M.clip(),M.fillStyle=d?"#a0a0a0":Hr(i+(f()-.5)*4,t,e+b),M.fillRect(p,_*l,r,l);for(let x=0;x<90/a*3;x++){let v=_*l+f()*l,A=f()*6+1,S=f()*6;M.strokeStyle=d?`rgba(40,40,40,${.05+f()*.14})`:`hsl(${i-3} ${t}% ${e+b-8-f()*10}% / ${.08+f()*.2})`,M.lineWidth=.6+f()*1.8,M.beginPath();for(let w=0;w<=r;w+=32)M.lineTo(p+w,v+Math.sin(w/r*6.283+S)*A);M.stroke()}n&&(M.fillStyle=d?"#000":`hsl(${i} ${t}% ${e*.35}%)`,M.fillRect(p,_*l,r,1.6),M.fillRect(p,_*l,1.8,l)),M.restore()}}})};return{map:ui(u(!1),n?1.9:1.2,n?1.08:1.2,!0),bump:ui(u(!0),n?1.9:1.2,n?1.08:1.2)}}function ws([i,t,e],n,s=1.2,r=!0){let o=bs(23),a=qi(1024,1024,(l,c)=>{l.fillStyle=Hr(i,t,e),l.fillRect(0,0,c,c);for(let h=0;h<46;h++){let u=e+(o()-.5)*14,d=o()*c,f=o()*c,M=80+o()*200,_=50+o()*100,m=o()*3;for(let p of[0,-c,c])for(let b of[0,-c,c]){l.save(),l.translate(d+p,f+b),l.rotate(m),l.scale(M,_);let x=l.createRadialGradient(0,0,0,0,0,1);x.addColorStop(0,`hsla(${i}, ${t}%, ${u}%, .34)`),x.addColorStop(.55,`hsla(${i}, ${t}%, ${u}%, .2)`),x.addColorStop(1,`hsla(${i}, ${t}%, ${u}%, 0)`),l.fillStyle=x,l.fillRect(-1,-1,2,2),l.restore()}}for(let h=0;h<26;h++){let u=o()*c,d=o()*c,f=.7+(o()-.5)*.7,M=.1+o()*.3,_=.7+o()*2.4,m=[[u,d]];for(let p=0;p<18;p++)f+=(o()-.5)*.75,u+=Math.cos(f)*36,d+=Math.sin(f)*36,m.push([u,d]);l.lineJoin="round";for(let[p,b]of[[4.5,.18],[2.4,.3],[1,.75]]){l.strokeStyle=n.replace("A",(M*b).toFixed(3)),l.lineWidth=_*p,l.beginPath();for(let x of m)l.lineTo(...x);l.stroke()}}r&&(l.fillStyle=`hsl(${i} ${t}% ${e*.72}% / .8)`,l.fillRect(0,0,c,2.5),l.fillRect(0,0,2.5,c))});return{map:ui(a,s,s,!0)}}function Ro([i,t,e],n=.6,s=.3){let r=bs(5),o=a=>qi(512,512,l=>{for(let c=0;c<2;c++)for(let h=0;h<2;h++)l.fillStyle=a?"#ccc":Hr(i,t,e+(r()-.5)*2.5),l.fillRect(h*256,c*256,256,256),l.fillStyle=a?"#000":Hr(i,t,e*.82),l.fillRect(h*256,c*256,256,3*n/s),l.fillRect(h*256,c*256,3,256)});return{map:ui(o(!1),n*2,s*2,!0),bump:ui(o(!0),n*2,s*2)}}function jc(i=1.5,t=40,e=2){let n=bs(31);return ui(qi(512,512,(s,r)=>{let o=Math.round(r/(e*2)),a=qi(o,o,l=>{let c=l.createImageData(o,o);for(let h=0;h<o*o;h++){let u=128+(n()-.5)*t*.6;c.data.set([u,u,u,255],h*4)}l.putImageData(c,0,0)});s.imageSmoothingEnabled=!0,s.imageSmoothingQuality="high",s.drawImage(a,0,0,r,r)}),i,i)}function Qc(){return ui(qi(256,256,i=>{for(let t=0;t<32;t++)for(let e=0;e<32;e++){let n=(e+t)%2;i.fillStyle=n?"#c9c9c9":"#777",i.fillRect(e*8+(n?0:1),t*8+(n?1:0),7,7)}}),.14,.14)}var X0={spec:{name:"\u05DC\u05E4\u05D9 \u05D4\u05DE\u05E4\u05E8\u05D8",floor:()=>ws([35,8,74],"hsl(30 8% 50% / A)",1.2),wall:15789543,ceil:16250611,tile:[30,6,62],wood:[22,30,20],fabric:14274496,fabric2:7827562,accent:11569738,cab:2302755,cab2:2302755,stone:[0,0,94],vein:"hsl(215 8% 48% / A)",handle:12096847,rug:13222066,frame:1447446,linen:10129282,door:2762533},light:{name:"\u05D8\u05D1\u05E2\u05D9 \u05D5\u05D1\u05D4\u05D9\u05E8",floor:()=>Ss([31,34,60]),wall:15855336,ceil:16316404,tile:[40,8,84],wood:[30,36,52],fabric:13616824,fabric2:9276544,accent:11823434,cab:15328990,cab2:15328990,stone:[40,8,88],vein:"hsl(35 10% 55% / A)",handle:9077624,rug:14867663,frame:2829099,linen:14274752,door:15789542},dark:{name:"\u05D9\u05D5\u05E7\u05E8\u05D4 \u05DB\u05D4\u05D4",floor:()=>Ss([24,24,25]),wall:12169896,ceil:15328734,tile:[30,5,32],wood:[22,34,22],fabric:14208443,fabric2:3947065,accent:11108415,cab:2302755,cab2:2302755,stone:[30,5,15],vein:"hsl(38 25% 72% / A)",handle:12884562,rug:10326918,frame:1447446,linen:7169372,door:2762533},white:{name:"\u05DE\u05D5\u05D3\u05E8\u05E0\u05D9 \u05DC\u05D1\u05DF",floor:()=>ws([40,6,83],"hsl(30 8% 60% / A)",1.2),wall:16185076,ceil:16777215,tile:[0,0,91],wood:[33,28,44],fabric:10133664,fabric2:4146246,accent:3104098,cab:16250869,cab2:10190432,stone:[0,0,93],vein:"hsl(0 0% 50% / A)",handle:4934475,rug:14606301,frame:3815994,linen:12896969,door:16777215}},q0=.16,Pe={uGI:{value:null},uGS:{value:new Bt(1,1)},uSky:{value:new Ut},uLamp:{value:new Ut},uSunB:{value:new Ut},uReady:{value:0},uOpen:{value:0}};function Y0(i){return i.onBeforeCompile=t=>{Object.assign(t.uniforms,Pe),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 uvl;varying vec2 vL;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vL=uvl;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vL;uniform sampler2D uGI;uniform vec2 uGS;uniform vec3 uSky,uLamp,uSunB;uniform float uReady,uOpen;`).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
{vec3 g=mix(vec3(.12,.12,.02),texture2D(uGI,(vL+.5)/uGS).rgb,uReady);g.x+=uOpen;vec3 e=g.x*uSky+g.y*uLamp+g.z*uSunB;irradiance+=e;
#ifdef USE_ENVMAP
iblIrradiance=vec3(0.);
#endif
}`)},i.customProgramCacheKey=()=>"gi",i}var th=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++)i[s][1]>e!=i[r][1]>e&&t<(i[r][0]-i[s][0])*(e-i[s][1])/(i[r][1]-i[s][1])+i[s][0]&&(n=!n);return n},Vr=class{constructor(){this.p=[],this.n=[],this.u=[],this.l=[]}quad(t,e,n,s,r,o,a,l,c,h,u,d,f){for(let[M,_,m]of[[t,o,h],[e,a,u],[n,l,d],[t,o,h],[n,l,d],[s,c,f]])this.p.push(M[0],M[1],M[2]),this.n.push(r[0],r[1],r[2]),this.u.push(_[0],_[1]),this.l.push(m[0],m[1])}mesh(t){let e=new Ye;return e.setAttribute("position",new re(this.p,3)),e.setAttribute("normal",new re(this.n,3)),e.setAttribute("uv",new re(this.u,2)),e.setAttribute("uvl",new re(this.l,2)),new _e(e,t)}},Co=class{constructor(){this.W=1024,this.x=0,this.y=0,this.row=0,this.g=[],this.pos=[],this.nor=[],this.alb=[],this.px=[]}grid(t,e,n,s,r,o=q0){let a=Math.hypot(...e),l=Math.hypot(...n),c=Ht(Math.round(a/o)+1,2,1e3),h=Ht(Math.round(l/o)+1,2,1e3);this.x+c>this.W&&(this.x=0,this.y+=this.row,this.row=0);let u=this.x,d=this.y;this.x+=c,this.row=Math.max(this.row,h),this.g.push([this.pos.length/3,c,h,u,d]);for(let f=0;f<h;f++)for(let M=0;M<c;M++){let _=Ht(M/(c-1),.02,.98),m=Ht(f/(h-1),.02,.98);for(let p=0;p<3;p++)this.pos.push(t[p]+e[p]*_+n[p]*m+s[p]*.015),this.nor.push(s[p]);this.alb.push(r)}return(f,M)=>[u+Ht(f,0,1)*(c-1),d+Ht(M,0,1)*(h-1)]}strip(t,e,n,s,r,o=.16){let a=t.length,l=[0];for(let M=0;M<a;M++){let _=t[M],m=t[(M+1)%a];l.push(l[M]+Math.hypot(m[0]-_[0],m[1]-_[1]))}let c=l[a],h=Ht(Math.round(c/o)+1,4,1e3),u=Ht(Math.round(s/o)+1,2,100);this.x+h>this.W&&(this.x=0,this.y+=this.row,this.row=0);let d=this.x,f=this.y;this.x+=h,this.row=Math.max(this.row,u),this.g.push([this.pos.length/3,h,u,d,f]);for(let M=0;M<u;M++)for(let _=0;_<h;_++){let m=_/(h-1)*c*.9999,p=0;for(;l[p+1]<m;)p++;let b=t[p],x=t[(p+1)%a],v=(m-l[p])/(l[p+1]-l[p]||1),A=e[p];this.pos.push(b[0]+(x[0]-b[0])*v+A[0]*.02,n+s*Ht(M/(u-1),.03,.97),b[1]+(x[1]-b[1])*v+A[1]*.02),this.nor.push(A[0],0,A[1]),this.alb.push(r)}return(M,_,m)=>[d+(l[M]+(l[M+1]-l[M])*_)/c*(h-1),f+m*(u-1)]}};function Z0(i,t,e){let n=31.8*Math.PI/180,s=t*Math.PI/180,r=(i-12)*Math.PI/12,o=Math.asin(Math.sin(n)*Math.sin(s)+Math.cos(n)*Math.cos(s)*Math.cos(r)),a=Math.atan2(Math.sin(r),Math.cos(r)*Math.sin(n)-Math.tan(s)*Math.cos(n)),l=-Math.sin(a)*Math.cos(o),c=Math.cos(a)*Math.cos(o),h=e*Math.PI/180;return{v:[l*Math.cos(h)-c*Math.sin(h),Math.sin(o),l*Math.sin(h)+c*Math.cos(h)],alt:o}}var Gr=class{constructor(t){this.mobile=matchMedia("(pointer:coarse)").matches;let e=this.r=new fs({canvas:t,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1});e.setPixelRatio(Math.min(devicePixelRatio||1,2)),e.shadowMap.enabled=!0,e.shadowMap.type=Mo,e.shadowMap.autoUpdate=!1,e.toneMapping=bo,this.scene=new Ar,this.cam=new Ne(68,1,.05,400),this.cam.rotation.order="YXZ",this.sun=new Ur(16777215,1),this.sun.castShadow=!0;let n=this.mobile?2048:4096;this.sun.shadow.mapSize.set(n,n),this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.018,this.scene.add(this.sun,this.sun.target),this.sky=new _e(new Dr(180,32,20),new Ze({side:Ce,depthWrite:!1,uniforms:{t:{value:new Ut},b:{value:new Ut},k:{value:1}},vertexShader:"varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform vec3 t,b;uniform float k;void main(){vec3 d=normalize(v);float y=max(d.y,0.),a=atan(d.z,d.x);vec3 c=mix(b,t,pow(y,.55));float lum=dot(b,vec3(.33));float h1=.055+.02*sin(a*3.+1.)+.012*sin(a*7.)+.005*sin(a*19.);float h2=.028+.014*sin(a*4.+4.)+.007*sin(a*11.+2.)+.003*sin(a*31.);c=mix(c,mix(b,vec3(.34,.42,.5)*lum,.45),1.-smoothstep(h1-.002,h1+.002,d.y));c=mix(c,mix(b,vec3(.3,.36,.26)*lum,.7),1.-smoothstep(h2-.002,h2+.002,d.y));gl_FragColor=vec4(c*k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.scene.add(this.sky),this.ground=new _e(new Pr(170,48),new Ze({uniforms:{c:{value:new Ut},f:{value:new Ut}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform vec3 c,f;float n(vec2 q){return fract(sin(dot(floor(q),vec2(12.9,78.2)))*43758.5);}float s(vec2 q){vec2 i=floor(q),u=fract(q);u=u*u*(3.-2.*u);return mix(mix(n(i),n(i+vec2(1,0)),u.x),mix(n(i+vec2(0,1)),n(i+vec2(1,1)),u.x),u.y);}void main(){float d=length(p);vec3 g=c*(.82+.2*s(p*.6)+.16*s(p*2.7));gl_FragColor=vec4(mix(g,f,smoothstep(20.,150.,d)*.85),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.ground.rotation.x=-Math.PI/2,this.ground.position.y=-.12,this.scene.add(this.ground),this.tree=new ds(new Ir(1,2),new Ze({uniforms:{c:{value:new Ut},s:{value:new G}},vertexShader:"varying vec3 n;varying float r;void main(){vec4 w=instanceMatrix*vec4(position,1.);float b=sin(w.x*5.)*sin(w.y*6.)*sin(w.z*5.);w.xyz+=normalize(position)*b*.16;n=normalize(position)+b*.4;r=fract(instanceMatrix[3].x*3.7);gl_Position=projectionMatrix*modelViewMatrix*w;}",fragmentShader:`varying vec3 n;varying float r;uniform vec3 c,s;void main(){float l=.42+.42*max(dot(normalize(n),s),0.)+.16*n.y;gl_FragColor=vec4(c*l*(.8+.4*r),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),160),this.tree.frustumCulled=!1,this.scene.add(this.tree),this.street=this.facade(),this.scene.add(this.street),this.style="light",this.hour=15,this.decl=0,this.lamps=!1,this.furn=!0,this.mode="walk",this.yaw=0,this.pitch=0,this.pos=[0,0],this.keys={},this.joy=[0,0],this.path=null,this.mats={},this.bakeId=0,this.orb={az:.7,el:.95,d:16,x:0,z:0},this.pm=new Vi(e),this.envs={},this.onroom=()=>{},this.onbake=()=>{},this.dirty=2}facade(){let t=document.createElement("canvas");t.width=1024,t.height=512;let e=t.getContext("2d");["#d9cdb9","#cfc8bd","#e0d6c4","#c9bfae"].forEach((o,a)=>{e.fillStyle=o,e.fillRect(a*256,0,256,512),e.fillStyle="#0002",e.fillRect(a*256,0,3,512);for(let l=0;l<4;l++)for(let c=0;c<3;c++){let h=a*256+26+c*76,u=28+l*98;e.fillStyle="#4a5358",e.fillRect(h,u,48,56),e.fillStyle="#a7b3b8",e.fillRect(h+3,u+3,20,50),e.fillStyle="#efe8da",e.fillRect(h-4,u+56,56,5),(c+l+a)%3===0&&(e.fillStyle="#b9ae9c",e.fillRect(h-10,u+44,68,24))}e.fillStyle="#5a5248",e.fillRect(a*256+14,424,228,88),e.fillStyle="#8c969a",e.fillRect(a*256+24,446,208,66),e.fillStyle=["#7d3a2c","#2f4a5a","#5b5a3a","#4a3a55"][a],e.fillRect(a*256+14,420,228,22)});let s=new Gi(t);s.colorSpace=me,s.wrapS=ii,s.anisotropy=8;let r=new _e(new oi(96,15),new En({map:s,side:Fe}));return s.repeat.x=2,r.visible=!1,r}materials(){let t=X0[this.style],e=(d,f)=>Y0(new _s({shadowSide:Fe,roughness:.8,envMapIntensity:1.15,...d,...f}));for(let d of Object.values(this.mats)){for(let f of["map","bumpMap"])d[f]?.dispose();d.dispose()}let n=t.floor(),s=Ss(t.wood,!1),r=ws(t.stone,t.vein,1.4,!1),o=Ro(t.tile),a=ws([t.tile[0],t.tile[1],t.tile[2]*.86],t.vein,.8),l=Ss([24,12,15],!1),c=jc(1.2,60,2),h=Qc(),u={side:Fe};this.mats={floor:e({map:n.map,bumpMap:n.bump,bumpScale:.5,roughness:this.style==="white"?.22:.42}),floorTile:e({map:a.map,roughness:.3}),deck:e({map:Ro([30,8,62],.6,.6).map,roughness:.8}),wall:e({color:t.wall,bumpMap:c,bumpScale:.25,roughness:.93}),wallExt:e({color:15130579,bumpMap:c,bumpScale:.8,roughness:.96}),wallTile:e({map:o.map,bumpMap:o.bump,bumpScale:.6,roughness:.22}),ceil:e({color:t.ceil,roughness:.97},u),beam:e({color:t.ceil,roughness:.97}),veneer:e({map:l.map,bumpMap:l.bump,bumpScale:.3,roughness:.48}),graphite:e({color:4869199,roughness:.7}),poche:new En({color:1842204}),skirt:e({color:t.door===2762533?2762533:16777215,roughness:.5}),door:e({color:t.door,roughness:.45}),frame:e({color:t.frame,roughness:.4,metalness:.5}),fabric:e({color:t.fabric,bumpMap:h,bumpScale:.9,roughness:.96}),fabric2:e({color:t.fabric2,bumpMap:h,bumpScale:.9,roughness:.95}),linen:e({color:t.linen,bumpMap:h,bumpScale:.5,roughness:.95}),rug:e({color:t.rug,bumpMap:h,bumpScale:2,roughness:1}),accent:e({color:t.accent,roughness:.8}),wood:e({map:s.map,bumpMap:s.bump,bumpScale:.25,roughness:.5}),cab:e({color:t.cab,roughness:.42}),cab2:e({color:t.cab2,roughness:.42}),stone:e({map:r.map,roughness:.18}),metal:e({color:2500394,roughness:.42,metalness:.6}),handle:e({color:t.handle,roughness:.26,metalness:1}),white:e({color:15987180,roughness:.9}),ceramic:e({color:16514042,roughness:.08}),screen:e({color:658189,roughness:.12}),mirror:e({color:15265006,roughness:.02,metalness:1}),shade:e({color:16050904,roughness:.9,emissive:16767392,emissiveIntensity:0}),leaf:e({color:5139258,roughness:.7},u),glass:new _s({color:14675694,transparent:!0,opacity:.13,roughness:.03,metalness:.1,depthWrite:!1}),bulb:new En({color:16777215})},this.applySun(!0)}build(t,e){this.plan=t;let n=this.Q=Is(t),s=t.h,r=this.A=new Co,o={},a=g=>o[g]||(o[g]=new Vr),l=[],c=Ji(t),h=[];this.root&&(this.scene.remove(this.root),this.root.traverse(g=>g.geometry?.dispose())),this.beam=null,this.root=new Fn,this.scene.add(this.root),this.envs={};let u=(g,y)=>{let E=n.at(g,y);return E<0?-1:n.solid[E]?-2:n.zone[E]},d=g=>n.zones[g]?.type,f=new Uint8Array(n.N),M=new Set(n.rooms.filter(g=>n.zones.slice(g.z0,g.z1).every(y=>y.type==="balcony")).map(g=>g.reg));for(let g=0;g<n.N;g++)f[g]=n.solid[g]||n.reg[g]>1&&!M.has(n.reg[g])?1:0;this.cover=f;let _=(g,y,E,R,U,P,L,F)=>l.push(g,y,E,R,U,P,L,F,0),m=(g,y,E,R,U,P,L,F,O,H={})=>{let V=(Y,X,tt)=>[y+R*Y*P/2-U*X*L/2,tt,E+U*Y*P/2+R*X*L/2],N=a(g),B=H.alb??.5,Z=O-F,k=[[[1,1],[1,-1],[R,0,U],L],[[-1,-1],[-1,1],[-R,0,-U],L],[[-1,1],[1,1],[-U,0,R],P],[[1,-1],[-1,-1],[U,0,-R],P]],J=H.step||.3;k.forEach(([Y,X,tt,et],ot)=>{if(H.skip?.includes(ot))return;let ut=V(...Y,F),lt=V(...X,F),W=V(...X,O),Et=V(...Y,O),rt=r.grid(ut,[lt[0]-ut[0],0,lt[2]-ut[2]],[0,Z,0],tt,B,J),ft=Z>et,st=(Ct,wt)=>ft?[wt,Ct]:[Ct,wt];N.quad(ut,lt,W,Et,tt,st(0,0),st(et,0),st(et,Z),st(0,Z),rt(0,0),rt(1,0),rt(1,1),rt(0,1))});for(let[Y,X]of[[O,1],[F,-1]]){if(X<0&&F<.02)continue;let tt=X>0?[V(-1,1,Y),V(1,1,Y),V(1,-1,Y),V(-1,-1,Y)]:[V(-1,-1,Y),V(1,-1,Y),V(1,1,Y),V(-1,1,Y)],et=[0,X,0],ot=r.grid(tt[0],tt[1].map((ut,lt)=>ut-tt[0][lt]),tt[3].map((ut,lt)=>ut-tt[0][lt]),et,B,J);N.quad(...tt,et,[0,0],[P,0],[P,L],[0,L],ot(0,0),ot(1,0),ot(1,1),ot(0,1))}};this.leaves=[];for(let g of t.walls){let y=se(g),E=c[g.id],R=-E.e0,U=y.L+E.e1,P=tn(t,g),L=g.t/2,F=(N,B,Z)=>[g.x1+y.ux*N+y.nx*B,Z,g.y1+y.uy*N+y.ny*B],O=[],H=R;for(let N of P)O.push([H,N.a,0,s]),N.lo>.02&&O.push([N.a,N.b,0,N.lo]),N.hi<s-.02&&O.push([N.a,N.b,N.hi,s]),H=N.b;O.push([H,U,0,s]);for(let[N,B,Z,k]of O)if(B-N>.005){let J=F((N+B)/2,0,0);_(J[0],J[2],y.ux,y.uy,(B-N)/2,L,Z,k);let Y=[F(N,L,k),F(B,L,k),F(B,-L,k),F(N,-L,k)];k>s-.01&&a("poche").quad(...Y,[0,1,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0])}for(let N of[1,-1]){let B=[y.nx*N,0,y.ny*N],Z=r.grid(F(R,L*N,0),[y.ux*(U-R),0,y.uy*(U-R)],[0,s,0],B,.75),k=(Y,X)=>Z((Y-R)/(U-R),X/s),J=Y=>{let X=F(Y,N*(L+n.c*1.6),0),tt=u(X[0],X[2]);return tt===-1?"wallExt":tt===-2?null:d(tt)==="bath"?"wallTile":d(tt)==="balcony"?"wallExt":"wall"};for(let[Y,X,tt,et]of O){if(X-Y<.005)continue;let ot=[],ut=Math.max(1,Math.ceil((X-Y)/.05));for(let lt=0;lt<ut;lt++){let W=Y+(X-Y)*lt/ut,Et=Y+(X-Y)*(lt+1)/ut,rt=J((W+Et)/2),ft=ot[ot.length-1];ft&&(ft.t===rt||!rt)?ft.b=Et:ft&&!ft.t?(ft.t=rt,ft.b=Et):ot.push({a:W,b:Et,t:rt})}for(let lt of ot){let W=F(lt.a,N*L,tt),Et=F(lt.b,N*L,tt),rt=I=>[I[0],et,I[2]],ft=[W,Et,rt(Et),rt(W)],st=[[lt.a,tt],[lt.b,tt],[lt.b,et],[lt.a,et]],Ct=[k(lt.a,tt),k(lt.b,tt),k(lt.b,et),k(lt.a,et)],wt=lt.t||"wall";if(N>0?a(wt).quad(...ft,B,...st,...Ct):a(wt).quad(ft[1],ft[0],ft[3],ft[2],B,st[1],st[0],st[3],st[2],Ct[1],Ct[0],Ct[3],Ct[2]),tt===0&&wt==="wall"){let I=N*(L+.012),C=[F(lt.a,I,0),F(lt.b,I,0),F(lt.b,I,.075),F(lt.a,I,.075)],$=[F(lt.a,I,.075),F(lt.b,I,.075),F(lt.b,N*L,.075),F(lt.a,N*L,.075)],it=k(lt.a,.12),nt=k(lt.b,.12),ct=(Mt,gt)=>N>0?a("skirt").quad(...Mt,gt,...st,it,nt,nt,it):a("skirt").quad(Mt[1],Mt[0],Mt[3],Mt[2],gt,st[1],st[0],st[3],st[2],nt,it,it,nt);ct(C,B),ct($,B)}}}}let V=(N,B,Z,k,J)=>{let Y=F(N,-L*B,Z),X=F(N,L*B,Z),tt=[y.ux*B,0,y.uy*B],et=[X,Y,[Y[0],k,Y[2]],[X[0],k,X[2]]],ot=r.grid(et[0],[et[1][0]-et[0][0],0,et[1][2]-et[0][2]],[0,k-Z,0],tt,.75);a(J).quad(...et,tt,[0,Z],[g.t,Z],[g.t,k],[0,k],ot(0,0),ot(1,0),ot(1,1),ot(0,1))};V(R,-1,0,s,"wall"),V(U,1,0,s,"wall");for(let N of P){V(N.a,1,N.lo,N.hi,"wall"),V(N.b,-1,N.lo,N.hi,"wall");let B=N.b-N.a,Z=F((N.a+N.b)/2,0,0),k=(Y,X,tt)=>{let et=X?[F(N.a,L,Y),F(N.b,L,Y),F(N.b,-L,Y),F(N.a,-L,Y)]:[F(N.a,-L,Y),F(N.b,-L,Y),F(N.b,L,Y),F(N.a,L,Y)],ot=r.grid(et[0],et[1].map((ut,lt)=>ut-et[0][lt]),et[3].map((ut,lt)=>ut-et[0][lt]),[0,X?1:-1,0],.7);a(tt).quad(...et,[0,X?1:-1,0],[0,0],[B,0],[B,g.t],[0,g.t],ot(0,0),ot(1,0),ot(1,1),ot(0,1))};N.hi<s-.02&&k(N.hi,!1,"wall"),N.lo>.02&&k(N.lo,!0,"stone");let J=(Y,X,tt,et,ot,ut="frame",lt=0)=>{let W=F((Y+X)/2,lt,0);m(ut,W[0],W[2],y.ux,y.uy,X-Y,ot,tt,et,{step:.6})};if(N.o.type==="window"||N.o.type==="slide"){J(N.a,N.a+.05,N.lo,N.hi,.07),J(N.b-.05,N.b,N.lo,N.hi,.07),J(N.a+.05,N.b-.05,N.hi-.05,N.hi,.07),J(N.a+.05,N.b-.05,N.lo,N.lo+(N.o.type==="slide"?.025:.05),.07);let X=Math.max(1,Math.round(B/(N.o.type==="slide"?1.3:1.05)));for(let et=1;et<X;et++){let ot=N.a+B*et/X;J(ot-.028,ot+.028,N.lo,N.hi,.055)}let tt=new _e(new oi(B-.06,N.hi-N.lo-.06),this.mats.glass||(this.materials(),this.mats.glass));tt.position.set(Z[0],(N.lo+N.hi)/2,Z[2]),tt.rotation.y=-Math.atan2(y.uy,y.ux),tt.userData.k="glass",h.push(tt)}if(N.o.type==="gdoor"){J(N.a,N.a+.05,0,N.hi,.08),J(N.b-.05,N.b,0,N.hi,.08),J(N.a+.05,N.b-.05,N.hi-.05,N.hi,.08);let X=N.o.flip?N.b-.05:N.a+.05,tt=N.o.side?1:-1,et=B-2*.05,ot=F(X,0,0),ut=y.nx*tt,lt=y.ny*tt,W=[ot[0]+ut*et/2,ot[2]+lt*et/2];for(let[rt,ft,st,Ct]of[[0,.05,.01,N.hi-.05],[et-.05,et,.01,N.hi-.05],[.05,et-.05,.01,.1],[.05,et-.05,N.hi-.05-.05,N.hi-.05]]){let wt=(rt+ft)/2;m("frame",ot[0]+ut*wt,ot[2]+lt*wt,ut,lt,ft-rt,.045,st,Ct,{step:.6})}m("handle",ot[0]+ut*(et-.13),ot[2]+lt*(et-.13),ut,lt,.03,.14,.8,1.7,{step:.6});let Et=new _e(new oi(et-.1,N.hi-.15),this.mats.glass||(this.materials(),this.mats.glass));Et.position.set(W[0],N.hi/2,W[1]),Et.rotation.y=-Math.atan2(lt,ut),Et.userData.k="glass",h.push(Et)}if(N.o.type==="door"){let X=g.t+.03;J(N.a,N.a+.04,0,N.hi,X,"door"),J(N.b-.04,N.b,0,N.hi,X,"door"),J(N.a+.04,N.b-.04,N.hi-.04,N.hi,X,"door");let tt=N.o.flip?N.b-.04:N.a+.04,et=N.o.side?1:-1,ot=B-2*.04-.01,ut=N.o.flip?-1:1,lt=F(tt,et*(L+.01),0),W=86*Math.PI/180,Et=y.ux*ut*Math.cos(W)+y.nx*et*Math.sin(W),rt=y.uy*ut*Math.cos(W)+y.ny*et*Math.sin(W),ft=[lt[0]+Et*ot/2,lt[2]+rt*ot/2];m("door",ft[0],ft[1],Et,rt,ot,.042,.008,N.hi-.04-.005,{step:.4});for(let st of[1,-1])m("handle",lt[0]+Et*(ot-.1)-rt*st*.05,lt[2]+rt*(ot-.1)+Et*st*.05,Et,rt,.12,.016,1.02,1.04,{step:1})}}}for(let g of t.boxes||[]){let y=g.x+g.w/2,E=g.y+g.d/2,R=g.lo<.1,U=Math.min(g.hi,s);m(R?"wall":"beam",y,E,1,0,g.w,g.d,g.lo,U,{alb:.75,step:.16}),_(y,E,1,0,g.w/2,g.d/2,g.lo,U),R&&a("poche").quad([g.x,U+.002,g.y+g.d],[g.x+g.w,U+.002,g.y+g.d],[g.x+g.w,U+.002,g.y],[g.x,U+.002,g.y],[0,1,0],...Array(8).fill([0,0]))}let p=(g,y)=>{let E=new Uint8Array(n.N);for(let R=0;R<n.ny;R++)for(let U=0;U<n.nx;U++){let P=R*n.nx+U;if(E[P]||!g(P))continue;let L=U;for(;L+1<n.nx&&!E[P+L+1-U]&&g(P+L+1-U);)L++;let F=R;for(;F+1<n.ny;F++){let O=!0;for(let H=U;H<=L;H++){let V=(F+1)*n.nx+H;if(E[V]||!g(V)){O=!1;break}}if(!O)break}for(let O=R;O<=F;O++)for(let H=U;H<=L;H++)E[O*n.nx+H]=1;y(n.x0+U*n.c,n.y0+R*n.c,n.x0+(L+1)*n.c,n.y0+(F+1)*n.c)}},b=(g,y,E,R,U)=>{let P=1e9,L=1e9,F=-1e9,O=-1e9,H=[];if(p(g,(...Z)=>{H.push(Z),P=Math.min(P,Z[0]),L=Math.min(L,Z[1]),F=Math.max(F,Z[2]),O=Math.max(O,Z[3])}),!H.length)return;let V=[0,R?1:-1,0],N=r.grid([P,E,L],[F-P,0,0],[0,0,O-L],V,U),B=(Z,k)=>N((Z-P)/(F-P),(k-L)/(O-L));for(let[Z,k,J,Y]of H){let X=R?[[Z,Y],[J,Y],[J,k],[Z,k]]:[[Z,k],[J,k],[J,Y],[Z,Y]];a(y).quad(...X.map(tt=>[tt[0],E,tt[1]]),V,...X,...X.map(tt=>B(...tt)))}};for(let g of n.rooms){let y=n.zones[g.z0].type;b(E=>n.grown[E]===g.reg&&f[E]|M.has(g.reg),y==="bath"?"floorTile":y==="balcony"?"deck":"floor",0,!0,.42)}b(g=>f[g],"ceil",s,!1,.85);{let g=new Vr,y=.06;p(E=>f[E],(E,R,U,P)=>{E-=y,R-=y,U+=y,P+=y,g.quad([E,s+.02,R],[U,s+.02,R],[U,s+.02,P],[E,s+.02,P],[0,1,0],...Array(8).fill([0,0]))}),this.roof=g.mesh(new En({colorWrite:!1,depthWrite:!1,side:Fe,shadowSide:Fe})),this.roof.castShadow=!0,this.roof.userData.k="glassroof",this.root.add(this.roof)}let x=[];for(let[g,y]of n.zones.entries()){if(y.type==="balcony"||y.area<1)continue;let E=Ht(Math.round(y.area/5.5),1,8),R=[],U=n.dist0;for(let P=0;P<E;P++){let L=-1,F=-1;for(let H=0;H<n.N;H+=2){if(n.zone[H]!==g)continue;let V=n.pos(H),N=Math.min(U[H],1.1);for(let B of R)N=Math.min(N,Math.hypot(B[0]-V[0],B[1]-V[1])*.5);N>F+1e-6&&(F=N,L=H)}if(L<0||F<.3)break;let O=n.pos(L);R.push(O),x.push([O[0],s-.03,O[1]])}}this.F=this.furn?t.items?Us(t):Yo(t,n):{items:[],busy:n.solid};let v=Uint8Array.from(n.block);for(let g of this.F.items){let{x:y,z:E,ux:R,uz:U,P}=g;for(let L of P.p){if(L[0]==="p"){this.poly(a(L[4]),r,L,(X,tt)=>[y+R*X-U*tt,E+U*X+R*tt],_,P.flat);continue}let[F,O,H,V,N,B,Z,k]=L,J=y+R*O-U*V,Y=E+U*O+R*V;if(F==="b")m(k,J,Y,R,U,N,Z,H,H+B,{step:.3}),k!=="glass"&&Math.min(N,Z)>.04&&_(J,Y,R,U,N/2,Z/2,H,H+B);else if(F==="l"){let X=Z,tt=Math.cos(X)*.28,et=Math.sin(X)*.28,ot=[J,H,Y],ut=[J+tt*.5,H+B*.65,Y+et*.5],lt=[J+tt,H+B*(.8+.2*Math.sin(X*3)),Y+et],W=-Math.sin(X)*N/2,Et=Math.cos(X)*N/2,rt=r.grid([J,H+.3,Y],[tt,0,et],[0,B*.6,0],[0,1,0],.2,.4),ft=[Math.cos(X)*.4,.9,Math.sin(X)*.4],st=(Ct,wt)=>[Ct[0]+W*wt,Ct[1],Ct[2]+Et*wt];a("leaf").quad(st(ot,.15),st(ot,-.15),st(ut,-1),st(ut,1),ft,[0,0],[1,0],[1,1],[0,1],rt(0,0),rt(0,0),rt(.5,.5),rt(.5,.5)),a("leaf").quad(st(ut,1),st(ut,-1),st(lt,-.08),st(lt,.08),ft,[0,0],[1,0],[1,1],[0,1],rt(.5,.5),rt(.5,.5),rt(1,1),rt(1,1))}else{let X=F==="r"?new kr(N,B,Z,3,Math.min(N,B,Z)*.32>.06?.055:Math.min(N,B,Z)*.32):new ps(N/2,N/2*(k==="shade"?1.2:1),B,28).toNonIndexed(),tt=X.attributes.position,et=X.attributes.normal,ot=a(k),ut=(Et,rt,ft)=>[J+R*Et-U*ft,H+B/2+rt,Y+U*Et+R*ft],lt={},W=Et=>lt[Et]||(lt[Et]=(()=>{let rt=Et%2?-1:1,ft=Et>>1,st=N/2,Ct=B/2,wt=Z/2,I=ft===0?ut(rt*st,-Ct,-wt):ft===1?ut(-st,rt*Ct,-wt):ut(-st,-Ct,rt*wt),C=ft===0?[-U*Z,0,R*Z]:[R*N,0,U*N],$=ft===1?[-U*Z,0,R*Z]:[0,B,0],it=ft===0?[R*rt,0,U*rt]:ft===1?[0,rt,0]:[-U*rt,0,R*rt];return r.grid(I,C,$,it,.5,.25)})());for(let Et=0;Et<tt.count;Et+=3){let rt=[0,1,2].map(I=>[et.getX(Et+I),et.getY(Et+I),et.getZ(Et+I)]),ft=[0,1,2].map(I=>rt[0][I]+rt[1][I]+rt[2][I]),st=ft.map(Math.abs),Ct=st[1]>=st[0]&&st[1]>=st[2]?1:st[0]>=st[2]?0:2,wt=W(Ct*2+(ft[Ct]<0?1:0));for(let I=0;I<3;I++){let C=tt.getX(Et+I),$=tt.getY(Et+I),it=tt.getZ(Et+I),nt=rt[I];ot.p.push(...ut(C,$,it)),ot.n.push(R*nt[0]-U*nt[2],nt[1],U*nt[0]+R*nt[2]),ot.u.push(...Ct===0?[it,$]:Ct===1?[C,it]:[C,$]),ot.l.push(...Ct===0?wt(it/Z+.5,$/B+.5):Ct===1?wt(C/N+.5,it/Z+.5):wt(C/N+.5,$/B+.5))}}X.dispose(),Math.min(N,Z)>.08&&_(J,Y,R,U,N*(F==="c"?.42:.49),Z*(F==="c"?.42:.49),H+.01,H+B-.01)}}if(P.pend){x.push([y,1.72,E]);for(let L of[-.45,.45]){let F=y+R*L,O=E+U*L;m("metal",F,O,1,0,.006,.006,1.98,s,{step:2}),m("metal",F,O,R,U,.1,.1,1.78,1.98,{step:1})}}if(!P.flat)for(let L of P.p){let F=L[0]==="p",O=L[2],H=F?L[3]:L[5];if(O>1.7||O+H<.12||L[0]==="l")continue;let V=F?L[1]:[[-1,-1],[1,-1],[1,1],[-1,1]].map(Y=>[L[1]+Y[0]*L[4]/2,L[3]+Y[1]*L[6]/2]),N=V.map(([Y,X])=>[y+R*Y-U*X,E+U*Y+R*X]),B=Math.min(...N.map(Y=>Y[0])),Z=Math.max(...N.map(Y=>Y[0])),k=Math.min(...N.map(Y=>Y[1])),J=Math.max(...N.map(Y=>Y[1]));for(let Y=k+n.c/2;Y<J;Y+=n.c)for(let X=B+n.c/2;X<Z;X+=n.c)if(th(N,X,Y)){let tt=n.at(X,Y);tt>=0&&(v[tt]=1)}}if(!P.flat&&!t.items){let L=Math.ceil(P.w/n.c),F=Math.ceil(P.d/n.c);for(let O=0;O<=F;O++)for(let H=0;H<=L;H++){let V=(H/L-.5)*P.w,N=(O/F-.5)*P.d,B=n.at(y+R*V-U*N,E+U*V+R*N);B>=0&&(v[B]=1)}}}for(let g=0;g<n.N;g++)n.reg[g]===1&&(v[g]=1);this.clear=Ki(n,g=>v[g]),this.lampPos=x,this.mats.wall||this.materials();for(let[g,y]of Object.entries(o)){let E=y.mesh(this.mats[g]);E.userData.k=g,E.castShadow=g!=="glass"&&g!=="poche",E.receiveShadow=!0,this.root.add(E),g==="ceil"&&(this.ceil=E),g==="beam"&&(this.beam=E)}for(let g of h)this.root.add(g);let A=new ds(new ps(.045,.045,.012,20),this.mats.bulb,x.length||1),S=new le;x.forEach((g,y)=>A.setMatrixAt(y,S.makeTranslation(g[0],g[1]>s-.1?s-.006:1.775,g[2]))),A.count=x.length,A.userData.k="bulb",this.spots=A,this.root.add(A);let w=Math.max(1,r.y+r.row);Pe.uGS.value.set(r.W,w),Pe.uReady.value=0,this.lm=new Float32Array(r.W*w*4),Pe.uGI.value?.dispose();let T=Pe.uGI.value=new Rr(new Uint16Array(r.W*w*4),r.W,w,We,Hn);T.minFilter=T.magFilter=Be,T.needsUpdate=!0,this.cx=n.x0+n.nx*n.c/2,this.cz=n.y0+n.ny*n.c/2,this.rad=Math.hypot(n.nx,n.ny)*n.c/2,this.orb.x=this.cx,this.orb.z=this.cz;{let g=new le,y=new hn,E=n.nx*n.c/2,R=n.ny*n.c/2,U=0,P=F=>{let O=Math.sin(F*91.7)*4375.5;return O-Math.floor(O)};for(let F=0;F<32;F++){let O=F/32*6.283+P(F)*.15,H=5+P(F+50)*16,V=this.cx+Math.cos(O)*(E*1.3+H),N=this.cz+Math.sin(O)*(R*1.3+H),B=1.3+P(F+90)*2.6;for(let Z=0;Z<5;Z++){let k=B*(.36+.22*P(F*5+Z));g.compose(new G(V+(P(F*7+Z)-.5)*B*.8,B*(.35+.16*Z),N+(P(F*9+Z)-.5)*B*.8),y,new G(k,k*.85,k)),this.tree.setMatrixAt(U++,g)}}this.tree.instanceMatrix.needsUpdate=!0;let L=t.env==="street";this.tree.visible=!L,this.street.visible=L,this.street.position.set(n.x0+n.nx*n.c+11,7.35,this.cz),this.street.rotation.y=-Math.PI/2,this.ground.position.x=this.cx,this.ground.position.z=this.cz}e||(this.orb.d=this.rad*2.35,this.spawn()),this.bakeInit={box:new Float32Array(l),nb:l.length/9,x0:n.x0,z0:n.y0,x1:n.x0+n.nx*n.c,z1:n.y0+n.ny*n.c,h:s,n:r.pos.length/3,pos:new Float32Array(r.pos),nor:new Float32Array(r.nor),alb:new Float32Array(r.alb),lamps:x,cover:f,nx:n.nx,nz:n.ny,c:n.c,grids:r.g.map(g=>g.slice(0,3))},this.applySun(!1),this.bake(!0),this.setMode(this.mode)}poly(t,e,n,s,r,o){let a=n[1].map(y=>s(y[0],y[1])),l=0,c=n[2],h=n[3],u=Math.min(n[5]||0,h*.45),d=a.length;for(let y=0;y<d;y++){let E=(y+1)%d;l+=a[y][0]*a[E][1]-a[E][0]*a[y][1]}l<0&&a.reverse();let f=a.map((y,E)=>{let R=a[(E+1)%d],U=Math.hypot(R[0]-y[0],R[1]-y[1])||1;return[(R[1]-y[1])/U,-(R[0]-y[0])/U,U]}),M=a.map((y,E)=>{let R=f[(E+d-1)%d],U=f[E];if(R[0]*U[0]+R[1]*U[1]<.5)return null;let L=R[0]+U[0],F=R[1]+U[1],O=Math.hypot(L,F);return[L/O,F/O]}),_=a.map((y,E)=>{let R=f[(E+d-1)%d],U=f[E],P=R[0]+U[0],L=R[1]+U[1],F=Math.hypot(P,L)||1,O=u/Math.max(.4,F/2);return[y[0]-P/F*O,y[1]-L/F*O]}),m=c+h-u,p=c+h,b=0,x=e.strip(a,f,c,h,.5);for(let y=0;y<d;y++){let E=(y+1)%d,R=f[y],U=a[y],P=a[E],L=M[y]||R,F=M[E]||R,O=(N,B)=>x(y,N,B),H=(N,B,Z,k)=>{for(let J of[0,2,1,0,3,2])t.p.push(...N[J]),t.n.push(...B[J]),t.u.push(...Z[J]),t.l.push(...k[J])},V=.7071;H([[U[0],c,U[1]],[P[0],c,P[1]],[P[0],m,P[1]],[U[0],m,U[1]]],[[L[0],0,L[1]],[F[0],0,F[1]],[F[0],.15,F[1]],[L[0],.15,L[1]]],[[b,c],[b+R[2],c],[b+R[2],m],[b,m]],[O(0,0),O(1,0),O(1,1),O(0,1)]),u&&H([[U[0],m,U[1]],[P[0],m,P[1]],[_[E][0],p,_[E][1]],[_[y][0],p,_[y][1]]],[[L[0],.15,L[1]],[F[0],.15,F[1]],[F[0]*.2,1,F[1]*.2],[L[0]*.2,1,L[1]*.2]],[[b,m],[b+R[2],m],[b+R[2],p],[b,p]],[O(0,.8),O(1,.8),O(1,1),O(0,1)]),b+=R[2]}let v=Math.min(...a.map(y=>y[0])),A=Math.max(...a.map(y=>y[0])),S=Math.min(...a.map(y=>y[1])),w=Math.max(...a.map(y=>y[1])),T=e.grid([v,p,S],[A-v,0,0],[0,0,w-S],[0,1,0],.5,.16),g=Lr.triangulateShape(_.map(y=>new Bt(...y)),[]);for(let y of g){let[E,R,U]=y.map(L=>_[L]),P=(R[0]-E[0])*(U[1]-E[1])-(R[1]-E[1])*(U[0]-E[0])<0;for(let L of P?[E,R,U]:[E,U,R])t.p.push(L[0],p,L[1]),t.n.push(0,1,0),t.u.push(L[0],L[1]),t.l.push(...T((L[0]-v)/(A-v),(L[1]-S)/(w-S)))}if(!o)for(let E=S+.14/2;E<w;E+=.14){let R=null;for(let U=v+.14/2;U<A+.14;U+=.14){let P=U<A&&th(a,U,E);P&&R===null&&(R=U),!P&&R!==null&&(r((R+U-.14)/2,E,1,0,(U-R)/2-.02,.14/2,c+.01,p-.02),R=null)}}}async bake(t){if(!this.wk){let e=Zo;this.wk=new Worker(URL.createObjectURL(new Blob([e],{type:"text/javascript"}))),this.wk.onmessage=n=>{if(n.data.id!==this.bakeId)return;let s=n.data.out,r=Pe.uGI.value,o=r.image.data,a=this.A.W,l=kc.toHalfFloat;for(let[c,h,u,d,f]of this.A.g)for(let M=0;M<u;M++)for(let _=0;_<h;_++){let m=((f+M)*a+d+_)*4,p=(c+M*h+_)*3;o[m]=l(s[p]),o[m+1]=l(s[p+1]),o[m+2]=l(s[p+2]),o[m+3]=15360}r.needsUpdate=!0,Pe.uReady.value=1;{let c=this.A.pos,h=this.A.nor,u=this.Q.zones.map(()=>[0,0,0,0]);for(let d=0;d<c.length/3;d++){if(h[d*3+1]<-.5||c[d*3+1]>2.2)continue;let f=this.Q.at(c[d*3],c[d*3+2]),M=f<0?-1:this.Q.zone[f];if(M<0)continue;let _=u[M];_[0]+=s[d*3],_[1]+=s[d*3+1],_[2]+=s[d*3+2],_[3]++}this.zl=u.map(d=>[d[0]/(d[3]||1),d[1]/(d[3]||1),d[2]/(d[3]||1)]),this.expose(this.target())}this.envs={},this.envZone=null,this.dirty=2,this.onbake(!0)}}this.bakeId++,this.onbake(!1),this.wk.postMessage({id:this.bakeId,init:t?this.bakeInit:null,sun:this.sunV})}applySun(t){let{v:e,alt:n}=Z0(this.hour,this.decl,this.plan?.north||0);this.sunV=e;let s=Ht(Math.sin(n)*3+.25,0,1),r=Ht(1-n/.55,0,1),o=n>0?Ht(n/.08,0,1):0,a=new Ut(1,.95-.22*r,.87-.47*r);this.sun.color.copy(a),this.sun.intensity=6.5*o*(1-.45*r),this.sun.castShadow=o>0,Pe.uSunB.value.copy(a).multiplyScalar(this.sun.intensity*1.25),Pe.uSky.value.setRGB(1,.98,.95).multiplyScalar(9*s+.12),Pe.uLamp.value.setRGB(1,.88,.72).multiplyScalar(this.lamps?3.1*Math.pow(Math.max(1,(this.plan?.h||2.7)/2.75),1.7):0),this.mats.shade&&(this.mats.shade.emissiveIntensity=this.lamps?1.6:0,this.mats.bulb.color.setRGB(...this.lamps?[6,5,3.6]:[.75,.75,.73]));let l=this.target(),c=this.sky.material.uniforms;if(c.t.value.setRGB(.2,.42,.85).lerp(new Ut(.012,.02,.06),1-s),c.b.value.setRGB(.8,.88,.96).lerp(new Ut(1.1,.52,.22),r*s*.8).lerp(new Ut(.05,.06,.12),1-s),this.day=s,this.expose(l),this.rad){let h=this.rad+6,u=this.sun.shadow.camera;this.sun.target.position.set(this.cx,0,this.cz),this.sun.position.set(this.cx+e[0]*h,e[1]*h,this.cz+e[2]*h);let d=this.rad+1;u.left=-d,u.right=d,u.top=d,u.bottom=-d,u.near=.5,u.far=h*2+4,u.updateProjectionMatrix()}this.r.shadowMap.needsUpdate=!0,this.dirty=2,t&&this.bakeInit&&(clearTimeout(this.bt),this.bt=setTimeout(()=>this.bake(!1),160)),this.envs={},this.envZone=null}expose(t){this.expo=t,this.r.toneMappingExposure=t;let e=(.05+.95*this.day)/t,n=this.sky.material.uniforms,s=this.ground.material.uniforms,r=this.tree.material.uniforms;n.k.value=1.5/t,this.plan?.env==="street"?(s.c.value.setRGB(.3,.295,.285),this.street.material.color.setScalar(1.5*e)):s.c.value.setRGB(.34,.4,.22).multiplyScalar(1.15*e),s.f.value.copy(n.b.value).multiplyScalar(1.15/t),r.c.value.setRGB(.24,.33,.15).multiplyScalar(1.5*e),r.s.value.set(...this.sunV)}target(){if(this.mode==="orbit")return .5+.35*(1-(this.day??1));let t=this.zl?.[this.zoneHere()];if(!t)return 1;let e=t[0]*Pe.uSky.value.g+t[1]*Pe.uLamp.value.g+t[2]*Pe.uSunB.value.g;return Ht(1.6/Math.pow(Math.max(e,.02),.82),.35,5)}setStyle(t){this.style=t,this.materials(),this.root?.traverse(e=>{this.mats[e.userData.k]&&(e.material=this.mats[e.userData.k])}),this.envs={},this.envZone=null,this.dirty=2}spawn(){if(this.plan.start){this.pos=this.plan.start.slice(0,2),this.yaw=this.plan.start[2]*Math.PI/180,this.pitch=-.03;return}let t=this.Q,e=Math.max(0,t.zones.findIndex(r=>r.type==="living")),n=t.zones[e];if(!n){this.pos=[this.cx,this.cz];return}let s=-1;for(let r=0;r<t.N;r+=11){if(t.zone[r]!==e||this.clear[r]<.4)continue;let o=t.pos(r);for(let a=0;a<16;a++){let l=a*Math.PI/8,c=0;for(let u of[-.45,-.2,0,.2,.45]){let d=0;for(;d<9;){d+=.2;let f=t.at(o[0]-Math.sin(l+u)*d,o[1]-Math.cos(l+u)*d);if(f<0||t.solid[f]||t.reg[f]<2)break}c+=Math.min(d,7)}let h=Math.hypot(n.c[0]-(o[0]-Math.sin(l)*2.5),n.c[1]-(o[1]-Math.cos(l)*2.5));c-=h*2.2,c>s&&(s=c,this.pos=o,this.yaw=l)}}this.pitch=-.09}setMode(t){this.mode=t,this.path=null,this.tour=null,this.ceil&&(this.ceil.visible=t==="walk"),this.beam&&(this.beam.visible=t==="walk"),this.spots&&(this.spots.visible=t==="walk"),this.roof&&(this.roof.visible=t==="walk"),Pe.uOpen.value=t==="orbit"?.22:0,this.sunV&&this.expose(this.target()),this.r.shadowMap.needsUpdate=!0,this.scene.environment=null,this.envZone=null,this.dirty=2}fovFix(){let t=this.cam.aspect;this.cam.fov=this.mode==="orbit"?t<1?58:38:t<.8?84:66,this.cam.updateProjectionMatrix()}size(t,e){this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.dirty=2}zoneHere(){let t=this.Q.at(...this.pos);return t<0?-1:this.Q.zone[t]}env(t){if(!(t<0||!Pe.uReady.value)){if(!this.envs[t]){let e=new hs(128,{type:Hn}),n=new cs(.1,60,e),s=this.Q.zones[t].c;n.position.set(s[0],1.35,s[1]);let r=this.r.toneMapping;this.scene.environment=null,this.scene.add(n),n.update(this.r,this.scene),this.scene.remove(n),this.r.toneMapping=r,this.envs[t]=this.pm.fromCubemap(e.texture).texture,e.dispose()}this.scene.environment=this.envs[t]}}goTo(t,e){let n=ia(this.Q,this.clear,this.pos,[t,e]);return n&&n.length>1?(this.path={p:n,s:0},this.dirty=2,!0):!1}startTour(){let t=this.Q,e=t.zones.map((o,a)=>a).filter(o=>t.zones[o].area>2.4&&t.zones[o].type!=="store"),n=this.pos,s=[],r=o=>{let a=null,l=-1;for(let c=0;c<t.N;c+=5)if(t.zone[c]===o&&this.clear[c]>.27){let h=t.pos(c),u=Math.min(this.clear[c],.8)-.18*Math.hypot(h[0]-t.zones[o].c[0],h[1]-t.zones[o].c[1]);u>l&&(l=u,a=h)}return a};for(;e.length;){let o=-1,a=1e9,l;for(let c of e){let h=r(c);if(!h)continue;let u=ia(t,this.clear,n,h);if(!u)continue;let d=0;for(let f=1;f<u.length;f++)d+=Math.hypot(u[f][0]-u[f-1][0],u[f][1]-u[f-1][1]);d<a&&(a=d,o=c,l=u)}if(o<0)break;s.push({p:l,z:o}),n=l[l.length-1],e.splice(e.indexOf(o),1)}return s.length?(this.tour={legs:s,i:0,pan:0},this.path={p:s[0].p,s:0},!0):!1}tick(t){let e=this.cam;if(this.Q){if(this.mode==="orbit"){let n=this.orb;e.position.set(n.x+Math.sin(n.az)*Math.cos(n.el)*n.d,Math.sin(n.el)*n.d,n.z+Math.cos(n.az)*Math.cos(n.el)*n.d),e.lookAt(n.x,.6,n.z)}else{let n=this.keys,s=(n.f?1:0)-(n.b?1:0)-this.joy[1],r=(n.r?1:0)-(n.l?1:0)+this.joy[0];if((n.tl||n.tr)&&(this.yaw+=(n.tl?1:-1)*1.6*t,this.dirty=2),Math.abs(s)+Math.abs(r)>.05){this.path=null,this.tour&&(this.tour=null,this.ontour?.(!1));let l=(n.run?3:1.7)*t,c=(-Math.sin(this.yaw)*s+Math.cos(this.yaw)*r)*l,h=(-Math.cos(this.yaw)*s-Math.sin(this.yaw)*r)*l,u=(d,f)=>{let M=this.Q.at(d,f);return M>=0&&(this.clear[M]>.2||this.clear[M]>this.clear[this.Q.at(...this.pos)])};u(this.pos[0]+c,this.pos[1])&&(this.pos[0]+=c),u(this.pos[0],this.pos[1]+h)&&(this.pos[1]+=h),this.dirty=2}let o=(l,c)=>{let h=(l-this.yaw)%(2*Math.PI);return h>Math.PI&&(h-=2*Math.PI),h<-Math.PI&&(h+=2*Math.PI),this.yaw+=h*Math.min(1,c*t),Math.abs(h)};if(this.path){this.dirty=2;let l=this.path.p;this.path.s+=t*(this.tour?1.05:2);let c=this.path.s,h=1,u=_=>{let m=1;for(;m<l.length;m++){let p=Math.hypot(l[m][0]-l[m-1][0],l[m][1]-l[m-1][1]);if(_<=p||m===l.length-1){let b=Ht(_/(p||1),0,1);return[l[m-1][0]+(l[m][0]-l[m-1][0])*b,l[m-1][1]+(l[m][1]-l[m-1][1])*b,_>p&&m===l.length-1]}_-=p}return[...l[0],!0]},d=u(c),f=u(c+1.1);this.pos=[d[0],d[1]],Math.hypot(f[0]-d[0],f[1]-d[1])>.25&&o(Math.atan2(-(f[0]-d[0]),-(f[1]-d[1])),this.tour?2:3.5),this.pitch+=(-.07-this.pitch)*Math.min(1,2*t),d[2]&&(this.path=null,this.tour&&(this.tour.pan=0))}else if(this.tour){this.dirty=2;let l=this.tour;l.pan+=t;let c=Math.sin(Ht(l.pan/6,0,1)*Math.PI);this.yaw+=t*.95*c,l.pan>6&&(l.i++,l.i<l.legs.length?this.path={p:l.legs[l.i].p,s:0}:(this.tour=null,this.ontour?.(!1)))}e.position.set(this.pos[0],1.62,this.pos[1]),e.rotation.set(this.pitch,this.yaw,0);let a=this.zoneHere();a!==this.lastZ&&(this.lastZ=a,this.onroom(this.Q.zones[a])),a>=0&&a!==this.envZone&&Pe.uReady.value&&(this.envZone=a,this.env(a),this.dirty=2)}{let n=this.target();Math.abs(n-this.expo)>.012*n&&(this.expose(this.expo+(n-this.expo)*Math.min(1,t*2.6+.02)),this.dirty=Math.max(this.dirty,2))}this.dirty>0&&(this.dirty--,this.fovFix(),this.sky.position.copy(e.position),this.r.render(this.scene,e),this.onframe?.())}}pick(t,e){let n=new Nr;return n.setFromCamera(new Bt(t,e),this.cam),n.intersectObjects(this.root.children.filter(s=>s.visible&&s.userData.k!=="glassroof"&&s.userData.k!=="glass"&&s.userData.k!=="bulb"))[0]}project(t){let e=new G(...t).project(this.cam);return[e.x,e.y,e.z]}photo(t=2560){let e=new Bt;this.r.getSize(e);let n=this.r.getPixelRatio(),s=this.cam.aspect,r=s>1?t:Math.round(t*s),o=Math.round(r/s);this.r.setPixelRatio(1),this.r.setSize(r,o,!1),this.r.render(this.scene,this.cam);let a=document.createElement("canvas");return a.width=r,a.height=o,a.getContext("2d").drawImage(this.r.domElement,0,0),this.r.setPixelRatio(n),this.r.setSize(e.x,e.y,!1),this.dirty=2,new Promise(l=>a.toBlob(l,"image/jpeg",.93))}};var ht=i=>document.getElementById(i),Rt={plan:na(),id:null,sample:!0,dirty3:!1,view:"walk",dxf:null},eh,ce=(i,t=5e3)=>{clearTimeout(eh),ht("note").textContent=i,ht("note").hidden=!i,i&&t&&(eh=setTimeout(()=>ht("note").hidden=!0,t))},Jr={get(i){try{return localStorage.getItem(i)}catch{return null}},set(i,t){try{localStorage.setItem(i,t)}catch{}}},mt;try{mt=new Gr(ht("gl"))}catch(i){throw ce("\u05D4\u05D3\u05E4\u05D3\u05E4\u05DF \u05D4\u05D6\u05D4 \u05DC\u05D0 \u05EA\u05D5\u05DE\u05DA \u05D1\u05EA\u05DC\u05EA\u05BE\u05DE\u05DE\u05D3 (WebGL). \u05DB\u05D3\u05D0\u05D9 \u05DC\u05E0\u05E1\u05D5\u05EA \u05D3\u05E4\u05D3\u05E4\u05DF \u05D0\u05D7\u05E8.",0),i}var Rs=matchMedia("(pointer:coarse)").matches;ht("joy").hidden=!Rs;mt.onbake=i=>{i?ht("note").textContent.startsWith("\u05DE\u05D7\u05E9\u05D1")&&ce(Rs?"\u05D2\u05D5\u05E8\u05E8\u05D9\u05DD \u05DB\u05D3\u05D9 \u05DC\u05D4\u05E1\u05EA\u05DB\u05DC, \u05E0\u05D5\u05D2\u05E2\u05D9\u05DD \u05D1\u05E8\u05E6\u05E4\u05D4 \u05DB\u05D3\u05D9 \u05DC\u05DC\u05DB\u05EA.":"\u05D2\u05D5\u05E8\u05E8\u05D9\u05DD \u05DB\u05D3\u05D9 \u05DC\u05D4\u05E1\u05EA\u05DB\u05DC, \u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05E2\u05DC \u05D4\u05E8\u05E6\u05E4\u05D4 \u05D0\u05D5 \u05DE\u05E9\u05EA\u05DE\u05E9\u05D9\u05DD \u05D1\u05D7\u05E6\u05D9\u05DD \u05DB\u05D3\u05D9 \u05DC\u05DC\u05DB\u05EA."):ce("\u05DE\u05D7\u05E9\u05D1 \u05EA\u05D0\u05D5\u05E8\u05D4 \u05D8\u05D1\u05E2\u05D9\u05EA\u2026",0)};mt.onroom=i=>{ht("room").children[0].textContent=i?.name||"",ht("room").children[1].textContent=i?i.open?"\u05D7\u05DC\u05DC \u05E4\u05EA\u05D5\u05D7":`${i.area.toFixed(1)} \u05DE\u05F4\u05E8`:""};mt.ontour=i=>{ht("tour").textContent=i?"\u05E2\u05E6\u05D9\u05E8\u05EA \u05D4\u05E1\u05D9\u05D5\u05E8":"\u05E1\u05D9\u05D5\u05E8 \u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9"};var Jt=new Ns(ht("ed"),()=>{Rt.dirty3=!0,Rt.sample=!1,Uo()},Yi),Kr=i=>{try{mt.build(Rt.plan,i),Rt.dirty3=!1,J0()}catch(t){console.error(t),ce("\u05D1\u05E0\u05D9\u05D9\u05EA \u05D4\u05D3\u05D2\u05DD \u05E0\u05DB\u05E9\u05DC\u05D4. \u05DB\u05D3\u05D0\u05D9 \u05DC\u05D1\u05D3\u05D5\u05E7 \u05D0\u05EA \u05D4\u05E7\u05D9\u05E8\u05D5\u05EA \u05D1\u05DC\u05E9\u05D5\u05E0\u05D9\u05EA \u05F4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA\u05F4.",8e3)}},di=(i,t={})=>{Rt.plan=i,Rt.id=t.id||"p"+Date.now().toString(36)+Oe(),Rt.sample=!!t.sample,Jt.under=t.under||null,ht("under").hidden=!Jt.under,Rt.dxf=t.dxf||null,ht("layers").hidden=!Rt.dxf,ht("name").value=i.name,Jt.set(i),Yi(null),Io(),i.style&&[...ht("style").options].some(e=>e.value===i.style)&&(ht("style").value=i.style,mt.style!==i.style&&mt.setStyle(i.style)),lh(i),Kr(),Jt.fit(),!t.sample&&!t.loaded&&Uo()};function An(i){Rt.view=i;for(let e of document.querySelectorAll("[data-v]"))e.setAttribute("aria-pressed",e.dataset.v===i);let t=i==="plan";t&&ce(""),ht("ed").hidden=!t,ht("b2").hidden=ht("insp").hidden=!t,ht("b3").hidden=t,ht("gl").style.visibility=t?"hidden":"",ht("joy").hidden=!Rs||i!=="walk",ht("map").hidden=ht("room").hidden=i!=="walk",ht("tour").hidden=i!=="walk",Io(),t?(mt.path=mt.tour=null,mt.ontour(!1),Lo(),Jt.fit(),Yi(Jt.sel)):(Rt.dirty3&&Kr(!0),mt.setMode(i),Lo())}function Lo(){let i=document.querySelector("main").getBoundingClientRect();i.width<2||(Rt.view==="plan"?Jt.size(i.width,i.height):mt.size(i.width,i.height))}new ResizeObserver(Lo).observe(document.querySelector("main"));for(let i of document.querySelectorAll("[data-v]"))i.onclick=()=>An(i.dataset.v);var Po=performance.now(),$0=0;(function i(t){requestAnimationFrame(i);let e=Math.min(.06,(t-Po)/1e3||0);if(Po=t,Rt.view!=="plan"&&!document.hidden)try{mt.tick(e)}catch(n){$0++||console.error(n)}})(Po);var Wn=ht("gl"),fi=new Map,qr=0,Xr=0;Wn.onpointerdown=i=>{Wn.setPointerCapture(i.pointerId),fi.set(i.pointerId,[i.clientX,i.clientY]),fi.size===1?qr=0:Xr=0,mt.tour&&(mt.tour=null,mt.path=null,mt.ontour(!1))};Wn.onpointermove=i=>{let t=fi.get(i.pointerId);if(!t)return;let e=i.clientX-t[0],n=i.clientY-t[1];if(t[0]=i.clientX,t[1]=i.clientY,qr+=Math.abs(e)+Math.abs(n),qr<6)return;let s=mt.orb;if(fi.size===2){let[r,o]=[...fi.values()],a=Math.hypot(r[0]-o[0],r[1]-o[1]);Xr&&mt.mode==="orbit"&&(s.d=Ht(s.d*Xr/a,3,90)),Xr=a,mt.mode==="orbit"&&nh(e/2,n/2)}else if(mt.mode==="orbit")i.buttons===2||i.shiftKey?nh(e,n):(s.az-=e*.006,s.el=Ht(s.el+n*.006,.12,1.55));else{let r=Rs?.0052:.0036;mt.yaw+=e*r,mt.pitch=Ht(mt.pitch+n*r,-1.3,1.3)}mt.dirty=2};var nh=(i,t)=>{let e=mt.orb,n=e.d*.0013;e.x-=(Math.cos(e.az)*i+Math.sin(e.az)*t)*n,e.z-=(-Math.sin(e.az)*i+Math.cos(e.az)*t)*n};Wn.onpointerup=Wn.onpointercancel=i=>{if(!fi.delete(i.pointerId)||qr>=6||fi.size||i.type!=="pointerup")return;let e=Wn.getBoundingClientRect(),n=mt.pick((i.clientX-e.left)/e.width*2-1,1-(i.clientY-e.top)/e.height*2);if(n){if(Rt.meas)return K0(n.point);mt.mode==="walk"&&!mt.goTo(n.point.x,n.point.z)&&ce("\u05D0\u05D9 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D4\u05D2\u05D9\u05E2 \u05DC\u05E9\u05DD. \u05D0\u05D5\u05DC\u05D9 \u05D7\u05E1\u05E8\u05D4 \u05D3\u05DC\u05EA \u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA?")}};Wn.oncontextmenu=i=>i.preventDefault();Wn.addEventListener("wheel",i=>{i.preventDefault(),mt.mode==="orbit"&&(mt.orb.d=Ht(mt.orb.d*Math.exp(i.deltaY*.001),3,90),mt.dirty=2)},{passive:!1});var Yr={KeyW:"f",ArrowUp:"f",KeyS:"b",ArrowDown:"b",KeyA:"l",KeyD:"r",ArrowLeft:"tl",ArrowRight:"tr",ShiftLeft:"run"};addEventListener("keydown",i=>{if(!(/INPUT|SELECT/.test(i.target.tagName)||document.querySelector("dialog[open]"))){if(Rt.view==="plan"){(i.key==="Delete"||i.key==="Backspace")&&(i.preventDefault(),Jt.del()),(i.ctrlKey||i.metaKey)&&i.code==="KeyZ"&&(i.preventDefault(),Jt.undo());return}Rt.view==="walk"&&Yr[i.code]&&(mt.keys[Yr[i.code]]=!0,i.preventDefault())}});addEventListener("keyup",i=>{Yr[i.code]&&(mt.keys[Yr[i.code]]=!1)});addEventListener("blur",()=>mt.keys={});var Tn=ht("joy"),ah=i=>{let t=Tn.getBoundingClientRect(),e=(i.clientX-t.left)/t.width*2-1,n=(i.clientY-t.top)/t.height*2-1,s=Math.max(1,Math.hypot(e,n));e/=s,n/=s,mt.joy=[e,n],Tn.firstChild.style.transform=`translate(${e*34}px,${n*34}px)`};Tn.onpointerdown=i=>{Tn.setPointerCapture(i.pointerId),ah(i)};Tn.onpointermove=i=>Tn.hasPointerCapture(i.pointerId)&&ah(i);Tn.onpointerup=Tn.onpointercancel=()=>{mt.joy=[0,0],Tn.firstChild.style.transform=""};var Gn,Qe=1,Es=0,Ts=0;function J0(){let i=ht("map"),t=mt.Q,e=t.nx*t.c-1.4,n=t.ny*t.c-1.4;Qe=(innerWidth<700?108:160)/Math.max(e,n),Es=t.x0+.7,Ts=t.y0+.7;let r=Math.ceil(e*Qe),o=Math.ceil(n*Qe);i.width=r*2,i.height=o*2,i.style.width=r+"px",i.style.height=o+"px",Gn=document.createElement("canvas"),Gn.width=r*2,Gn.height=o*2;let a=Gn.getContext("2d");a.scale(2,2),a.strokeStyle="#141414";for(let l of Rt.plan.walls){let c=se(l),h=0;a.lineWidth=Math.max(1.5,l.t*Qe);for(let u of[...tn(Rt.plan,l),{a:c.L,b:0}])a.beginPath(),a.moveTo((l.x1+c.ux*h-Es)*Qe,(l.y1+c.uy*h-Ts)*Qe),a.lineTo((l.x1+c.ux*u.a-Es)*Qe,(l.y1+c.uy*u.a-Ts)*Qe),a.stroke(),h=u.b}}mt.onframe=()=>{if(mt.mode==="walk"&&Gn){let i=ht("map").getContext("2d");i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,Gn.width,Gn.height),i.drawImage(Gn,0,0),i.scale(2,2);let t=(mt.pos[0]-Es)*Qe,e=(mt.pos[1]-Ts)*Qe,n=-mt.yaw-Math.PI/2;i.fillStyle="#d2351244",i.beginPath(),i.moveTo(t,e),i.arc(t,e,26,n-.55,n+.55),i.fill(),i.fillStyle="#d23512",i.beginPath(),i.arc(t,e,4.5,0,7),i.fill()}oh()};ht("map").onclick=i=>{mt.goTo(i.offsetX/Qe+Es,i.offsetY/Qe+Ts)||ce("\u05D0\u05D9\u05DF \u05D3\u05E8\u05DA \u05E4\u05E0\u05D5\u05D9\u05D4 \u05DC\u05E0\u05E7\u05D5\u05D3\u05D4 \u05D4\u05D6\u05D0\u05EA.")};var on=[],Io=()=>{on=[],oh()};function K0(i){on.length===2&&(on=[]),on.push([i.x,i.y,i.z]),mt.dirty=2,ce(on.length===1?"\u05E2\u05DB\u05E9\u05D9\u05D5 \u05E0\u05D5\u05D2\u05E2\u05D9\u05DD \u05D1\u05E0\u05E7\u05D5\u05D3\u05D4 \u05D4\u05E9\u05E0\u05D9\u05D9\u05D4.":`\u05D4\u05DE\u05E8\u05D7\u05E7: ${Math.hypot(...on[0].map((t,e)=>t-on[1][e])).toFixed(2)} \u05DE\u05F3`,8e3)}function oh(){let i=ht("meas");if(!on.length){i.childNodes.length&&i.replaceChildren();return}let t=i.getBoundingClientRect(),e=on.map(n=>mt.project(n)).map(n=>[(n[0]+1)/2*t.width,(1-n[1])/2*t.height,n[2]]);if(e.some(n=>n[2]>1))return i.replaceChildren();i.innerHTML=e.map(n=>`<circle cx="${n[0]}" cy="${n[1]}" r="6" fill="#d23512" stroke="#fff" stroke-width="2"/>`).join("")+(e[1]?`<line x1="${e[0][0]}" y1="${e[0][1]}" x2="${e[1][0]}" y2="${e[1][1]}" stroke="#d23512" stroke-width="3"/><text x="${(e[0][0]+e[1][0])/2}" y="${(e[0][1]+e[1][1])/2-12}" text-anchor="middle" font-size="20" font-weight="700" fill="#fff" stroke="#141414" stroke-width="5" paint-order="stroke">${Math.hypot(...on[0].map((n,s)=>n-on[1][s])).toFixed(2)} m</text>`:"")}var lh=i=>{mt.lamps=i.env==="street"||mt.lamps&&!i.env,ht("lamps").setAttribute("aria-pressed",mt.lamps)},Zi=(i,t)=>i.setAttribute("aria-pressed",t);ht("tour").onclick=()=>{mt.tour?(mt.tour=mt.path=null,mt.ontour(!1)):mt.startTour()?(ce(""),mt.ontour(!0)):ce("\u05DC\u05D0 \u05E0\u05DE\u05E6\u05D0 \u05DE\u05E1\u05DC\u05D5\u05DC \u05D1\u05D9\u05DF \u05D4\u05D7\u05D3\u05E8\u05D9\u05DD. \u05DB\u05D3\u05D0\u05D9 \u05DC\u05D1\u05D3\u05D5\u05E7 \u05E9\u05D9\u05E9 \u05D3\u05DC\u05EA\u05D5\u05EA \u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA.")};ht("style").onchange=i=>{mt.setStyle(i.target.value),Jr.set("plan3d-style",i.target.value)};ht("lamps").onclick=()=>{mt.lamps=!mt.lamps,Zi(ht("lamps"),mt.lamps),mt.applySun(!1)};ht("furn").onclick=()=>{mt.furn=!mt.furn,Zi(ht("furn"),mt.furn),Kr(!0)};ht("hour").oninput=i=>{mt.hour=+i.target.value,ht("hourv").textContent=`${Math.floor(mt.hour)}:${String(Math.round(mt.hour%1*60)).padStart(2,"0")}`,mt.applySun(!0)};ht("season").onchange=i=>{mt.decl=+i.target.value,mt.applySun(!0)};ht("measure").onclick=()=>{Rt.meas=!Rt.meas,Zi(ht("measure"),Rt.meas),Io(),mt.dirty=2,Rt.meas&&ce("\u05E0\u05D5\u05D2\u05E2\u05D9\u05DD \u05D1\u05E9\u05EA\u05D9 \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05D1\u05D7\u05DC\u05DC \u05DB\u05D3\u05D9 \u05DC\u05DE\u05D3\u05D5\u05D3 \u05D1\u05D9\u05E0\u05D9\u05D4\u05DF.")};for(let i of document.querySelectorAll("[data-t]"))i.onclick=()=>{Jt.tool=i.dataset.t;for(let t of document.querySelectorAll("[data-t]"))Zi(t,t===i);ce({sel:"",wall:"\u05D2\u05D5\u05E8\u05E8\u05D9\u05DD \u05DE\u05EA\u05D7\u05D9\u05DC\u05EA \u05D4\u05E7\u05D9\u05E8 \u05D5\u05E2\u05D3 \u05E1\u05D5\u05E4\u05D5.",label:"\u05E0\u05D5\u05D2\u05E2\u05D9\u05DD \u05D1\u05DE\u05E8\u05DB\u05D6 \u05D4\u05D7\u05D3\u05E8."}[Jt.tool]??"\u05E0\u05D5\u05D2\u05E2\u05D9\u05DD \u05D1\u05E7\u05D9\u05E8 \u05D1\u05DE\u05E7\u05D5\u05DD \u05D4\u05E8\u05E6\u05D5\u05D9.")};ht("undo").onclick=()=>Jt.undo();ht("fit").onclick=()=>Jt.fit();ht("under").onclick=()=>{Jt.showU=!Jt.showU,Zi(ht("under"),Jt.showU),Jt.draw()};ht("name").onchange=()=>{Rt.plan.name=ht("name").value.trim()||"\u05E4\u05E8\u05D5\u05D9\u05E7\u05D8",Rt.sample=!1,Uo()};function Yi(i,t){let e=ht("insp");if(t&&e.contains(document.activeElement))return;e.replaceChildren();let n=i&&Jt.get(),s=(a,l,c,h,u=.01)=>{let d=document.createElement("label"),f=document.createElement("input");f.type="number",f.id=a,f.step=u,f.value=+c.toFixed(3),f.inputMode="decimal",f.onchange=()=>{let M=parseFloat(f.value);Number.isFinite(M)&&h(M)},d.append(l,f),e.append(d)},r=(a,l,c)=>{let h=document.createElement("button");h.textContent=a,h.onclick=l,c!==void 0&&Zi(h,c),e.append(h)},o=(a,l,c)=>h=>{Jt.snap(),n[a]=Ht(h,l,c),Jt.changed()};if(!n){s("i-h","\u05D2\u05D5\u05D1\u05D4 \u05EA\u05E7\u05E8\u05D4 (\u05DE\u05F3)",Rt.plan.h,l=>{Jt.snap(),Rt.plan.h=Ht(l,2,6),Jt.changed()}),s("i-n","\u05DB\u05D9\u05D5\u05D5\u05DF \u05E6\u05E4\u05D5\u05DF (\u05DE\u05E2\u05DC\u05D5\u05EA)",Rt.plan.north,l=>{Jt.snap(),Rt.plan.north=l,Jt.changed()},5);let a=document.createElement("span");a.textContent="\u05D1\u05D5\u05D7\u05E8\u05D9\u05DD \u05E7\u05D9\u05E8 \u05D0\u05D5 \u05E4\u05EA\u05D7 \u05DB\u05D3\u05D9 \u05DC\u05E9\u05E0\u05D5\u05EA \u05DE\u05D9\u05D3\u05D5\u05EA.",e.append(a);return}if(i.k==="wall"){let a=se(n).L;s("i-l","\u05D0\u05D5\u05E8\u05DA (\u05DE\u05F3)",a,l=>l>.1&&Jt.length(n,l)),s("i-t","\u05E2\u05D5\u05D1\u05D9 (\u05DE\u05F3)",n.t,o("t",.04,1)),r("\u05DB\u05D9\u05D5\u05DC \u05DB\u05DC \u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05DC\u05E4\u05D9 \u05D4\u05D0\u05D5\u05E8\u05DA",()=>{if(ht("i-c"))return;let c=document.createElement("label"),h=document.createElement("input");h.type="number",h.id="i-c",h.step=.01,c.append("\u05D4\u05D0\u05D5\u05E8\u05DA \u05D4\u05D0\u05DE\u05D9\u05EA\u05D9 (\u05DE\u05F3)",h),e.append(c),h.focus(),h.onchange=()=>{let u=parseFloat(h.value);u>.1&&(Jt.scale(u/se(n).L),Yi(i),ce("\u05DB\u05DC \u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05D4\u05D5\u05EA\u05D0\u05DE\u05D4 \u05DC\u05E7\u05E0\u05D4 \u05D4\u05DE\u05D9\u05D3\u05D4."))},c.scrollIntoView({inline:"nearest"})})}else if(i.k==="op"){let a=document.createElement("select");a.id="i-k",a.setAttribute("aria-label","\u05E1\u05D5\u05D2");for(let[l,c]of[["door","\u05D3\u05DC\u05EA"],["gdoor","\u05D3\u05DC\u05EA \u05D6\u05DB\u05D5\u05DB\u05D9\u05EA"],["window","\u05D7\u05DC\u05D5\u05DF"],["slide","\u05D5\u05D9\u05D8\u05E8\u05D9\u05E0\u05D4"],["open","\u05E4\u05EA\u05D7"]])a.add(new Option(c,l,!1,n.type===l));a.onchange=()=>{Jt.snap(),n.type=a.value,Jt.changed(),Yi(i)},e.append(a),s("i-w","\u05E8\u05D5\u05D7\u05D1",n.len,o("len",.3,12)),n.type==="window"&&s("i-s","\u05E1\u05E3",n.sill,o("sill",0,3)),s("i-e","\u05D2\u05D5\u05D1\u05D4 \u05E2\u05DC\u05D9\u05D5\u05DF",Math.min(n.head,Rt.plan.h),o("head",.3,9)),(n.type==="door"||n.type==="gdoor")&&(r("\u05D4\u05D9\u05E4\u05D5\u05DA \u05E6\u05D9\u05E8",()=>{Jt.snap(),n.flip=!n.flip,Jt.changed()}),r("\u05D4\u05D9\u05E4\u05D5\u05DA \u05DB\u05D9\u05D5\u05D5\u05DF",()=>{Jt.snap(),n.side=!n.side,Jt.changed()}))}else{let a=document.createElement("input");a.type="text",a.id="i-m",a.value=n.name,a.maxLength=40,a.setAttribute("aria-label","\u05E9\u05DD \u05D4\u05D7\u05D3\u05E8"),a.setAttribute("list","names"),a.onchange=()=>{Jt.snap(),n.name=a.value.trim()||"\u05D7\u05D3\u05E8",Jt.changed()};let l=document.createElement("datalist");l.id="names";for(let c of["\u05E1\u05DC\u05D5\u05DF","\u05DE\u05D8\u05D1\u05D7","\u05E4\u05D9\u05E0\u05EA \u05D0\u05D5\u05DB\u05DC","\u05D7\u05D3\u05E8 \u05D4\u05D5\u05E8\u05D9\u05DD","\u05D7\u05D3\u05E8 \u05D9\u05DC\u05D3\u05D9\u05DD","\u05D7\u05D3\u05E8 \u05E8\u05D7\u05E6\u05D4","\u05E9\u05D9\u05E8\u05D5\u05EA\u05D9\u05DD","\u05DE\u05DE\u05F4\u05D3","\u05D7\u05D3\u05E8 \u05E2\u05D1\u05D5\u05D3\u05D4","\u05DE\u05E1\u05D3\u05E8\u05D5\u05DF","\u05DE\u05D7\u05E1\u05DF","\u05DE\u05E8\u05E4\u05E1\u05EA"])l.append(new Option(c));e.append(a,l)}r("\u05DE\u05D7\u05D9\u05E7\u05D4",()=>Jt.del())}for(let i of document.querySelectorAll("dialog"))i.addEventListener("click",t=>{t.target.closest("[data-x]")&&i.close()});ht("open").onclick=()=>ht("dOpen").showModal();ht("file").onchange=i=>{let t=i.target.files[0];i.target.value="",t&&Do(t)};for(let i of[ht("drop"),document.body])i.addEventListener("dragover",t=>{t.preventDefault(),ht("drop").classList.add("on")}),i.addEventListener("drop",t=>{t.preventDefault(),t.stopPropagation(),ht("drop").classList.remove("on");let e=t.dataTransfer.files[0];e&&Do(e)});ht("blank").onclick=()=>{ht("dOpen").close();let i=fn({name:"\u05E4\u05E8\u05D5\u05D9\u05E7\u05D8 \u05D7\u05D3\u05E9",walls:[{id:"a",x1:0,y1:0,x2:5,y2:0,t:.2},{id:"b",x1:5,y1:0,x2:5,y2:4,t:.2},{id:"c",x1:5,y1:4,x2:0,y2:4,t:.2},{id:"d",x1:0,y1:4,x2:0,y2:0,t:.2}],ops:[{w:"c",p:1,len:.9,type:"door",head:2.1},{w:"a",p:2.5,len:1.8,type:"window",sill:.9,head:2.2}],labels:[{x:2.5,y:2,name:"\u05E1\u05DC\u05D5\u05DF"}]});di(i),An("plan")};async function Do(i){let t=i.name.replace(/\.[^.]+$/,""),e=i.name.split(".").pop().toLowerCase();ht("dOpen").close();try{if(e==="dwg")return ce("\u05E7\u05D5\u05D1\u05E5 DWG \u05E6\u05E8\u05D9\u05DA \u05DC\u05E9\u05DE\u05D5\u05E8 \u05E7\u05D5\u05D3\u05DD \u05DB\u05BEDXF: \u05D1\u05EA\u05D5\u05DB\u05E0\u05EA \u05D4\u05E9\u05E8\u05D8\u05D5\u05D8 \u05D1\u05D5\u05D7\u05E8\u05D9\u05DD \u05F4\u05E9\u05DE\u05D9\u05E8\u05D4 \u05D1\u05E9\u05DD\u05F4 \u05D5\u05D0\u05D6 DXF.",12e3);if(e==="json"){let n=JSON.parse(await i.text());return di(fn(n)),An("walk")}if(e==="dxf"){let n=new Uint8Array(await i.arrayBuffer());if(new TextDecoder().decode(n.slice(0,22)).startsWith("AutoCAD Binary"))return ce("\u05D6\u05D4 DXF \u05D1\u05D9\u05E0\u05D0\u05E8\u05D9. \u05E6\u05E8\u05D9\u05DA \u05DC\u05E9\u05DE\u05D5\u05E8 \u05D0\u05D5\u05EA\u05D5 \u05DB\u05BEDXF \u05E8\u05D2\u05D9\u05DC (ASCII).",12e3);let s=new TextDecoder().decode(n);s.includes("\uFFFD")&&(s=new TextDecoder("windows-1255").decode(n));let r=Wo(s);r.name=t,(!r.found||!ch(r))&&hh(r);return}if(e==="pdf"||i.type==="application/pdf")return sh(await j0(i),t);if(i.type.startsWith("image/"))return sh(await Q0(i),t);ce("\u05D4\u05E7\u05D5\u05D1\u05E5 \u05D4\u05D6\u05D4 \u05DC\u05D0 \u05E0\u05EA\u05DE\u05DA. \u05D0\u05E4\u05E9\u05E8 DXF, PDF, JPG \u05D0\u05D5 PNG.",8e3)}catch(n){console.error(n),ht("dRun").close(),ce(n.message==="not-dxf"||n.message==="empty-dxf"?"\u05DC\u05D0 \u05E0\u05DE\u05E6\u05D0\u05D5 \u05E7\u05D5\u05D5\u05D9\u05DD \u05D1\u05E7\u05D5\u05D1\u05E5 \u05D4\u05BEDXF.":"\u05DC\u05D0 \u05D4\u05E6\u05DC\u05D7\u05EA\u05D9 \u05DC\u05E4\u05EA\u05D5\u05D7 \u05D0\u05EA \u05D4\u05E7\u05D5\u05D1\u05E5. \u05D9\u05D9\u05EA\u05DB\u05DF \u05E9\u05D4\u05D5\u05D0 \u05E4\u05D2\u05D5\u05DD \u05D0\u05D5 \u05DE\u05D5\u05D2\u05DF.",9e3)}}function ch(i){let t=Xo(i,i.layers.filter(e=>e.on).map(e=>e.name),i.name||"\u05E4\u05E8\u05D5\u05D9\u05E7\u05D8");return t.walls.length<3?!1:(di(t,{dxf:i}),An("plan"),ce(`\u05E0\u05E7\u05E8\u05D0\u05D5 ${t.walls.length} \u05E7\u05D9\u05E8\u05D5\u05EA \u05D5\u05BE${t.ops.length} \u05E4\u05EA\u05D7\u05D9\u05DD \u05D1\u05DE\u05D9\u05D3\u05D5\u05EA \u05D4\u05E9\u05E8\u05D8\u05D5\u05D8.${i.guessed?" \u05D9\u05D7\u05D9\u05D3\u05D5\u05EA \u05D4\u05DE\u05D9\u05D3\u05D4 \u05DC\u05D0 \u05D4\u05D5\u05D2\u05D3\u05E8\u05D5 \u05D1\u05E7\u05D5\u05D1\u05E5, \u05DB\u05D3\u05D0\u05D9 \u05DC\u05D1\u05D3\u05D5\u05E7 \u05D0\u05D5\u05E8\u05DA \u05E9\u05DC \u05E7\u05D9\u05E8 \u05D0\u05D7\u05D3.":""}${t.single?" \u05D4\u05E7\u05D9\u05E8\u05D5\u05EA \u05DE\u05E9\u05D5\u05E8\u05D8\u05D8\u05D9\u05DD \u05D1\u05E7\u05D5 \u05D9\u05D7\u05D9\u05D3, \u05DC\u05DB\u05DF \u05D4\u05E2\u05D5\u05D1\u05D9 \u05E0\u05E7\u05D1\u05E2 \u05DC\u05BE15 \u05E1\u05F4\u05DE.":""}`,12e3),!0)}function hh(i){ht("layp").textContent=i.found?"\u05D0\u05DC\u05D4 \u05D4\u05E9\u05DB\u05D1\u05D5\u05EA \u05E9\u05D6\u05D5\u05D4\u05D5 \u05DB\u05E7\u05D9\u05E8\u05D5\u05EA. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E9\u05E0\u05D5\u05EA.":"\u05DC\u05D0 \u05D6\u05D5\u05D4\u05EA\u05D4 \u05E9\u05DB\u05D1\u05EA \u05E7\u05D9\u05E8\u05D5\u05EA \u05DC\u05E4\u05D9 \u05D4\u05E9\u05DD. \u05DE\u05E1\u05DE\u05E0\u05D9\u05DD \u05D0\u05EA \u05D4\u05E9\u05DB\u05D1\u05D5\u05EA \u05E9\u05D1\u05D4\u05DF \u05DE\u05E9\u05D5\u05E8\u05D8\u05D8\u05D9\u05DD \u05D4\u05E7\u05D9\u05E8\u05D5\u05EA.",ht("lays").replaceChildren(...i.layers.map((t,e)=>{let n=document.createElement("label");n.className="lay";let s=document.createElement("input");s.type="checkbox",s.id="lay"+e,s.checked=t.on,s.onchange=()=>t.on=s.checked;let r=document.createElement("span");r.textContent=t.name;let o=document.createElement("small");return o.textContent=t.n+" \u05E7\u05D5\u05D5\u05D9\u05DD",n.append(s,r,o),n})),ht("layok").onclick=()=>{ch(i)?ht("dLay").close():ht("layp").textContent="\u05DC\u05D0 \u05E0\u05DE\u05E6\u05D0\u05D5 \u05DE\u05E1\u05E4\u05D9\u05E7 \u05E7\u05D9\u05E8\u05D5\u05EA \u05D1\u05E9\u05DB\u05D1\u05D5\u05EA \u05D4\u05D0\u05DC\u05D4. \u05DB\u05D3\u05D0\u05D9 \u05DC\u05E0\u05E1\u05D5\u05EA \u05E9\u05DB\u05D1\u05D5\u05EA \u05D0\u05D7\u05E8\u05D5\u05EA."},ht("dLay").showModal()}ht("layers").onclick=()=>hh(Rt.dxf);var ih=i=>new Promise((t,e)=>{let n=document.createElement("script");n.src=i,n.onload=t,n.onerror=e,document.head.append(n)});async function j0(i){uh("\u05E4\u05D5\u05EA\u05D7 \u05D0\u05EA \u05D4\u05BEPDF","");let t=location.pathname.replace(/\/?(index\.html)?$/,"/");window.pdfjsLib||(await ih(t+"pdf.min.js"),await ih(t+"pdf.worker.min.js"));let e=await pdfjsLib.getDocument({data:await i.arrayBuffer()}).promise,n=await e.getPage(1),s=n.getViewport({scale:1}),r=Math.sqrt(9e6/(s.width*s.height)),o=n.getViewport({scale:r}),a=document.createElement("canvas");a.width=o.width,a.height=o.height;let l=a.getContext("2d");return l.fillStyle="#fff",l.fillRect(0,0,a.width,a.height),await n.render({canvasContext:l,viewport:o}).promise,e.numPages>1&&(Rt.pages=e.numPages),a}async function Q0(i){let t=await createImageBitmap(i),e=Math.min(1,Math.sqrt(9e6/(t.width*t.height))),n=document.createElement("canvas");n.width=t.width*e,n.height=t.height*e;let s=n.getContext("2d");return s.fillStyle="#fff",s.fillRect(0,0,n.width,n.height),s.drawImage(t,0,0,n.width,n.height),n}function tg(i){let t=Math.min(1,700/Math.max(i.width,i.height)),e=document.createElement("canvas");e.width=i.width*t,e.height=i.height*t;let n=e.getContext("2d");n.drawImage(i,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height).data,r=1e9,o=1e9,a=-1,l=-1;for(let _=0;_<e.height;_++)for(let m=0;m<e.width;m++){let p=(_*e.width+m)*4;s[p]+s[p+1]+s[p+2]<600&&(r=Math.min(r,m),a=Math.max(a,m),o=Math.min(o,_),l=Math.max(l,_))}if(a<0)return i;let c=10,h=Math.max(0,(r-c)/t),u=Math.max(0,(o-c)/t),d=Math.min(i.width,(a+c)/t)-h,f=Math.min(i.height,(l+c)/t)-u,M=document.createElement("canvas");return M.width=d,M.height=f,M.getContext("2d").drawImage(i,-h,-u),M}var Zr;function uh(i,t){ht("runh").textContent=i,ht("runp").textContent=t,ht("dRun").open||ht("dRun").showModal()}ht("stop").onclick=()=>{Zr?.abort(),ht("dRun").close()};ht("dRun").addEventListener("cancel",()=>Zr?.abort());var eg=(i,t)=>`You are an expert at reading architectural floor plans. Image 1 is a floor plan, ${i} x ${t} pixels. Image 2 is the same picture with a labelled pixel grid every 100 px, to help you read coordinates. Digitise ONE floor (the largest plan if several). All coordinates are pixels of the ${i} x ${t} picture, origin top-left, x right, y down. Precision matters: aim for an error under 3 px.

Reply with only this JSON:
{"walls":[{"x1":0,"y1":0,"x2":0,"y2":0,"t":10}],
"openings":[{"type":"door|window|slide|open","x1":0,"y1":0,"x2":0,"y2":0,"hinge":[0,0],"swing":[0,0]}],
"rooms":[{"name":"","x":0,"y":0}],
"dimensions":[{"x1":0,"y1":0,"x2":0,"y2":0,"meters":0.0}]}

walls: centre lines, t = thickness in px. Every structural and partition wall, exterior and interior. One wall runs straight THROUGH its doors and windows, never cut at an opening. Ends meet the centre lines of the walls they join. Do not include furniture, stairs, dimension lines, text, or the sheet frame. Close every room.
openings: the two ends of the gap on the wall. door = hinged; hinge = hinge point, swing = tip of the open leaf. slide = floor-to-ceiling glazing or a balcony door. window = window. open = passage with no door.
rooms: the name as written on the plan (keep its language; if none, name it in Hebrew by its fixtures) and a point inside the room, clear of walls.
dimensions: only dimension strings printed on the plan whose two end points you can locate exactly. Convert to metres (365 or 3.65 -> 3.65; 3650 -> 3.65). Give up to 8, the longest and clearest. If there are none give [].`;async function sh(i,t){let e=tg(i),n=Math.min(1,Math.sqrt(112e4/(e.width*e.height)),1500/Math.max(e.width,e.height)),s=document.createElement("canvas");s.width=Math.round(e.width*n),s.height=Math.round(e.height*n);let r=s.getContext("2d",{willReadFrequently:!0});r.imageSmoothingQuality="high",r.drawImage(e,0,0,s.width,s.height);let o=r.getImageData(0,0,s.width,s.height).data,a=new Uint8Array(s.width*s.height);for(let h=0;h<a.length;h++)a[h]=255-(o[h*4]*.3+o[h*4+1]*.59+o[h*4+2]*.11);uh("Claude \u05E7\u05D5\u05E8\u05D0 \u05D0\u05EA \u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA","\u05DE\u05D0\u05EA\u05E8 \u05E7\u05D9\u05E8\u05D5\u05EA, \u05E4\u05EA\u05D7\u05D9\u05DD, \u05D7\u05D3\u05E8\u05D9\u05DD \u05D5\u05DE\u05D9\u05D3\u05D5\u05EA. \u05D6\u05D4 \u05DC\u05D5\u05E7\u05D7 \u05D1\u05E2\u05E8\u05DA \u05D3\u05E7\u05D4 \u05E2\u05D3 \u05E9\u05EA\u05D9\u05D9\u05DD.");let l=h=>({cv:e,s:h*n**1,x:0,y:0}),c="";try{let h=await ig();if(!h)throw c="\u05D1\u05D0\u05EA\u05E8 \u05D4\u05D6\u05D4 \u05D0\u05D9\u05DF \u05D6\u05D9\u05D4\u05D5\u05D9 \u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9 \u05E9\u05DC PDF \u05D5\u05EA\u05DE\u05D5\u05E0\u05D5\u05EA.",0;let u=(await h.limits().catch(()=>null))?.images;if(!u)throw c="\u05E7\u05E8\u05D9\u05D0\u05EA \u05EA\u05DE\u05D5\u05E0\u05D5\u05EA \u05D0\u05D9\u05E0\u05D4 \u05D6\u05DE\u05D9\u05E0\u05D4 \u05D1\u05D7\u05E9\u05D1\u05D5\u05DF \u05D4\u05D6\u05D4.",0;let d=document.createElement("canvas");d.width=s.width,d.height=s.height;let f=d.getContext("2d");f.drawImage(s,0,0),f.font="700 13px Arial",f.lineWidth=1;for(let[A,S]of[[s.width,1],[s.height,0]])for(let w=0;w<A;w+=100)f.strokeStyle="rgba(255,0,60,.4)",f.beginPath(),S?(f.moveTo(w,0),f.lineTo(w,s.height)):(f.moveTo(0,w),f.lineTo(s.width,w)),f.stroke(),f.fillStyle="#e0002f",S?f.fillText(w,w+2,12):f.fillText(w,2,w+12);let M=A=>new Promise(S=>A.toBlob(S,"image/png")),_=[await M(s),await M(d)].slice(0,u.maxCount||1);Zr=new AbortController;let m=Date.now(),p=setInterval(()=>{ht("runp").textContent=`\u05DE\u05D0\u05EA\u05E8 \u05E7\u05D9\u05E8\u05D5\u05EA, \u05E4\u05EA\u05D7\u05D9\u05DD, \u05D7\u05D3\u05E8\u05D9\u05DD \u05D5\u05DE\u05D9\u05D3\u05D5\u05EA. \u05E2\u05D1\u05E8\u05D5 ${Math.round((Date.now()-m)/1e3)} \u05E9\u05E0\u05D9\u05D5\u05EA.`},1e3),b;try{b=await h.json(eg(s.width,s.height),{images:_,modelTier:"complex",signal:Zr.signal})}finally{clearInterval(p)}let x=qo(b,{w:s.width,h:s.height,d:a},t),v=x.scale;ht("dRun").close(),di(x,{under:{cv:e,s:v.sc*n,x:-x.off[0],y:-x.off[1]}}),An("plan"),ce(`\u05D6\u05D5\u05D4\u05D5 ${x.walls.length} \u05E7\u05D9\u05E8\u05D5\u05EA \u05D5\u05BE${x.ops.length} \u05E4\u05EA\u05D7\u05D9\u05DD. `+(v.from==="dims"&&v.good>=2?`\u05E7\u05E0\u05D4 \u05D4\u05DE\u05D9\u05D3\u05D4 \u05E0\u05E7\u05D1\u05E2 \u05DC\u05E4\u05D9 ${v.good} \u05DE\u05D9\u05D3\u05D5\u05EA \u05E9\u05DB\u05EA\u05D5\u05D1\u05D5\u05EA \u05D1\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA. \u05DB\u05D3\u05D0\u05D9 \u05DC\u05D4\u05E9\u05D5\u05D5\u05EA \u05DC\u05EA\u05DE\u05D5\u05E0\u05D4 \u05E9\u05D1\u05E8\u05E7\u05E2.`:"\u05E7\u05E0\u05D4 \u05D4\u05DE\u05D9\u05D3\u05D4 \u05DE\u05E9\u05D5\u05E2\u05E8: \u05D1\u05D5\u05D7\u05E8\u05D9\u05DD \u05E7\u05D9\u05E8 \u05E9\u05D0\u05D5\u05E8\u05DB\u05D5 \u05D9\u05D3\u05D5\u05E2 \u05D5\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05F4\u05DB\u05D9\u05D5\u05DC \u05DB\u05DC \u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA\u05F4.")+(Rt.pages?" \u05E0\u05E7\u05E8\u05D0 \u05D4\u05E2\u05DE\u05D5\u05D3 \u05D4\u05E8\u05D0\u05E9\u05D5\u05DF \u05D1\u05DC\u05D1\u05D3.":""),16e3),Rt.pages=0}catch(h){if(ht("dRun").close(),h?.code==="cancelled")return;h&&console.error(h),c||={rate_limited:"\u05D4\u05D2\u05E2\u05EA \u05DC\u05DE\u05D2\u05D1\u05DC\u05EA \u05D4\u05E9\u05D9\u05DE\u05D5\u05E9 \u05D1\u05BEClaude \u05DB\u05E8\u05D2\u05E2.",not_granted:"\u05DC\u05D0 \u05E0\u05D9\u05EA\u05DF \u05D0\u05D9\u05E9\u05D5\u05E8 \u05DC\u05D4\u05E9\u05EA\u05DE\u05E9 \u05D1\u05BEClaude.",invalid_json:"Claude \u05DC\u05D0 \u05D4\u05E6\u05DC\u05D9\u05D7 \u05DC\u05E7\u05E8\u05D5\u05D0 \u05D0\u05EA \u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05D4\u05D6\u05D0\u05EA."}[h?.code]||"\u05D4\u05E7\u05E8\u05D9\u05D0\u05D4 \u05D4\u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9\u05EA \u05DC\u05D0 \u05D4\u05E6\u05DC\u05D9\u05D7\u05D4.";let u=12/e.width,d=fn({name:t});di(d,{under:{cv:e,s:u,x:0,y:0}}),An("plan"),ce(c+" \u05D4\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05DE\u05D5\u05E6\u05D2\u05EA \u05DB\u05E8\u05E7\u05E2 \u05D5\u05D0\u05E4\u05E9\u05E8 \u05DC\u05E9\u05E8\u05D8\u05D8 \u05E2\u05DC\u05D9\u05D4 \u05E7\u05D9\u05E8\u05D5\u05EA, \u05D5\u05D0\u05D6 \u05DC\u05DB\u05D9\u05D9\u05DC \u05DC\u05E4\u05D9 \u05D0\u05D5\u05E8\u05DA \u05D9\u05D3\u05D5\u05E2.",16e3)}}var ng={},$r=i=>ng[i]||=Promise.race([window.claude?.use?claude.use(i).catch(()=>null):null,new Promise(t=>setTimeout(t,15e3,null))]),ig=()=>$r("sample"),rh;function Uo(){clearTimeout(rh),rh=setTimeout(async()=>{if(Rt.sample)return;let i={name:Rt.plan.name,at:Date.now(),json:JSON.stringify({...Rt.plan,off:void 0,scale:void 0,single:void 0})};Jr.set("plan3d-last",JSON.stringify({id:Rt.id,...i}));let t=Rt.id,e=await fh();if(e)try{await e.doc(t).set(i)}catch(n){console.warn("save",n?.code)}},900)}var sg,fh=()=>sg||=(async()=>{let[i,t]=await Promise.all([$r("db"),$r("user")]),e=i&&t&&await t.id().catch(()=>null);return e?i.collection("data/users/"+e):null})();ht("projects").onclick=async()=>{let i=ht("list"),t=ht("projp");i.replaceChildren(),t.textContent="\u05D8\u05D5\u05E2\u05DF\u2026",ht("dProj").showModal();let e=(o,a,l)=>{let c=document.createElement("button"),h=document.createElement("b"),u=document.createElement("span");h.textContent=o,u.textContent=a,c.append(h,u),c.onclick=()=>{ht("dProj").close(),l()},i.append(c)},n=(o,a)=>{try{di(fn(JSON.parse(a.json)),{id:o,loaded:!0}),An("walk")}catch{ce("\u05D4\u05E4\u05E8\u05D5\u05D9\u05E7\u05D8 \u05D4\u05D6\u05D4 \u05DC\u05D0 \u05E0\u05E4\u05EA\u05D7.")}},s=[],r=await fh();if(r)try{s=(await r.get()).docs.map(o=>[o.id,o.data()]).filter(o=>o[1]?.json),t.textContent=s.length?"\u05D4\u05E4\u05E8\u05D5\u05D9\u05E7\u05D8\u05D9\u05DD \u05E9\u05DE\u05D5\u05E8\u05D9\u05DD \u05D1\u05D0\u05D5\u05E4\u05DF \u05E4\u05E8\u05D8\u05D9 \u05D1\u05D7\u05E9\u05D1\u05D5\u05DF \u05E9\u05DC\u05DA. \u05EA\u05DE\u05D5\u05E0\u05EA \u05D4\u05E8\u05E7\u05E2 \u05DC\u05D0 \u05E0\u05E9\u05DE\u05E8\u05EA.":"\u05E2\u05D5\u05D3 \u05D0\u05D9\u05DF \u05E4\u05E8\u05D5\u05D9\u05E7\u05D8\u05D9\u05DD \u05E9\u05DE\u05D5\u05E8\u05D9\u05DD. \u05DB\u05DC \u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05E9\u05DE\u05E2\u05DC\u05D9\u05DD \u05E0\u05E9\u05DE\u05E8\u05EA \u05DB\u05D0\u05DF."}catch{t.textContent="\u05DC\u05D0 \u05E0\u05D9\u05EA\u05DF \u05DC\u05D8\u05E2\u05D5\u05DF \u05DB\u05E8\u05D2\u05E2 \u05D0\u05EA \u05D4\u05E4\u05E8\u05D5\u05D9\u05E7\u05D8\u05D9\u05DD."}else{let o=Jr.get("plan3d-last");if(o)try{let a=JSON.parse(o);s=[[a.id,a]]}catch{}t.textContent="\u05D4\u05E9\u05DE\u05D9\u05E8\u05D4 \u05DB\u05D0\u05DF \u05D4\u05D9\u05D0 \u05D1\u05D3\u05E4\u05D3\u05E4\u05DF \u05D4\u05D6\u05D4 \u05D1\u05DC\u05D1\u05D3. \u05D4\u05E4\u05E8\u05D5\u05D9\u05E7\u05D8 \u05D4\u05D0\u05D7\u05E8\u05D5\u05DF:"}s.sort((o,a)=>a[1].at-o[1].at);for(let[o,a]of s)e(a.name,new Date(a.at).toLocaleDateString("he-IL"),()=>n(o,a));e("\u05D3\u05D9\u05E8\u05D4 \u05DC\u05D3\u05D5\u05D2\u05DE\u05D4","",()=>{di(na(),{sample:!0}),An("walk")})};$r("downloads").then(i=>{if(!i&&self===top&&(i={save:async({filename:n,data:s})=>{let r=new File([s],n,{type:s.type});if(Rs&&navigator.canShare?.({files:[r]}))return navigator.share({files:[r]}).catch(()=>{});let o=document.createElement("a");o.href=URL.createObjectURL(r),o.download=n,o.click(),setTimeout(()=>URL.revokeObjectURL(o.href),9e3)}}),!i)return;ht("photo").hidden=ht("json").hidden=!1;let t=async(n,s)=>{try{await i.save({filename:n,data:s})}catch(r){r?.code&&ce("\u05D4\u05E7\u05D5\u05D1\u05E5 \u05DC\u05D0 \u05E0\u05E9\u05DE\u05E8.")}},e=()=>(Rt.plan.name||"plan").replace(/[^\p{L}\p{N} _-]/gu,"").trim()||"plan";ht("photo").onclick=async()=>t(e()+".jpg",await mt.photo()),ht("json").onclick=()=>t(e()+".json",new Blob([JSON.stringify({...Rt.plan,off:void 0,scale:void 0})],{type:"application/json"}))});var Wr=Jr.get("plan3d-style");Wr&&["spec","light","dark","white"].includes(Wr)&&(mt.style=Wr,ht("style").value=Wr);var rg=location.pathname.replace(/\/?(index\.html)?$/,"/"),As=location.hash.match(/^#([a-z0-9-]+)\.([\w-]{43})$/);if(As)try{let i=await(await fetch(`${rg}p/${As[1]}.bin`)).arrayBuffer(),t=await crypto.subtle.importKey("raw",Uint8Array.from(atob(As[2].replace(/-/g,"+").replace(/_/g,"/")),e=>e.charCodeAt(0)),"AES-GCM",!1,["decrypt"]);Rt.plan=fn(JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:i.slice(0,12)},t,i.slice(12))))),Rt.plan.style&&(mt.style=Rt.plan.style,ht("style").value=Rt.plan.style)}catch(i){console.error(i),ce("\u05D4\u05E7\u05D9\u05E9\u05D5\u05E8 \u05DC\u05EA\u05D5\u05DB\u05E0\u05D9\u05EA \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF \u05D0\u05D5 \u05DC\u05D0 \u05DE\u05DC\u05D0.",9e3)}lh(Rt.plan);Rt.plan.env&&(Rt.id=As?"link-"+As[1]:null);ht("name").value=Rt.plan.name;Jt.set(Rt.plan);An("walk");Kr();Yi(null);/^(app\.test|localhost)$/.test(location.hostname)&&(window.__t={S:Rt,st:mt,ed:Jt,take:Do,note:ce});
