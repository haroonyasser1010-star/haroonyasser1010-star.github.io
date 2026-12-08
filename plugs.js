document.addEventListener("click",function(e){var b=e.target.closest("[data-more]");if(!b)return;var g=document.getElementById(b.getAttribute("aria-controls")||"plugs");if(!g)return;var wasCollapsed=g.classList.contains("collapsed");if(wasCollapsed){g.classList.remove("collapsed")}else{g.classList.add("collapsed")}b.setAttribute("aria-expanded",wasCollapsed?"true":"false");var rtl=document.documentElement.dir==="rtl"||/^ar/i.test(document.documentElement.lang||"");var label=wasCollapsed?(rtl?"\u0625\u0638\u0647\u0627\u0631 \u0623\u0642\u0644":"See less"):(rtl?"\u0639\u0631\u0636 \u0627\u0644\u0645\u0632\u064a\u062f":"See more");if(b.firstChild&&b.firstChild.nodeType===3){b.firstChild.nodeValue=label+" "}else{b.insertBefore(document.createTextNode(label+" "),b.firstChild)}});

/* Plugins order and NEW badge.
   Every published card carries data-pub (ISO date and time it went live).
   This script sorts those cards newest first and shows the NEW badge only
   while a card is less than 48 hours old, so the badge comes off on its own. */
(function(){
var NEW_FOR_MS = 2*24*60*60*1000;
function pubTime(el){
  var v = el.getAttribute("data-pub");
  if(!v) return null;
  var t = Date.parse(v);
  return isNaN(t) ? null : t;
}
function sortAndBadge(){
  var g = document.getElementById("plugs");
  if(!g) return;
  var cards = [], i, el;
  for(i=0;i<g.children.length;i++){
    el = g.children[i];
    if(el.className && String(el.className).split(" ").indexOf("plug")>-1) cards.push(el);
  }
  var dated = [], rest = [];
  for(i=0;i<cards.length;i++){
    if(pubTime(cards[i])===null) rest.push(cards[i]); else dated.push(cards[i]);
  }
  dated.sort(function(a,b){ return pubTime(b)-pubTime(a); });
  for(i=0;i<rest.length;i++) dated.push(rest[i]);
  for(i=0;i<dated.length;i++) g.appendChild(dated[i]);
  var now = Date.now();
  for(i=0;i<dated.length;i++){
    el = dated[i];
    var t = pubTime(el);
    if(t===null) continue;
    var age = now - t;
    var fresh = age >= 0 && age < NEW_FOR_MS;
    var badge = el.querySelector(".tcbadge");
    if(fresh){
      if(!badge){
        badge = document.createElement("span");
        badge.className = "tcbadge";
        el.insertBefore(badge, el.firstChild);
      }
      if(!badge.firstChild) badge.appendChild(document.createTextNode("New"));
      if((" "+el.className+" ").indexOf(" hot ")===-1) el.className = el.className + " hot";
    }else{
      if(badge && badge.parentNode) badge.parentNode.removeChild(badge);
      el.className = (" "+el.className+" ").replace(" hot "," ").replace(/\s+/g," ").trim();
    }
  }
}
function boot(){
  sortAndBadge();
  /* if the page opened in Arabic the badge was added after i18n ran, so run it once more */
  if(/^ar/i.test(document.documentElement.lang||"") && window.hySetLang) window.hySetLang("ar");
}
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
