/* Page navigation: Home / About / Services / Resources / Get Involved / Privacy are views switched by the URL hash. */
(function(){
var T={privacy:"Privacy Policy",home:"Urjasvini Special School",about:"About Us",services:"Services & Therapies",resources:"Resources",involved:"Get Involved"};
function go(){
 var h=(location.hash||"").replace(/^#\/?/,""),a=h.split("/"),v=a[0]||"home",sec=a[1]||"";
 if(h==="book"){return}
 if(!T[v]){sec=a[0];v="home"}
 document.querySelectorAll(".view").forEach(function(n){n.hidden=n.id!=="v-"+v});
 document.title=v==="home"?T.home:T[v]+" | Urjasvini Special School";
 document.querySelectorAll(".menu>li>a").forEach(function(l){l.removeAttribute("aria-current");if(l.getAttribute("href")==="#/"+v)l.setAttribute("aria-current","page")});
 window.scrollTo({top:0,behavior:"instant"});
 var el=sec&&document.getElementById(v==="home"?sec:"p-"+v+"-"+sec);
 if(el){requestAnimationFrame(function(){el.scrollIntoView({behavior:"smooth",block:"start"});el.classList.remove("flash");void el.offsetWidth;if(el.classList.contains("box"))el.classList.add("flash")})}
 if(document.activeElement&&document.activeElement.blur&&document.activeElement.closest&&document.activeElement.closest(".dd"))document.activeElement.blur();
}
window.addEventListener("hashchange",go);go();
})();
