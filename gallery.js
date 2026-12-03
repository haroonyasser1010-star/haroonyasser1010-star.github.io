(function(){
var g=document.getElementById('gal');if(!g)return;
var st=g.querySelector('.gstage');
var s=Array.prototype.slice.call(g.querySelectorAll('.gs'));
var i=0,t=null,busy=false,pending=null;
/* shared clip scheduler: a clip plays in at most one place at a time */
var pool=['w1','w2','w3','w4','w5','w6'];
var inUse={};
function clipsOf(sl){var c=sl.getAttribute('data-clips');return c?c.split(','):[]}
function claim(cs,o){for(var k=0;k<cs.length;k++){if(inUse[cs[k]])return false}for(k=0;k<cs.length;k++)inUse[cs[k]]=o;return true}
function release(cs){for(var k=0;k<cs.length;k++)delete inUse[cs[k]]}

function fit(){var sl=s[i];var r=parseFloat(sl.getAttribute('data-r'));if(!(r>0)){r=0;var cs=sl.querySelectorAll('[data-w]');for(var k=0;k<cs.length;k++)r+=parseFloat(cs[k].getAttribute('data-w'))||0}if(r>0)st.style.height=(st.clientWidth/r)+'px'}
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
function play(sl){vids(sl,function(v){v.loop=false;if(v.ended)v.currentTime=0;var p=v.play();if(p&&p.catch)p.catch(function(){})})}
function stop(sl){vids(sl,function(v){v.pause()})}
function pre(n){var nx=s[(n+s.length)%s.length];if(nx!==s[i]&&!nx.classList.contains('pre')){nx.classList.add('pre');warm(nx)}}
function show(n){
 if(busy){pending=n;return}
 busy=true;
 var nx=(n+s.length)%s.length;
 var o=i;
 if(nx===o){busy=false;return}
 var cs=clipsOf(s[nx]);
 if(cs.length&&!claim(cs,'gal')){busy=false;show(nx+1);return}
 ready(s[nx]).then(function(){
  i=nx;
  for(var k=0;k<s.length;k++){if(k!==o&&k!==nx){s[k].classList.remove('on','prev','pre')}}
  s[nx].classList.remove('pre');
  s[o].classList.remove('on');s[o].classList.add('prev');
  s[nx].classList.add('on');
  fit();play(s[nx]);
  setTimeout(function(){s[o].classList.remove('prev');stop(s[o]);release(clipsOf(s[o]));busy=false;if(pending!==null){var p=pending;pending=null;show(p)}},950);
  pre(i+1);
  tick();
 });
}
function tick(){
 clearTimeout(t);
 var idx=i;
 var vs=s[idx].querySelectorAll('video');
 if(!vs.length){t=setTimeout(function(){if(i!==idx)return;show(idx+1)},5500);return}
 var d=0,pending=false,longest=null;
 for(var k=0;k<vs.length;k++){var v=vs[k];
  v.loop=false;
  if(v.duration&&isFinite(v.duration)&&v.duration>0){var ms=v.duration*1000;if(ms>=d){d=ms;longest=v}}
  else{pending=true;v.addEventListener('loadedmetadata',tick,{once:true})}
 }
 if(pending&&d===0){t=setTimeout(function(){if(i!==idx)return;show(idx+1)},8000);return}
 /* advance exactly when the longest clip ends (loop off: no restart) */
 if(longest&&d<=35000){(function(v){v.addEventListener('ended',function(){if(i!==idx)return;show(idx+1)},{once:true})})(longest)}
 var hold=Math.min(Math.max(d+400,5500),36000);
 t=setTimeout(function(){if(i!==idx)return;show(idx+1)},hold);
}
g.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;show(i+(b.getAttribute('data-g')==='next'?1:-1))});
window.addEventListener('resize',fit);
claim(clipsOf(s[0]),'gal');s[0].classList.add('on');fit();play(s[0]);pre(1);tick();

/* rotating section backgrounds from the same pool */
function rotator(sel,clips,start){
 var sec=document.querySelector(sel);if(!sec)return;
 var L=sec.querySelectorAll('.bgv');if(L.length<2)return;
 var cur=0,idx=start,holding=null;
 function pick(){for(var k=0;k<clips.length;k++){idx=(idx+1)%clips.length;if(!inUse[clips[idx]])return clips[idx]}return null}
 function activate(v,c){if(v.getAttribute('data-c')!==c){v.setAttribute('data-c',c);v.src='media/'+c+'.mp4';v.poster='media/'+c+'.jpg'}v.loop=false;v.preload='auto';var p=v.play();if(p&&p.catch)p.catch(function(){})}
 function rotate(){
  var c=pick();
  if(c===null){setTimeout(rotate,1500);return}
  inUse[c]='bg';
  var old=holding;holding=c;
  var nl=L[1-cur],ol=L[cur];cur=1-cur;
  activate(nl,c);
  nl.classList.add('on');ol.classList.remove('on');
  if(old){(function(o,v){setTimeout(function(){delete inUse[o];v.pause()},1300)})(old,ol)}
  /* switch only when the clip actually ends; timer is just a stuck-safety */
  nl.addEventListener('ended',function(){if(holding===c)rotate()},{once:true});
  var d=30000;
  if(nl.duration&&isFinite(nl.duration)&&nl.duration>0)d=nl.duration*1000+1500;
  setTimeout(function(){if(holding===c)rotate()},d);
 }
 rotate();
}
/* hero leads with the builder/building-work clips (w4 raised beds, w5 brick vaults); w1 stays gallery+hire only */
rotator('.herobg',['w4','w5','w2','w3','w6'],-1);
rotator('#hire',pool,1);
})();

/* contact section: photo-only background, cycles faster than the gallery */
(function(){
 var sec=document.getElementById('contact');if(!sec)return;
 var L=sec.querySelectorAll('.cbgi');if(L.length<2)return;
 var photos=['w4','w5','w7','w13','w16','w19','w22','w28'];
 photos.forEach(function(p){var im=new Image();im.src='gallery/'+p+'.jpg'});
 var cur=0,idx=-1;
 function rot(){idx=(idx+1)%photos.length;var nl=L[1-cur],ol=L[cur];cur=1-cur;
  nl.style.backgroundImage="url('gallery/"+photos[idx]+".jpg')";
  nl.classList.add('on');ol.classList.remove('on');
  setTimeout(rot,3200)}
 rot();
})();
