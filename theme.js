// Light/dark theme toggle. Choice stored in localStorage key "theme"
// ("light" = Desert Dusk, "dark" = Midnight Clay), shared with the takeoff
// tool on the same origin (/takeoff/).
(function(){
var d=document.documentElement;
try{
var q=new URLSearchParams(location.search).get('theme');
var t=localStorage.getItem('theme');
if(q==='dark'||q==='light')t=q;
if(t==='dark')d.classList.add('night');
}catch(e){}
function toggle(){
var on=d.classList.toggle('night');
try{localStorage.setItem('theme',on?'dark':'light');}catch(e){}
var b=document.getElementById('themebtn');
if(b)b.setAttribute('aria-pressed',on?'true':'false');
}
window.hyToggleTheme=toggle;
function wire(){var b=document.getElementById('themebtn');if(b)b.addEventListener('click',toggle);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',wire);else wire();
})();
