/* Count-up animation for the numbers in "Every Number Tells a Story" and About > Impact. */
(function(){
var grids=[].slice.call(document.querySelectorAll(".grid")).filter(function(g){return g.querySelector("b")});if(!grids.length)return;
var rm=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,hasIO="IntersectionObserver" in window;
function nums(g){return[].slice.call(g.querySelectorAll("b")).map(function(b){if(!b.hasAttribute("data-t")){var m=b.textContent.trim().match(/^(\d+)(.*)$/);if(!m)return null;b.setAttribute("data-t",m[1]);b.setAttribute("data-s",m[2])}return{el:b,t:+b.getAttribute("data-t"),s:b.getAttribute("data-s")}}).filter(Boolean)}
function run(g){var list=nums(g),d=1800,st=null;
 function step(ts){if(!st)st=ts;var p=Math.min((ts-st)/d,1),e=1-Math.pow(1-p,3);list.forEach(function(n){n.el.textContent=Math.round(n.t*e)+n.s});if(p<1)requestAnimationFrame(step)}
 requestAnimationFrame(step)}
if(rm||!hasIO)return;
grids.forEach(function(g){nums(g).forEach(function(n){n.el.textContent="0"+n.s})});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io.unobserve(e.target);run(e.target)}})},{threshold:.5});
grids.forEach(function(g){io.observe(g)});
})();
