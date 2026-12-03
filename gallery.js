(function(){var g=document.getElementById('gal');if(!g)return;
var l=document.createElement('link');l.rel='stylesheet';l.href='gallery.css?v=4';document.head.appendChild(l);
var st=g.querySelector('.gstage'),s=g.querySelectorAll('.gs'),i=0,t=null;
function fit(){st.style.height=(st.clientWidth/parseFloat(s[i].getAttribute('data-r')))+'px'}
function vids(n,fn){var v=s[n].querySelectorAll('video');for(var k=0;k<v.length;k++)fn(v[k])}
function show(n){var o=i;s[o].classList.remove('on');vids(o,function(v){setTimeout(function(){if(!s[o].classList.contains('on'))v.pause()},1000)});
i=(n+s.length)%s.length;s[i].classList.add('on');vids(i,function(v){v.currentTime=0;var p=v.play();if(p&&p.catch)p.catch(function(){})});
vids((i+1)%s.length,function(v){v.preload='auto'});fit()}
function tick(){clearTimeout(t);t=setTimeout(function(){show(i+1);tick()},s[i].querySelector('video')?8000:5500)}
g.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;show(i+(b.getAttribute('data-g')==='next'?1:-1));tick()});
window.addEventListener('resize',fit);
show(0);tick()})();
