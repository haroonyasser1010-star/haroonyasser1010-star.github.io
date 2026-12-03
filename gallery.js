(function(){
var g=document.getElementById('gal');if(!g)return;
var st=g.querySelector('.gstage');
var s=Array.prototype.slice.call(g.querySelectorAll('.gs'));
var i=0,t=null,busy=false;
function fit(){var r=parseFloat(s[i].getAttribute('data-r'));if(r>0)st.style.height=(st.clientWidth/r)+'px'}
Array.prototype.forEach.call(g.querySelectorAll('[data-w]'),function(el){el.style.flexGrow=el.getAttribute('data-w')});
function vids(sl,fn){var v=sl.querySelectorAll('video');for(var k=0;k<v.length;k++)fn(v[k])}
function warm(sl){
 var ims=sl.querySelectorAll('img');
 for(var k=0;k<ims.length;k++)ims[k].loading='eager';
 vids(sl,function(v){v.preload='auto'});
}
function ready(sl){
 var jobs=[];
 var ims=sl.querySelectorAll('img');
 for(var k=0;k<ims.length;k++){var im=ims[k];im.loading='eager';if(im.decode)jobs.push(im.decode().catch(function(){}))}
 vids(sl,function(v){v.preload='auto';if(v.readyState<2){jobs.push(new Promise(function(res){v.addEventListener('canplay',res,{once:true});v.addEventListener('error',res,{once:true})}))}});
 jobs.push(new Promise(function(res){setTimeout(res,2500)}));
 return Promise.all(jobs);
}
function play(sl){vids(sl,function(v){var p=v.play();if(p&&p.catch)p.catch(function(){})})}
function stop(sl){vids(sl,function(v){v.pause()})}
function pre(n){var nx=s[(n+s.length)%s.length];if(nx!==s[i]&&!nx.classList.contains('pre')){nx.classList.add('pre');warm(nx)}}
function show(n){
 if(busy)return;busy=true;
 var nx=(n+s.length)%s.length;
 var o=i;
 if(nx===o){busy=false;return}
 ready(s[nx]).then(function(){
  i=nx;
  for(var k=0;k<s.length;k++){if(k!==o&&k!==nx){s[k].classList.remove('on','prev','pre')}}
  s[nx].classList.remove('pre');
  s[o].classList.remove('on');s[o].classList.add('prev');
  s[nx].classList.add('on');
  fit();play(s[nx]);
  setTimeout(function(){s[o].classList.remove('prev');stop(s[o]);busy=false},950);
  pre(i+1);
 });
}
function tick(){
 clearTimeout(t);
 var vs=s[i].querySelectorAll('video');
 if(!vs.length){t=setTimeout(function(){show(i+1);tick()},5500);return}
 var d=0,pending=false;
 for(var k=0;k<vs.length;k++){var v=vs[k];
  if(v.duration&&isFinite(v.duration)&&v.duration>0){d=Math.max(d,v.duration*1000)}
  else{pending=true;v.addEventListener('loadedmetadata',tick,{once:true})}
 }
 if(pending&&d===0){t=setTimeout(function(){show(i+1);tick()},8000);return}
 var hold=Math.min(Math.max(d+500,5500),25000);
 t=setTimeout(function(){show(i+1);tick()},hold);
}
g.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;show(i+(b.getAttribute('data-g')==='next'?1:-1));tick()});
window.addEventListener('resize',fit);
s[0].classList.add('on');fit();play(s[0]);pre(1);tick();
})();
