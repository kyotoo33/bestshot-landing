/* Bestshot · Happy New Year 2027
   The tree is ray traced once per string of lamps, under white light. Here the strings are mixed, tinted and moved live,
   so a lamp that changes colour also changes the needles and glass around it. One textured quad, some points, no libraries.
   It is the first section of the home page: index.html writes an empty <section id="newyear"> above the normal opening, and
   this file fills it, inside a shadow root so neither page's styles can touch the other. Scrolling pours the light down the
   tree and out of the bottom of the frame, into the opening below. Nothing is loaded or drawn while the section is off screen. */
(function(){
var B='newyear/',D=document,W=window,sec=D.getElementById('newyear');if(!sec||!sec.attachShadow){if(sec)sec.remove();return}
/* links back to the top of the page now mean this section */
function tops(){[].forEach.call(D.querySelectorAll('a[href="#top"]'),function(a){a.setAttribute('href','#newyear')})}
tops();D.addEventListener('DOMContentLoaded',tops);
var ff=D.createElement('style');ff.textContent=[['Greeting','greeting',300,'italic'],['Display','display',400,'normal'],['Note','note',400,'italic'],['Text','text',500,'normal']].map(function(f){return'@font-face{font-family:"NY '+f[0]+'";src:url('+B+'fonts/newsreader-'+f[1]+'.woff2) format("woff2");font-weight:'+f[2]+';font-style:'+f[3]+';font-display:block}'}).join('');D.head.appendChild(ff);
var sh=sec.attachShadow({mode:'open'}),css=D.createElement('link');css.rel='stylesheet';css.href=B+'ny.css';css.onload=start;css.onerror=function(){sec.remove()};sh.appendChild(css);
function start(){
var calm=W.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
var WISH=['May you find the one this year.','A person, a place, or a really good bowl of soup.'];
var root=D.createElement('div');root.className='ny';
root.innerHTML='<div class="air"></div><div class="yr" aria-hidden="true"><svg viewBox="0 0 2013 1500"><defs><linearGradient id="y20" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#F3F0E9" stop-opacity=".34"/><stop offset=".55" stop-color="#F6E2BC" stop-opacity=".72"/><stop offset="1" stop-color="#FFE7BD"/></linearGradient></defs><path fill="url(#y20)" d="M777 1410 956 1126H974L878 1500H868L795 1480H36V1464L449 969Q562 833 624 734Q686 634 710 559Q735 484 735 419Q735 283 649 201Q564 120 424 120Q332 120 254 153Q176 186 117 264Q58 343 22 478L0 474Q47 255 168 143Q289 30 465 30Q582 30 669 76Q756 123 804 204Q853 285 853 391Q853 444 841 494Q829 543 795 605Q760 667 691 755Q623 842 508 970L118 1408L120 1380H810ZM1515 1468Q1634 1468 1719 1389Q1805 1309 1850 1159Q1896 1008 1896 797Q1896 623 1870 487Q1843 351 1793 256Q1742 161 1670 112Q1598 62 1508 62Q1388 62 1303 142Q1218 221 1172 371Q1126 521 1126 733Q1126 907 1153 1043Q1179 1179 1230 1274Q1280 1369 1352 1418Q1424 1468 1515 1468ZM1512 30Q1661 30 1774 122Q1887 214 1950 379Q2013 544 2013 763Q2013 983 1950 1148Q1887 1314 1774 1407Q1661 1500 1510 1500Q1361 1500 1248 1408Q1136 1316 1073 1151Q1010 986 1010 767Q1010 547 1072 382Q1135 216 1249 123Q1362 30 1512 30Z"/></svg><svg viewBox="0 0 2013 1500"><defs><linearGradient id="y27" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#F3F0E9" stop-opacity=".34"/><stop offset=".55" stop-color="#F6E2BC" stop-opacity=".72"/><stop offset="1" stop-color="#FFE7BD"/></linearGradient></defs><path fill="url(#y27)" d="M777 1410 956 1126H974L878 1500H868L795 1480H36V1464L449 969Q562 833 624 734Q686 634 710 559Q735 484 735 419Q735 283 649 201Q564 120 424 120Q332 120 254 153Q176 186 117 264Q58 343 22 478L0 474Q47 255 168 143Q289 30 465 30Q582 30 669 76Q756 123 804 204Q853 285 853 391Q853 444 841 494Q829 543 795 605Q760 667 691 755Q623 842 508 970L118 1408L120 1380H810ZM1213 151 1258 114 1136 422H1119L1156 0H1164L1253 50H2013V65L1541 1480H1411L1966 105L1964 151Z"/></svg></div><canvas aria-hidden="true"></canvas>'+
 '<h2 aria-label="Happy New Year 2027"><span aria-hidden="true">Happy</span> <span aria-hidden="true" style="--i:1">New</span> <span aria-hidden="true" style="--i:2">Year</span></h2><p class="wish">'+WISH.join(' ')+'</p><p class="cue" aria-hidden="true">Scroll<b></b></p>'+
 '<button class="gift" aria-haspopup="dialog"><i></i><span>Open your gift</span></button>'+
 '<div class="box" hidden><div class="wrap" role="dialog" aria-modal="true" aria-labelledby="wish" tabindex="-1"><div class="card"><p id="wish"><b>'+WISH[0].replace('find ','find<br>').replace('one ','one<br>')+'</b> <span>'+WISH[1]+'</span></p><img src="img/mark.svg" alt="" width="96" height="96"></div><i class="r"></i><i class="w"></i><i class="y"></i><i class="b"></i><button class="shut" aria-label="Close the gift"><svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 4l12 12M16 4L4 16"/></svg></button></div></div>';
sh.appendChild(root);
var $=function(s){return root.querySelector(s)},cv=$('canvas'),yr=$('.yr');
/* the day ends while the page is open: the next look at this section brings the normal page back */
D.addEventListener('visibilitychange',function(){if(!D.hidden&&!W.__nyKeep&&scrollY<innerHeight){var d=new Date();if(d.getDate()!==1||d.getMonth()!==0||d.getFullYear()!==2027)location.reload()}});
function show(){root.classList.add('lit','said','ready')}
/* ———— the gift: the thread ornament at the foot of the tree, wrapped in the three colours ———— */
var openY=0,GIFT=[.493,.81],gb=$('.gift'),box=$('.box'),wrap=$('.wrap'),plain=calm,shutT=0;if(plain)root.classList.add('plain');
function open(){clearTimeout(shutT);box.hidden=false;void box.offsetWidth;box.classList.add('on');root.classList.add('opened');D.documentElement.classList.add('ny-gift');auto=false;openY=scrollY;change(1,GIFT[0],GIFT[1]);wrap.focus({preventScroll:true})}
function shut(){if(box.hidden||!box.classList.contains('on'))return;box.classList.remove('on');D.documentElement.classList.remove('ny-gift');shutT=setTimeout(function(){box.hidden=true},760);root.classList.remove('opened');auto=!calm;next=T+9;gb.focus({preventScroll:true})}
gb.onclick=open;$('.shut').onclick=shut;box.addEventListener('click',function(e){if(e.target===box)shut()});
D.addEventListener('keydown',function(e){if(box.hidden)return;if(e.key==='Escape')shut();if(e.key==='Tab'){e.preventDefault();$('.shut').focus()}});
/* ———— the way down: how far the page has moved past this section, in screens ———— */
var open1=D.getElementById('top'),gone=0,drain=0,T=0,next=1e9,auto=!calm;
function cl(x){return Math.max(0,Math.min(1,x))}
function pour(){if(calm)return;var y=Math.max(0,-sec.getBoundingClientRect().top/(vh||1));if(y===gone)return;gone=y;
 /* the light leaves from the star down; the words go first, the year and the room follow */
 drain=cl((y-.04)/1.18);if(open1)open1.style.setProperty('--edge',(1-cl((y-1.15)/.35)).toFixed(3));var st=root.style;st.setProperty('--words',(1-cl((y-.05)/.3)).toFixed(3));st.setProperty('--year',(1-cl((y-.04)/.42)).toFixed(3));st.setProperty('--air',(1-cl((y-.12)/.8)).toFixed(3));
 root.classList.toggle('moving',y>.02);root.classList.toggle('going',y>.16);if(plain||!gl)st.setProperty('--drain',drain.toFixed(3));
 if(root.classList.contains('opened')&&Math.abs(scrollY-openY)>vh*.08)shut()}
/* where the picture sits: the tree fills the height on wide screens and the width on tall ones */
var Q={},vw,vh,dpr,scale=1;
/* one set of lines: the star clears the site's own header, every outer edge sits on the margin m, the bottom row runs from
   the greeting's capital height to its baseline, and the year is drawn from its own ink, equally far from the tree on both sides */
var YR=1500/2013,CAP=.715,GREET=6.65,CUE=52;
function place(){vw=root.clientWidth;vh=root.clientHeight;var nv=D.querySelector('#nav'),top=nv?nv.offsetTop+nv.offsetHeight:0,tall=vw<=vh,m,S,row,h,H,y,yw,yh,ym;
 if(tall){m=Math.round(Math.max(20,vw*.052));S=Math.min((vw-2*m)/GREET,vh*.1,124);row=Math.round(S*CAP);
  var need=m+CUE+row+(plain?70:0)+(vw>560?86:52),star=top+Math.max(22,vh*.03);h=Math.min(vw*1.74,(vh-need-star)/.71);y=star-h*.1+(vh-need-star-h*.71)*.5;
  yw=vw/2-m-h*.095;yh=yw*YR;ym=y+h*.235}
 else{h=(vh*.862-top)/.762;H=h/1.075;y=top+vh*.053-h*.1;m=Math.round(Math.max(Math.min(56,Math.max(28,vw*.034)),vw/2-vh*1.08));
  S=Math.min(vw*.056,vh*.1,116,(vw/2-m-H*.14)/GREET);row=Math.round(S*CAP);yh=Math.min((vw/2-m-H*.205)*YR,H*.47);yw=yh/YR;ym=y+h*.416}
 Q={w:h*.8,h:h,x:(vw-h*.8)/2,y:y};
 var s=2*Math.round(Math.min(vw*.76,540,vh*.52)/2),v={s:s,g:Math.max(4,Math.round(s*.013)),m:m,S:S,row:row,yw:yw,yh:yh,yt:ym-yh/2,ring:Math.max(52,h*.092)};
 for(var k in v)root.style.setProperty('--'+k,v[k].toFixed(2)+'px');root.classList.toggle('tall',tall);root.classList.toggle('slim',vw<=560&&tall);
 dpr=Math.min(W.devicePixelRatio||1,2);var most=2.6e6;if(vw*vh*dpr*dpr>most)dpr=Math.sqrt(most/(vw*vh));dpr*=scale;
 cv.width=Math.round(vw*dpr);cv.height=Math.round(vh*dpr);
 /* the gift label: beside the ornament, on the middle line of the bottom row (wide) or just under the branches (tall) */
 var gx=Q.x+GIFT[0]*h*.8,gy=y+GIFT[1]*h;gb.style.transform='translate('+gx.toFixed(1)+'px,'+gy.toFixed(1)+'px)';root.style.setProperty('--gx',(gx-vw/2).toFixed(1)+'px');root.style.setProperty('--gy',(gy-vh/2+s*.05).toFixed(1)+'px');
 root.style.setProperty('--lr',(gx+m-vw).toFixed(1)+'px');root.style.setProperty('--lx',(h*.062).toFixed(1)+'px');root.style.setProperty('--ly',(tall?h*.028:vh-m-row/2-gy).toFixed(1)+'px')}
function still(){plain=true;root.classList.add('plain');var i=new Image();i.className='still';i.alt='';i.src=B+'still.webp';i.onload=show;place();i.style.cssText='left:'+Q.x+'px;top:'+Q.y+'px;width:'+Q.w+'px;height:'+Q.h+'px';cv.parentNode.replaceChild(i,cv);
 W.addEventListener('scroll',pour,{passive:true});W.addEventListener('resize',function(){cv=D.createElement('canvas');place();gone=-1;pour();i.style.cssText='left:'+Q.x+'px;top:'+Q.y+'px;width:'+Q.w+'px;height:'+Q.h+'px'});gone=-1;pour();setTimeout(show,2500)}
var o={alpha:true,premultipliedAlpha:true,antialias:false,depth:false,powerPreference:'high-performance'},gl=null,g2=false;
try{gl=cv.getContext('webgl2',o);g2=!!gl;gl=gl||cv.getContext('webgl',o)}catch(e){}

/* ———— shaders ———— */
var VS='attribute vec2 p;uniform vec4 q;varying vec2 u;void main(){u=p;gl_Position=vec4((q.x+p.x*q.z)*2.-1.,1.-(q.y+p.y*q.w)*2.,0.,1.);}';
/* light(): how much of the pour has reached this height, and which palette the wave has brought there */
var LIB='uniform float front,wave,T,amb,drain;uniform vec2 hit,ptr;uniform vec3 a0[3],a1[3];uniform float touch;'+
 'float lit(float y){float m=y>.862?1.724-y:y;return smoothstep(m-.05,m+.10,front)*(1.-smoothstep(m-.03,m+.16,drain));}'+
 'float crest(float y){float m=y>.862?1.724-y:y;float d=(front-m-.03)/.07;return exp(-d*d);}'+
 'float turn(vec2 u){float d=length((u-hit)*vec2(.8,1.));return smoothstep(d-.09,d+.03,wave);}'+
 'float rim(vec2 u){float d=(length((u-hit)*vec2(.8,1.))-wave)/.06;return exp(-d*d);}'+
 'float near(vec2 u){vec2 d=(u-ptr)*vec2(.8,1.);return touch*exp(-dot(d,d)/.011);}';
var FS='precision highp float;varying vec2 u;uniform sampler2D K,S,A,B,C,M;uniform vec2 par;uniform vec3 br;'+LIB+
 'vec3 un(vec3 c){return c*c*4.;}'+
 'float rn(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}'+
 'void main(){float z=texture2D(M,u).g;vec2 v=u+par*(z-.52)*step(u.y,.86);z=texture2D(M,v).g;v=u+par*(z-.52)*step(u.y,.86);float m=texture2D(M,v).r;'+
 'float on=lit(v.y),t=turn(v),k=1.+.8*crest(v.y)+.9*rim(v)*step(.01,wave)*step(wave,1.9)+1.5*near(v);'+
 'vec3 c=un(texture2D(K,v).rgb)*vec3(.70,.95,.98)*amb+un(texture2D(S,v).rgb)*vec3(1.,.70,.36)*br.z*3.;'+
 'vec3 w=un(texture2D(A,v).rgb)*mix(a0[0],a1[0],t)+un(texture2D(B,v).rgb)*mix(a0[1],a1[1],t)+un(texture2D(C,v).rgb)*mix(a0[2],a1[2],t);'+
 'c+=w*on*k*1.25;float df=drain-min(v.y,.862);c+=w*vec3(1.,.8,.5)*exp(-df*df*160.)*step(.001,drain)*.9;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));'+
 'vec2 e=smoothstep(vec2(.02,0.),vec2(.30,.03),v)*smoothstep(vec2(.02,0.),vec2(.30,.15),1.-v);float f=mix(e.x*e.y,1.,m);c=max(c-.045*(1.-m),0.)*f;'+
 'c+=(rn(gl_FragCoord.xy)-.5)/255.*2.*f;gl_FragColor=vec4(max(c,0.),m);}';
var VP='attribute vec4 a;attribute vec3 b;uniform vec4 q;uniform vec2 par,res;uniform float px;varying vec3 c;varying float g;'+LIB+
 'void main(){vec2 u=a.xy-par*(a.z*.5);float r=b.z,on=lit(a.y);int k=int(b.x+.5);float t=turn(a.xy);'+
 'vec3 p0=k==0?a0[0]:k==1?a0[1]:a0[2],p1=k==0?a1[0]:k==1?a1[1]:a1[2];c=mix(p0,p1,t);c/=max(c.r,max(c.g,c.b));'+
 'float tw=.74+.26*sin(T*(.7+1.7*r)+r*40.);tw=mix(tw,1.6,smoothstep(.985,1.,sin(T*(.23+.2*r)+r*91.)));'+
 'float s=on*tw*(1.+1.6*crest(a.y)+1.3*rim(a.xy)*step(.01,wave)*step(wave,1.9)+1.5*near(a.xy));g=s*(.35+.65*b.y);'+
 'gl_Position=vec4((q.x+u.x*q.z)*2.-1.,1.-(q.y+u.y*q.w)*2.,0.,1.);gl_PointSize=min(px*(.030+.016*fract(r*7.))*(.75+.25*s),90.);}';
var FP='precision mediump float;varying vec3 c;varying float g;void main(){vec2 d=gl_PointCoord-.5;float r=length(d)*2.;if(r>1.)discard;float e=1.-r;'+
 'float core=exp(-r*r*95.),halo=exp(-r*r*15.)*.34+e*e*e*.10;gl_FragColor=vec4((c*c*.4+c*.6)*halo*g+mix(c,vec3(1.),.72)*core*min(g*1.5,1.6),0.);}';
/* snow: small, far, and only bright where the tree lights it */
var VF='attribute vec4 a;uniform vec2 res;uniform float T,front,asp,dim;uniform vec4 q;varying float g;varying float s;void main(){float z=a.z;'+
 'vec2 p=vec2(fract(a.x+sin(T*.13*(1.+a.w)+a.w*30.)*.022+T*.004*(z-.3)),fract(a.y+T*(.012+.026*z)));vec2 d=(p-vec2(.5,.5))*vec2(asp,1.);'+
 'g=dim*(.10+.75*exp(-dot(d,d)*4.2)*smoothstep(0.,1.,front))*(.35+.65*z)*smoothstep(0.,.06,p.y)*smoothstep(1.,.86,p.y);s=z;gl_Position=vec4(p.x*2.-1.,1.-p.y*2.,0.,1.);gl_PointSize=(1.6+4.2*z*z)*res.x;}';
var FF='precision mediump float;varying float g;varying float s;void main(){float r=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.15,r)*g*.62;gl_FragColor=vec4(vec3(1.,.95,.86)*a,0.);}';
/* the star's own glow, long thin rays */
var VG='attribute vec2 p;uniform vec4 q;uniform vec2 st,par;varying vec2 u;void main(){u=p*2.-1.;vec2 c=vec2(q.x+st.x*q.z,q.y+st.y*q.w)+u*vec2(.27*q.z,.216*q.w);gl_Position=vec4(c.x*2.-1.,1.-c.y*2.,0.,1.);}';
var FG='precision highp float;varying vec2 u;uniform float s,T;void main(){float r=length(u);float h=exp(-r*r*26.)*.55+exp(-r*5.2)*.22;'+
 'float x=exp(-abs(u.x)*170.)*exp(-abs(u.y)*4.2)+exp(-abs(u.y)*170.)*exp(-abs(u.x)*5.4);vec2 d=vec2(u.x+u.y,u.x-u.y)*.7071;float y=exp(-abs(d.x)*190.)*exp(-abs(d.y)*10.)+exp(-abs(d.y)*190.)*exp(-abs(d.x)*10.);'+
 'float b=(h+x*.62+y*.34)*s*(.94+.06*sin(T*1.7))*smoothstep(1.,.55,r);gl_FragColor=vec4(b*vec3(1.,.80,.50)+exp(-r*r*900.)*s,0.);}';
function prog(v,f){var p=gl.createProgram();[[35633,v],[35632,f]].forEach(function(x){var s=gl.createShader(x[0]);gl.shaderSource(s,x[1]);gl.compileShader(s);if(!gl.getShaderParameter(s,35713))throw Error(gl.getShaderInfoLog(s));gl.attachShader(p,s)});
 gl.linkProgram(p);if(!gl.getProgramParameter(p,35714))throw Error(gl.getProgramInfoLog(p));var u={};return{p:p,u:function(n){return n in u?u[n]:(u[n]=gl.getUniformLocation(p,n))},a:function(n){return gl.getAttribLocation(p,n)}}}
var PT,PL,PF,PG,quad,lampB,snowB,nL=0,nF=0,star=[.5,.1];
function buf(d){var b=gl.createBuffer();gl.bindBuffer(34962,b);gl.bufferData(34962,new Float32Array(d),35044);return b}
function attr(p,n,s,st,of){var l=p.a(n);if(l<0)return;gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,s,5126,false,st*4,of*4)}
var NAMES=['K','S','A','B','C','M'];
function load(n,i){return new Promise(function(y,x){var m=new Image();m.onload=function(){(m.decode?m.decode().catch(function(){}):Promise.resolve()).then(function(){y(m)})};m.onerror=x;m.src=B+n+'.webp'})}
function up(m,i){var t=gl.createTexture();gl.activeTexture(33984+i);gl.bindTexture(3553,t);gl.pixelStorei(37443,0);gl.texImage2D(3553,0,6407,6407,5121,m);
 gl.texParameteri(3553,10242,33071);gl.texParameteri(3553,10243,33071);gl.texParameteri(3553,10240,9729);if(g2){gl.generateMipmap(3553);gl.texParameteri(3553,10241,9987)}else gl.texParameteri(3553,10241,9729)}
function init(im,pts){PT=prog(VS,FS);PL=prog(VP,FP);PF=prog(VF,FF);PG=prog(VG,FG);quad=buf([0,0,1,0,0,1,1,1]);star=pts.star;
 var L=[];pts.lamps.forEach(function(l,i){L.push(l[0],l[1],l[2],0,l[3],l[4],(i*.61803)%1)});nL=pts.lamps.length;lampB=buf(L);
 var F=[];nF=calm?0:(vw<700?90:170);for(var i=0;i<nF;i++)F.push(Math.random(),Math.random(),Math.pow(Math.random(),1.6),Math.random());snowB=buf(F.length?F:[0,0,0,0]);im.forEach(up);gl.enable(3042)}
/* ———— palettes: one colour per string of lamps, linear light ———— */
var WARM=[1,.56,.20,1,.62,.27,1,.50,.16],COL=[1.7,.13,.06,1.5,.80,.13,.21,.46,1.95],ICE=[1,.93,.90,.90,.92,1,1,.96,.86],PAL=[WARM,COL,ICE],
 from=WARM.slice(),to=WARM.slice(),mode=0,wave=2,wait=null,hit=[.5,.1];
/* the lights change by themselves, slowly: a new colour spreads as a ring from the star, or from the gift when it is opened */
function change(m,x,y){mode=m;if(wave<2){wait=[m,x,y];return}wait=null;if(to===PAL[m])return;from=to;to=PAL[m];hit=[x,y];wave=calm?2:0;if(calm)draw(9)}
/* ———— hand ———— */
var pt=[.5,.5],pw=0,pwT=0,mx=0,my=0,sx=0,sy=0;
root.addEventListener('pointermove',function(e){pt=[(e.clientX-Q.x)/Q.w,(e.clientY-Q.y)/Q.h];pwT=1;mx=e.clientX/vw-.5;my=e.clientY/vh-.5},{passive:true});
root.addEventListener('pointerleave',function(){pwT=0});root.addEventListener('pointerup',function(e){if(e.pointerType!=='mouse')pwT=0});root.addEventListener('pointercancel',function(){pwT=0});
/* ———— frame ———— */
function ease(x){x=Math.max(0,Math.min(1,x));return x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2}
function draw(t){gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(16384);
 var q=[Q.x/vw,Q.y/vh,Q.w/vw,Q.h/vh],front=calm?1.2:-.12+1.22*ease((t-1.0)/3.2),amb=calm?1:.05+.95*ease((t-1.4)/3.2),st=calm?.8:(1-Math.pow(1-Math.max(0,Math.min(1,(t-.25)/.9)),3))*(1+.9*Math.exp(-Math.pow((t-1.05)/.35,2)))*.8;
 var dr=-.05+drain*1.12;amb*=1-cl((drain-.15)/.8);st*=1-cl(drain/.16);var par=calm?[0,0]:[(-sx*.030+Math.sin(t*.42)*.0055),-sy*.010];yr.style.transform='translate3d('+(par[0]*Q.w*-1.1).toFixed(2)+'px,'+(par[1]*Q.h*-1.1).toFixed(2)+'px,0)';
 function com(p){gl.useProgram(p.p);var u=p.u;gl.uniform4fv(u('q'),q);gl.uniform1f(u('T'),t);gl.uniform1f(u('front'),front);gl.uniform1f(u('wave'),wave);gl.uniform1f(u('amb'),amb);gl.uniform1f(u('drain'),dr);gl.uniform2fv(u('hit'),hit);gl.uniform2fv(u('ptr'),pt);gl.uniform1f(u('touch'),pw);gl.uniform2fv(u('par'),par)}
 function pal(p){var b=[0,1,2].map(function(i){return calm?1:1+.13*Math.sin(t*(.9+.17*i)+i*2.1)}),f=from.map(function(v,i){return v*b[i/3|0]}),g=to.map(function(v,i){return v*b[i/3|0]});gl.uniform3fv(p.u('a0[0]'),f);gl.uniform3fv(p.u('a1[0]'),g)}
 gl.blendFunc(1,771);com(PT);pal(PT);NAMES.forEach(function(n,i){gl.uniform1i(PT.u(n),i)});gl.uniform3f(PT.u('br'),1,1,st);gl.bindBuffer(34962,quad);attr(PT,'p',2,2,0);gl.drawArrays(5,0,4);
 gl.blendFunc(1,1);com(PL);pal(PL);gl.uniform1f(PL.u('px'),Q.h*dpr);gl.bindBuffer(34962,lampB);attr(PL,'a',4,7,0);attr(PL,'b',3,7,4);gl.drawArrays(0,0,nL);
 com(PG);gl.uniform2fv(PG.u('st'),star);gl.uniform1f(PG.u('s'),st);gl.bindBuffer(34962,quad);attr(PG,'p',2,2,0);gl.drawArrays(5,0,4);
 if(nF){com(PF);gl.uniform2f(PF.u('res'),dpr,dpr);gl.uniform1f(PF.u('asp'),vw/vh);gl.uniform1f(PF.u('dim'),1-cl(drain*1.15));gl.bindBuffer(34962,snowB);attr(PF,'a',4,4,0);gl.drawArrays(0,0,nF)}}
var last=0,acc=0,cnt=0,raf=0,lost=false,seen=true,ready=false;
function tick(n){raf=0;if(D.hidden||lost||!seen){last=0;return}pour();var d=last?Math.min(.05,(n-last)/1000):.016;
 /* a slow graphics card gets fewer pixels, never a stutter */
 if(last&&T>.5){acc+=n-last;if(++cnt===45){if(acc/cnt>24&&scale>.45){scale*=.76;place()}acc=cnt=0}}
 last=n;T+=d;var k=1-Math.pow(.02,d);sx+=(mx-sx)*k;sy+=(my-sy)*k;pw+=(pwT-pw)*k;if(wave<2){wave+=d*(.45+wave*.55);if(wave>=1.36){wave=2;from=to;if(wait)change(wait[0],wait[1],wait[2])}}
 if(T>1.5&&!root.classList.contains('lit'))root.classList.add('lit');if(T>2.9&&!root.classList.contains('said'))root.classList.add('said');if(T>4.6&&!root.classList.contains('ready'))root.classList.add('ready');
 if(auto&&T>next){change((mode+1)%3,star[0],star[1]);next=T+14}
 draw(T);raf=requestAnimationFrame(tick)}
function run(){if(!raf&&!calm&&!lost&&ready&&seen)raf=requestAnimationFrame(tick)}
D.addEventListener('visibilitychange',function(){if(!D.hidden){last=0;run()}});
W.addEventListener('resize',function(){if(root.clientWidth===vw&&root.clientHeight===vh)return;place();gone=-1;pour();if(ready&&(calm||!seen))draw(calm?9:T)});
cv.addEventListener('webglcontextlost',function(e){e.preventDefault();lost=true;still()});
place();
/* fonts and pictures are asked for when the section is first in view; off screen nothing is drawn */
function begin(){if(begin.on)return;begin.on=true;if(!gl)return still();
 setTimeout(show,9000);
 var fonts=D.fonts&&D.fonts.load?Promise.race([Promise.all(['italic 300 80px "NY Greeting"','400 60px "NY Display"','italic 400 24px "NY Note"','500 17px "NY Text"'].map(function(f){return D.fonts.load(f)})),new Promise(function(y){setTimeout(y,2500)})]).catch(function(){}):0;
 Promise.all([Promise.all(NAMES.map(load)),fetch(B+'lamps.json').then(function(r){return r.json()}),fonts]).then(function(r){init(r[0],r[1]);ready=true;next=12;if(calm){show();draw(9)}else run()}).catch(function(e){if(W.console)console.warn('New Year:',e);still()})}
if(W.IntersectionObserver)new IntersectionObserver(function(es){seen=es[es.length-1].isIntersecting;if(seen){begin();last=0;run()}}).observe(root);else begin();
W.__ny={at:function(t){T=t},mode:change,info:function(){return{T:T,scale:scale,dpr:dpr,w:cv.width,h:cv.height,front:T}}};
}
})();
