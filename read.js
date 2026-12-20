"use strict";
const $ = s => document.querySelector(s);
const map=$('#map'), audio=$('#audio'), time=$('#time'), stamp=$('#clock'), play=$('#play');
const inks=['#00675c','#b14424','#4d5f83','#755d52'];
const names=['Violin I','Violin II','Viola','Cello'];
const offsets=[493,501,329];
const lines=[
 'Violin II plays all 64 sixteenths. Each mark shows a note, with pitch rising or falling inside its row.',
 'Now Violin I takes up the running figure, joined by the viola. The line changes hands in measure 501.',
 'The first violin moves beneath the top pitch of Violin II. A double stop adds two pitches but counts as one start.'
];
let frame,track=0;
function draw(k){
 const sc=SCORES[k], m=offsets[k];
 map.setAttribute('aria-label','Measures '+m+' to '+(m+7)+'. Starts by player. '+names.map((n,i)=>n+' '+sc.counts[i]).join(', '));
 let html='<div class="lane"><span>Bar</span><div class="bars">'+Array.from({length:8},(_,i)=>'<span>'+(m+i)+'</span>').join('')+'</div><b title="Starts">N</b></div>';
 for(let j=0;j<4;j++){
  const notes=sc.notes.filter(n=>n[3]===j);
  const pitches=notes.map(n=>n[2]), lo=Math.min(...pitches),hi=Math.max(...pitches);
  let svg='<svg aria-hidden="true" viewBox="0 0 640 68" preserveAspectRatio="none">';
  for(let i=0;i<8;i++){
    if(i%2===0)svg+='<rect x="'+(i*80)+'" width="80" height="68" fill="#f4f6f3"/>';
    svg+='<path d="M'+(i*80)+' 1v66" stroke="#cdd9d4" stroke-width="1"/>';
  }
  for(let [start,len,p] of notes){
   const y=hi===lo?29:54-(p-lo)/(hi-lo)*48;
   svg+='<rect x="'+(start*10+1.2)+'" y="'+y+'" width="'+(10*len-2.7)+'" height="8.8" fill="'+inks[j]+'" rx="1.5"/>';
  }
  svg+='<line class="needle" x1="0" x2="0" y1="0" y2="68" stroke="#0f2321" stroke-width="2.6" visibility="hidden"/></svg>';
  html+='<div class="lane" style="color:'+inks[j]+'"><span>'+names[j]+'</span>'+svg+'<b>'+sc.counts[j]+'</b></div>';
 }
 map.innerHTML=html;
 $('#listenNote').textContent=lines[k];
}
function sync(){
 const t=Math.min(12,audio.currentTime||0);
 time.value=t;
 stamp.textContent='0:'+String(Math.floor(t)).padStart(2,'0')+' / 0:12';
 map.querySelectorAll('.needle').forEach(l=>{
  l.setAttribute('transform','translate('+t*640/12+' 0)');
  l.setAttribute('visibility',t>0&&t<12?'visible':'hidden');
 });
}
function loop(){sync();if(!audio.paused)frame=requestAnimationFrame(loop)}
function status(on){
 $('#symbol').setAttribute('d',on?'M5 4h5v16H5z M14 4h5v16h-5z':'M6 3l15 9L6 21z');
 play.setAttribute('aria-label',on?'Pause excerpt':'Play excerpt');
 cancelAnimationFrame(frame);
 if(on)loop();else sync();
}
function listen(){
 if(audio.currentTime>=12)audio.currentTime=0;
 audio.play().catch(e=>{if(e.name!=='AbortError')$('#listenNote').textContent='Playback could not start. Try the play button again or open the paper for the score.'});
}
audio.addEventListener('playing',()=>status(true));
audio.addEventListener('pause',()=>status(false));
audio.addEventListener('ended',()=>{audio.currentTime=0;status(false)});
play.onclick=()=>audio.paused?listen():audio.pause();
time.oninput=()=>{audio.currentTime=Number(time.value);sync()};
document.querySelectorAll('[data-track]').forEach(b=>b.onclick=()=>{
 const k=Number(b.dataset.track);
 if(k===track)return;
 const wasPlaying=!audio.paused;
 audio.pause();track=k;audio.src='music'+k+'.mp3';audio.load();
 document.querySelectorAll('[data-track]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
 draw(k);sync();if(wasPlaying)listen();
});
draw(0);
const cells = [
 [[516,738,400,497],[571,91,183,229]],
 [[78,179,105,77],[571,91,183,229]]
];
let va=0;
function update(){
 const m=Number($('#meter').checked);
 const p=cells[m].map((x,j)=>{
  const e=document.querySelectorAll('.entry')[j];
  const i=x[2*va],n=i+x[2*va+1];
  const pct=100*i/n;
  e.querySelector('strong').textContent=pct.toFixed(1)+'%';
  e.querySelector('.rail div').style.width=pct+'%';
  e.querySelector('.num').textContent=i.toLocaleString('en-US')+' of '+n.toLocaleString('en-US')+' starts';
  return pct;
 });
 const gap=Math.abs(p[1]-p[0]).toFixed(1);
 const txt=va?(m?'The apparent match disappears when the fugue is limited to 2/4.':'The two shares are close across whole finales. Check the 2/4 selection to see the limits of that similarity.'):(m?'The Allegro stays in 2/4 throughout. This selection retains only some of the fugue.':'Violin II has the larger share in the fugue. Violin I has it in the Allegro.');
 $('#readout').textContent=gap+' percentage points apart. '+txt;
}
document.querySelectorAll('[data-va]').forEach(b=>b.onclick=()=>{
 va=Number(b.dataset.va);document.querySelectorAll('[data-va]').forEach(x=>x.setAttribute('aria-pressed',String(b===x)));update();
});
$('#meter').onchange=update;update();
