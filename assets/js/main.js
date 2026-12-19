
const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav-links');
if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});}
document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>nav?.classList.remove('open')));
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
const form=document.querySelector('#contact-form');
if(form){form.addEventListener('submit',e=>{
 e.preventDefault();
 const data=new FormData(form);
 const subject=encodeURIComponent('Travel enquiry — Super Action Travel Agency');
 const body=encodeURIComponent(
 `Name: ${data.get('name')}\nEmail: ${data.get('email')}\nPhone: ${data.get('phone')}\nDestination: ${data.get('destination')}\nTravel dates: ${data.get('dates')}\nTravellers: ${data.get('travellers')}\n\nMessage:\n${data.get('message')}`
 );
 window.location.href=`mailto:sarkarvvrik@gmail.com?subject=${subject}&body=${body}`;
 const status=document.querySelector('#form-status');
 if(status) status.textContent='Your email app should open with the enquiry filled in. Please send it from there.';
});}
