/* Media Coverage coverflow carousel, photo/clipping lightbox, and Life at Urjasvini gallery clicks. */
(function(){
var L,N=["images/media-clipping-1.jpg", "images/media-clipping-2.jpg", "images/media-clipping-3.jpg", "images/media-clipping-4.jpg", "images/media-clipping-5.jpg", "images/media-clipping-6.jpg"],n=N.length,a=0;L=N;
var chev=function(d){return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+(d?'M9 5l7 7-7 7':'M15 5l-7 7 7 7')+'"/></svg>'};
var lb=document.createElement("dialog");lb.id="lb";lb.setAttribute("aria-label","Image viewer");
lb.innerHTML='<div class="lbh"><button type="button" class="lbx" aria-label="Close">&times;</button></div><div class="lbb"><img id="lbI" alt=""></div><div class="lbf"><button type="button" id="lbP">&larr; Previous</button><span id="lbC"></span><button type="button" id="lbN">Next &rarr;</button></div>';
document.body.appendChild(lb);
var cur=0;
function show(i){cur=(i+L.length)%L.length;var im=lb.querySelector("#lbI");im.src=L[cur];lb.classList.toggle("ph",L!==N);im.alt=(L===N?"Newspaper clipping ":"Photo ")+(cur+1)+" of "+L.length;lb.querySelector(".lbb").scrollTop=0;lb.querySelector("#lbC").textContent=(cur+1)+" / "+L.length}
function openLb(i){show(i);if(lb.showModal)lb.showModal();else lb.setAttribute("open","")}
window.urjOpenPhotos=function(arr,i){L=arr;openLb(i)};function closeLb(){if(lb.close)lb.close();else lb.removeAttribute("open")}
lb.querySelector(".lbx").onclick=closeLb;lb.querySelector("#lbP").onclick=function(){show(cur-1)};lb.querySelector("#lbN").onclick=function(){show(cur+1)};
lb.addEventListener("click",function(e){if(e.target===lb)closeLb()});
lb.addEventListener("keydown",function(e){if(e.key==="ArrowLeft")show(cur-1);if(e.key==="ArrowRight")show(cur+1)});
var hosts=[];
document.querySelectorAll("[data-carousel]").forEach(function(host){
 host.innerHTML='<div class="cf" role="region" aria-roledescription="carousel" aria-label="Media coverage"><div class="cf-stage">'+N.map(function(src,i){return '<button type="button" class="cfcard" aria-label="Newspaper clipping '+(i+1)+' of '+n+'"><img src="'+src+'" alt="" loading="lazy" draggable="false"></button>'}).join("")+'</div><button type="button" class="car-btn prev" aria-label="Previous clipping">'+chev(0)+'</button><button type="button" class="car-btn next" aria-label="Next clipping">'+chev(1)+'</button></div><div class="car-dots"></div>';
 var cards=[].slice.call(host.querySelectorAll(".cfcard")),dt=host.querySelector(".car-dots"),stage=host.querySelector(".cf-stage");
 for(var k=0;k<n;k++){(function(k){var b=document.createElement("button");b.type="button";b.setAttribute("aria-label","Show clipping "+(k+1));b.onclick=function(){go(k)};dt.appendChild(b)})(k)}
 hosts.push({cards:cards,dt:dt});
 var drag=null,moved=false;
 stage.addEventListener("pointerdown",function(e){drag=e.clientX;moved=false});
 stage.addEventListener("pointermove",function(e){if(drag!==null&&Math.abs(e.clientX-drag)>8)moved=true});
 stage.addEventListener("pointerup",function(e){if(drag===null)return;var dx=e.clientX-drag;drag=null;if(Math.abs(dx)>50){go(a+(dx<0?1:-1))}});
 stage.addEventListener("pointercancel",function(){drag=null});
 cards.forEach(function(c,i){c.addEventListener("click",function(){if(moved){moved=false;return}if(i===a){L=N;openLb(i)}else go(i)})});
 host.querySelector(".prev").onclick=function(){go(a-1)};host.querySelector(".next").onclick=function(){go(a+1)};
 host.addEventListener("keydown",function(e){if(e.key==="ArrowRight"){e.preventDefault();go(a+1)}if(e.key==="ArrowLeft"){e.preventDefault();go(a-1)}});
});
function go(i){a=((i%n)+n)%n;layout()}
function layout(){hosts.forEach(function(h){h.cards.forEach(function(c,i){var d=((i-a)%n+n)%n;if(d>n/2)d-=n;var ad=Math.abs(d),vis=ad<=2;c.style.transform="translateX("+(d*36)+"%) scale("+(1-ad*.14)+")";c.style.opacity=vis?1:0;c.style.zIndex=10-ad;c.style.pointerEvents=vis?"auto":"none";c.setAttribute("aria-hidden",vis?"false":"true");c.tabIndex=vis?0:-1;c.classList.toggle("on",d===0)});[].forEach.call(h.dt.children,function(b,k){b.classList.toggle("on",k===a)})})}
layout();
})();

document.querySelectorAll(".gtile").forEach(function(b,i,all){b.addEventListener("click",function(){var l=[].map.call(all,function(t){return t.querySelector("img").src});window.urjOpenPhotos(l,i)})});
