(function(){var H="https://haroonyasser.goatcounter.com/count";if(/^(localhost|127\.|file)/.test(location.hostname)||location.protocol==="file:")return;
function hit(p,t,e){var q="p="+encodeURIComponent(p)+"&t="+encodeURIComponent(t||"")+(e?"&e=true":"&r="+encodeURIComponent(document.referrer||""))+"&s="+screen.width+","+screen.height+",1&rnd="+Math.random().toString(36).slice(2);(new Image()).src=H+"?"+q}
var path=location.pathname.replace(/index\.html$/,"")||"/";hit(path,document.title,false);
var N={stairs_rbz:"download/curved-stairs-railings-rbz",stairs_pdf:"download/curved-stairs-railings-guide-pdf"};
document.addEventListener("click",function(ev){var b=ev.target.closest&&ev.target.closest("[data-dl]");if(!b)return;var k=b.getAttribute("data-dl");hit(N[k]||("download/"+k),N[k]?("Download: "+k):k,true)});
})();
