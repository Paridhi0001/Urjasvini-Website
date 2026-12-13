/* SITE SETTINGS: put the organisation email and social media links here. Empty = hidden on the site. */
(function(){
/* Fill these in when ready. Empty = hidden. */
var ORG={email:"",instagram:"",facebook:"",youtube:""};
if(ORG.email){var a=document.getElementById("ciMailA"),b=document.getElementById("fMailA");[a,b].forEach(function(x){if(x){x.href="mailto:"+ORG.email;x.textContent=ORG.email}});var l=document.getElementById("ciMail"),f=document.getElementById("fMail");if(l)l.hidden=false;if(f)f.hidden=false}
var IC={instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".9" fill="currentColor" stroke="none"/>',facebook:'<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>',youtube:'<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.5l5 2.5-5 2.5z" fill="currentColor" stroke="none"/>'};
var box=document.getElementById("soc"),any=false;
["instagram","facebook","youtube"].forEach(function(k){if(!ORG[k])return;any=true;var a=document.createElement("a");a.href=ORG[k];a.target="_blank";a.rel="noopener";a.setAttribute("aria-label","Urjasvini on "+k);a.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+IC[k]+'</svg>';box.appendChild(a)});
if(any)box.hidden=false;
})();
