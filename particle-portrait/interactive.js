(async()=>{
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d'),reduce=matchMedia('(prefers-reduced-motion: reduce)');let paused=reduce.matches,points=[],last=0,raf=0,sceneTime=0,accumulator=0;const pointer={x:430,y:216,active:false};
const portrait=await fetch('particles.json').then(r=>{if(!r.ok)throw Error('Portrait data unavailable');return r.json()});
const silhouette=new Image();silhouette.src='portrait-cutout.png';await silhouette.decode();const occluder=document.createElement('canvas');occluder.width=occluder.height=300;const oc=occluder.getContext('2d');oc.drawImage(silhouette,0,0);oc.globalCompositeOperation='source-in';oc.fillStyle='#0a171c';oc.fillRect(0,0,300,300);
function add(x,y,r,color,kind){points.push({x,y,ox:x,oy:y,vx:0,vy:0,r,color,kind})}portrait.forEach(p=>add(p.x,p.y,p.r,p.color,'face'));
const lettering=document.createElement('canvas');lettering.width=860;lettering.height=432;const lc=lettering.getContext('2d',{willReadFrequently:true});lc.font='700 76px Arial';lc.fillStyle='#e5fff1';lc.textAlign='center';lc.fillText('Vinay',613,178);lc.fillText('Pathak.',613,256);const pixels=lc.getImageData(0,0,860,432).data;for(let y=100;y<270;y+=2.4)for(let x=390;x<825;x+=2.4){const i=(Math.floor(y)*860+Math.floor(x))*4;if(pixels[i+3]>110)add(x,y,.91,'#e5fff1','name')}
function round(x,y,w,h,r,fill,stroke){ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1;ctx.stroke()}}

// Independent visual environments; all movement shares the pause/visibility clock.
function atmosphere(kind){
 const left=kind==='face',x=left?13:379,w=left?352:468;
 ctx.save();ctx.beginPath();ctx.roundRect(x,64,w,355,10);ctx.clip();
 if(left){
  ctx.font='10px monospace';
  for(let col=0;col<29;col++){
   const px=x+7+col*12,speed=17+(col*7%21),head=(sceneTime*speed+col*71)%364;
   for(let j=0;j<28;j++){
    const y=70+((head-j*13+364)%364);if(y>414)continue;
    const center=Math.exp(-(((px-189)/87)**2+((y-245)/123)**2));
    const near=pointer.active?Math.max(0,1-Math.hypot(px-pointer.x,y-pointer.y)/95):0;
    const edge=Math.min(1,(y-64)/18,(420-y)/18);
    const alpha=(.10+.29*(1-j/28)**2)*(1-center*.86)*edge+near*.045;
    ctx.fillStyle=`rgba(97,209,143,${alpha})`;
    ctx.fillText('01<>/{}アイウエオカキク'.charAt(Math.floor(col*13+j*7+sceneTime*1.5)%15),px,y);
   }
  }
 }else{
  const glow=ctx.createRadialGradient(810,165,4,760,180,340);glow.addColorStop(0,'rgba(78,105,185,.18)');glow.addColorStop(1,'rgba(18,24,48,0)');ctx.fillStyle=glow;ctx.fillRect(x,64,w,355);
  // Slow orbital paths suggest a creative workspace distinct from the code rain.
  for(let k=0;k<6;k++){
   ctx.save();ctx.translate(820,185);ctx.rotate(-.6+Math.sin(sceneTime*.12)*.04);
   ctx.beginPath();ctx.ellipse(0,0,75+k*28,115+k*23,0,0,Math.PI*2);ctx.strokeStyle=`rgba(131,155,204,${.09-k*.009})`;ctx.lineWidth=.7;ctx.stroke();
   const t=sceneTime*(.10+k*.015)+k*1.7;ctx.beginPath();ctx.arc(Math.cos(t)*(75+k*28),Math.sin(t)*(115+k*23),k%2?1.3:1.8,0,Math.PI*2);ctx.fillStyle='rgba(171,198,232,.34)';ctx.fill();ctx.restore();
  }
  for(let i=0;i<35;i++){const px=390+(i*137%450),py=76+(i*79%330);ctx.fillStyle=`rgba(153,183,206,${.06+.07*(.5+.5*Math.sin(sceneTime*.6+i))})`;ctx.fillRect(px,py,1,1)}
  const shade=ctx.createLinearGradient(0,270,0,410);shade.addColorStop(0,'rgba(10,23,28,0)');shade.addColorStop(1,'rgba(10,23,28,.94)');ctx.fillStyle=shade;ctx.fillRect(x,270,w,150);
 }
 ctx.restore();
}
function details(){
 ctx.save();ctx.textAlign='center';ctx.fillStyle='#91aaa5';ctx.font='11px Arial';ctx.fillText('Thanks for landing here.',613,91);
 ctx.textAlign='left';ctx.fillStyle='#c9dcd5';ctx.font='15px Arial';ctx.fillText('Creative designer.',403,305);ctx.fillText('AI builder.',403,326);
 ctx.fillStyle='#97b1ac';ctx.font='12px Arial';ctx.fillText('Ideas into experiences.',622,301);ctx.fillText('Art direction, motion,',622,319);ctx.fillText('3D and code.',622,337);
 ctx.strokeStyle='rgba(145,170,165,.22)';ctx.beginPath();ctx.moveTo(598,288);ctx.lineTo(598,341);ctx.stroke();
 ctx.textAlign='center';ctx.fillStyle='#a5bdb7';ctx.font='10px Arial';ctx.fillText('Open to projects & collaborations',613,361);
 ctx.restore();
}

function draw(){ctx.clearRect(0,0,860,432);round(.5,.5,859,431,14,'#0d1117','#287c63');ctx.save();ctx.beginPath();ctx.roundRect(1,1,858,430,14);ctx.clip();ctx.fillStyle='#161b22';ctx.fillRect(1,1,858,50);ctx.restore();['#ff5f56','#ffbd2e','#27c93f'].forEach((color,i)=>{ctx.beginPath();ctx.arc(24+i*22,26,6,0,Math.PI*2);ctx.fillStyle=color;ctx.fill()});round(12,63,354,357,11,'#0a171c','#1f3946');round(378,63,470,357,11,'#0a171c','#1f3946');atmosphere('face');ctx.drawImage(occluder,39,105,300,300);atmosphere('name');details();for(const kind of ['face','name']){ctx.save();ctx.beginPath();ctx.roundRect(kind==='face'?13:379,64,kind==='face'?352:468,355,10);ctx.clip();for(const p of points){if(p.kind!==kind)continue;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle=p.color;ctx.fill()}ctx.restore()}}
function step(){for(const p of points){if(pointer.active&&!paused){let dx=p.x-pointer.x,dy=p.y-pointer.y,d=Math.hypot(dx,dy);if(d<66){d=Math.max(d,.1);let force=(1-d/66)**2*2.2;p.vx+=dx/d*force;p.vy+=dy/d*force}}p.vx+=(p.ox-p.x)*.032;p.vy+=(p.oy-p.y)*.032;p.vx*=.86;p.vy*=.86;p.x+=p.vx;p.y+=p.vy}}
function tick(t){raf=0;const elapsed=Math.min(50,Math.max(0,t-last));last=t;sceneTime+=elapsed/1000;accumulator+=elapsed;while(accumulator>=16.667){step();accumulator-=16.667}draw();if(!paused&&!document.hidden)raf=requestAnimationFrame(tick)}
function start(){if(!raf&&!paused&&!document.hidden){last=performance.now();raf=requestAnimationFrame(tick)}}
function resize(){let d=Math.min(devicePixelRatio||1,2);canvas.width=860*d;canvas.height=432*d;ctx.setTransform(d,0,0,d,0,0);draw()}
canvas.addEventListener('pointermove',e=>{const r=canvas.getBoundingClientRect();pointer.x=(e.clientX-r.left)*860/r.width;pointer.y=(e.clientY-r.top)*432/r.height;pointer.active=true;start()});['pointerleave','pointercancel','blur'].forEach(e=>canvas.addEventListener(e,()=>pointer.active=false));canvas.addEventListener('pointerup',e=>{if(e.pointerType==='touch')pointer.active=false});canvas.addEventListener('keydown',e=>{if(e.key==='Escape'){pointer.active=false;return}const delta={ArrowLeft:[-15,0],ArrowRight:[15,0],ArrowUp:[0,-15],ArrowDown:[0,15]}[e.key];if(delta){e.preventDefault();pointer.x=Math.max(15,Math.min(845,pointer.x+delta[0]));pointer.y=Math.max(65,Math.min(415,pointer.y+delta[1]));pointer.active=true;start()}});
function state(){document.querySelector('#motion').textContent=paused?'Enable motion':'Pause motion';document.querySelector('#motion').setAttribute('aria-pressed',String(paused));if(paused){cancelAnimationFrame(raf);raf=0;for(const p of points){p.x=p.ox;p.y=p.oy;p.vx=p.vy=0}draw()}else start()}
document.querySelector('#motion').onclick=()=>{paused=!paused;state()};reduce.addEventListener('change',()=>{paused=reduce.matches;state()});document.addEventListener('visibilitychange',()=>{pointer.active=false;if(document.hidden){cancelAnimationFrame(raf);raf=0}else start()});window.addEventListener('resize',resize);resize();state();
window.particlePreview={ready:true,count:points.length,measure:()=>Object.fromEntries(['face','name'].map(kind=>[kind,Math.max(...points.filter(p=>p.kind===kind).map(p=>Math.hypot(p.x-p.ox,p.y-p.oy)))])),captureFrame(n){sceneTime=n/20;cancelAnimationFrame(raf);raf=0;pointer.active=n>=12&&n<125;pointer.x=n<70?95+(n-12)*2.4:410+(n-70)*5;pointer.y=n<70?235+Math.sin(n*.08)*37:180+Math.sin(n*.1)*35;for(let k=0;k<3;k++)step();draw();if(pointer.active){ctx.beginPath();ctx.arc(pointer.x,pointer.y,5,0,Math.PI*2);ctx.strokeStyle='#fff';ctx.lineWidth=1.4;ctx.stroke()}},paused:()=>paused};
})().catch(e=>{document.querySelector('#hint').textContent='Preview could not load. Reload to try again.';console.error(e)});
