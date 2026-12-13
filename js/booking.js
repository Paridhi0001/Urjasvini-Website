/* Booking + contact forms. Emails go to CFG.mail (via FormSubmit). Change phone / WhatsApp / address in CFG below. */
document.addEventListener("DOMContentLoaded",function(){
var CFG={mail:"paridhitalreja8614@gmail.com",wa:"917869215093",school:"Urjasvini Special School",addr:"100-A, Baikunth Dham Colony, Old Palasia, Saket, Indore, MP 452018"};
var ENDPOINT="https://formsubmit.co/ajax/"+CFG.mail;
var $=function(i){return document.getElementById(i)},dlg=$("bk"),fv=$("bkForm"),dv=$("bkDone"),sum=$("bkSum"),acts=$("bkActs"),err=$("bkErr"),ban=$("bkBan"),ttl=$("bkT"),dateEl=$("bkDate"),last=null;
function pad(n){return(n<10?"0":"")+n}
function iso(d){return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate())}
dateEl.min=iso(new Date());
function view(w){fv.hidden=w!=="f";dv.hidden=w!=="d"}
function show(){if(dlg.showModal){if(!dlg.open)dlg.showModal()}else dlg.setAttribute("open","")}
function openBook(){ttl.textContent="Book a Consultation";view("f");show()}
function closeBook(){if(dlg.close)dlg.close();else dlg.removeAttribute("open")}
document.querySelectorAll("[data-book]").forEach(function(a){a.addEventListener("click",function(e){e.preventDefault();openBook()})});
$("bkClose").onclick=closeBook;$("bkBack").onclick=function(){view("f")};
dlg.addEventListener("click",function(e){if(e.target===dlg)closeBook();var a=e.target.closest&&e.target.closest('a[href^="#/"]');if(a)closeBook()});
dateEl.addEventListener("change",function(){var d=new Date(dateEl.value+"T00:00");dateEl.setCustomValidity(d.getDay()===0?"We are closed on Sundays. Please pick Mon to Sat.":"")});
function fmtDate(v){return new Date(v+"T00:00").toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short",year:"numeric"})}
function to24(t){var m=t.match(/(\d+):(\d+) (AM|PM)/);return +m[1]%12+(m[3]==="PM"?12:0)}
function calLink(date,slot,title,details){var h=to24(slot),d=date.replace(/-/g,""),a=d+"T"+pad(h)+"0000",b=d+"T"+pad(h+1)+"0000";return"https://calendar.google.com/calendar/render?action=TEMPLATE&text="+encodeURIComponent(title)+"&dates="+a+"/"+b+"&details="+encodeURIComponent(details)+"&location="+encodeURIComponent(CFG.addr)}
function copy(t,btn){var done=function(){btn.textContent="Copied \u2713"};function fb(){var x=document.createElement("textarea");x.value=t;document.body.appendChild(x);x.select();try{document.execCommand("copy");done()}catch(e){btn.textContent="Select and copy manually"}x.remove()}
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(done,fb)}else fb()}
function send(payload){
 var ctl=window.AbortController?new AbortController():null,t=setTimeout(function(){if(ctl)ctl.abort()},15000);
 return fetch(ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify(payload),signal:ctl?ctl.signal:undefined})
 .then(function(r){clearTimeout(t);return r.json().catch(function(){return{}}).then(function(j){if(!r.ok||j.success==="false"||j.success===false)throw new Error(j.message||("HTTP "+r.status));return j})},function(e){clearTimeout(t);throw e})}
function setBan(k,m){ban.className="ban "+k;ban.textContent=m}
function mk(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;e.textContent=txt;return e}
function render(job,failed){acts.innerHTML="";
 var w=mk("a",failed?"pri":"","Message us on WhatsApp");w.target="_blank";w.rel="noopener";w.href="https://wa.me/"+CFG.wa+"?text="+encodeURIComponent(job.text);acts.appendChild(w);
 if(job.cal&&!failed){var c=mk("a","","Add to Google Calendar");c.target="_blank";c.rel="noopener";c.href=job.cal;acts.appendChild(c)}
 var b=mk("button","","Copy details");b.type="button";b.onclick=function(){copy(job.text,b)};acts.appendChild(b);
 if(failed){var r=mk("button","","Try again");r.type="button";r.onclick=function(){submit(job)};acts.appendChild(r)}}
function submit(job){
 last=job;sum.textContent=job.text;acts.innerHTML="";setBan("wait","Sending your request\u2026");view("d");show();
 send(job.payload).then(function(){setBan("ok","Thank you! Your request has been sent. Our team will call you to confirm.");render(job,false);fv.reset();},
  function(){setBan("fail","We could not send your request automatically. Please message us on WhatsApp or call +91 78692 15093.");render(job,true)})}
fv.addEventListener("submit",function(e){e.preventDefault();err.hidden=true;
 if(!fv.checkValidity()){err.textContent=(dateEl.validationMessage&&!dateEl.validity.valueMissing)?dateEl.validationMessage:"Please fill all the required fields (marked *).";err.hidden=false;fv.reportValidity();return}
 var f=new FormData(fv),g=function(k){return(f.get(k)||"").toString().trim()};
 if(g("_honey"))return;
 var text=["Appointment request - "+CFG.school,"","Parent: "+g("parent"),"Phone: "+g("phone"),"Email: "+(g("email")||"-"),"Child: "+g("child")+" ("+g("age")+")","Concern: "+g("concern"),"Mode: "+g("mode"),"Preferred: "+fmtDate(g("date"))+", "+g("slot"),"Notes: "+(g("notes")||"-")].join("\n");
 var p={name:g("parent"),phone:g("phone"),email:g("email"),child_name:g("child"),child_age:g("age"),concern:g("concern"),mode:g("mode"),preferred_date:fmtDate(g("date")),preferred_time:g("slot"),notes:g("notes")||"-",_subject:"New appointment request: "+g("child")+" ("+g("concern")+")",_template:"table",_captcha:"false"};
 if(!p.email)delete p.email;
 submit({text:text,payload:p,cal:calLink(g("date"),g("slot"),"Consultation - "+CFG.school,text)})});
var cf=$("cf");cf.addEventListener("submit",function(e){e.preventDefault();var f=new FormData(cf),g=function(k){return(f.get(k)||"").toString().trim()};
 var text=["Website enquiry - "+CFG.school,"","Name: "+g("fn")+" "+g("ln"),"Email: "+g("em"),"Phone: "+g("ph"),"Message: "+(g("msg")||"-")].join("\n");
 ttl.textContent="Your enquiry";
 submit({text:text,payload:{name:g("fn")+" "+g("ln"),email:g("em"),phone:g("ph"),message:g("msg")||"-",_subject:"Website enquiry from "+g("fn"),_template:"table",_captcha:"false"},cal:null});cf.reset()});
var nv=document.querySelector("nav"),bg=document.querySelector(".burger");
if(nv&&bg){bg.addEventListener("click",function(e){e.stopPropagation();var o=nv.classList.toggle("open");bg.setAttribute("aria-expanded",o?"true":"false")});
 window.addEventListener("hashchange",function(){nv.classList.remove("open");bg.setAttribute("aria-expanded","false")});
 document.addEventListener("click",function(e){if(!nv.contains(e.target)){nv.classList.remove("open");bg.setAttribute("aria-expanded","false")}})}
});
