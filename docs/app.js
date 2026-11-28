'use strict';

// Use the hero link as the single source for booking destinations.
const bookingLink = document.getElementById('book-a-conversation');
document.querySelectorAll('[data-booking-link]').forEach(link => {
  link.href = bookingLink.href;
  link.rel = bookingLink.rel;
});

document.querySelectorAll('[data-image]').forEach(frame => {
  if (!frame.dataset.image.trim()) return;

  const image = new Image();
  image.alt = frame.dataset.imageAlt;
  image.decoding = 'async';
  image.style.objectPosition = frame.dataset.imagePosition;
  if (frame.classList.contains('project-cover')) image.loading = 'lazy';
  image.addEventListener('load', () => { image.classList.add('is-loaded'); }, { once: true });
  image.addEventListener('error', () => image.remove(), { once: true });
  // The fixed-size frame is visible before the image and remains on a load failure.
  image.className = 'configured-image';
  frame.append(image);
  image.src = frame.dataset.image;
});

document.querySelectorAll('[data-project][data-destination]').forEach(project => {
  const destination = project.dataset.destination.trim();
  if (!/^https?:\/\//i.test(destination)) return;
  let url;
  try {
    url = new URL(destination);
  } catch {
    return;
  }

  const title = project.querySelector('h3');
  const link = document.createElement('a');
  link.href = url.href;
  link.textContent = title.textContent;
  title.replaceChildren(link);
});

document.querySelector('.work-filters').hidden = false;
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
  document.querySelectorAll('[data-filter]').forEach(b=>{b.setAttribute('aria-pressed',String(b===button));});
  let count=0;
  document.querySelectorAll('[data-category]').forEach(card=>{card.hidden=button.dataset.filter!=='all'&&card.dataset.category!==button.dataset.filter;if(!card.hidden)count++;});
  document.getElementById('filter-status').textContent=count+' project'+(count===1?'':'s')+' shown.';
}));
const form=document.getElementById('brief-form'),steps=[...document.querySelectorAll('.brief-step')],next=document.getElementById('brief-next'),back=document.getElementById('brief-back'),hint=document.getElementById('brief-hint'),result=document.getElementById('brief-result');
const names=['priority','context','stage'];
let currentStep=0,currentBrief=null;
form.hidden=false;
function selected(name){return form.querySelector('input[name="'+name+'"]:checked')?.value;}
function updateStep(focus){
  steps.forEach((step,i)=>step.hidden=i!==currentStep);
  next.disabled=!selected(names[currentStep]);
  next.textContent=currentStep===2?'See my starting point':'Continue';
  back.hidden=currentStep===0;
  hint.hidden=currentStep!==0;
  hint.textContent=next.disabled?'Select one to continue.':'Ready when you are.';
  document.getElementById('step-label').textContent='QUESTION 0'+(currentStep+1)+' / 03';
  document.querySelectorAll('.progress-bars i').forEach((bar,i)=>bar.classList.toggle('filled',i<=currentStep));
  if(focus){const legend=steps[currentStep].querySelector('legend');legend.tabIndex=-1;legend.focus();}
}
form.addEventListener('change',()=>updateStep(false));
back.addEventListener('click',()=>{if(currentStep>0){currentStep--;updateStep(true);}});
form.addEventListener('submit',event=>{
  event.preventDefault();if(!selected(names[currentStep]))return;
  if(currentStep<2){currentStep++;updateStep(true);return;}
  currentBrief=StudioBrief.createBrief(Object.fromEntries(names.map(name=>[name,selected(name)])));
  document.getElementById('result-title').textContent=currentBrief.title;
  document.getElementById('result-description').textContent=currentBrief.description;
  document.getElementById('result-context').textContent=currentBrief.context+' · '+currentBrief.stage+'. '+currentBrief.contextNote;
  document.getElementById('result-steps').replaceChildren(...currentBrief.steps.map(text=>{const li=document.createElement('li');li.textContent=text;return li;}));
  document.getElementById('brief-email').href=currentBrief.email;
  form.hidden=true;result.hidden=false;result.focus();
});
document.getElementById('brief-reset').addEventListener('click',()=>{
  form.reset();currentStep=0;currentBrief=null;form.hidden=false;result.hidden=true;delete document.getElementById('copy-brief').dataset.feedback;document.getElementById('copy-brief').textContent='Copy brief';document.getElementById('copy-status').textContent='';updateStep(true);
});
document.getElementById('copy-brief').addEventListener('click',async()=>{
  if(!currentBrief)return;
  try{
    if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(currentBrief.text);
    else{const field=document.createElement('textarea');field.value=currentBrief.text;field.setAttribute('aria-label','Project brief');field.style.position='fixed';field.style.left='-9999px';document.body.append(field);field.select();const ok=document.execCommand('copy');field.remove();if(!ok)throw new Error('Copy unavailable');}
    document.getElementById('copy-brief').dataset.feedback='success';document.getElementById('copy-brief').textContent='Copied';document.getElementById('copy-status').textContent='Project brief copied to your clipboard.';
  }catch{document.getElementById('copy-status').textContent='Clipboard access is unavailable. Use Email this brief to open the full text in your email app.';document.getElementById('copy-brief').dataset.feedback='error';document.getElementById('copy-brief').textContent='Retry copy';}
});
updateStep(false);
