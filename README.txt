URJASVINI SPECIAL SCHOOL WEBSITE
================================

Folders
  index.html   the page (all sections and pages live here)
  css/         style.css  - all styling
  js/          booking.js, router.js, counter.js, media.js, site-settings.js
  images/      logo, icons, photos and newspaper clippings

How to put it online (free): go to app.netlify.com/drop and drag the whole
"Urjasvini-Website" folder (or this zip) onto the page. You get a link.

Things you will want to change
  Email that receives booking / contact forms ... js/booking.js   -> CFG.mail
  Phone, WhatsApp number, address ................ js/booking.js   -> CFG (wa, addr)
                                                   and index.html (search "78692")
  Organisation email + Instagram/Facebook/YouTube  js/site-settings.js
  Replace a photo ................................ put a file with the SAME name in images/

Booking emails (FormSubmit.co)
  The first time a form is submitted on the live site, FormSubmit sends an
  activation email to the address in CFG.mail. Click the link in it once.
  After that every booking / enquiry is emailed to that address.
  (Test on the live link, not by double-clicking index.html on your computer:
   the email service is meant to be used from a website address.)
