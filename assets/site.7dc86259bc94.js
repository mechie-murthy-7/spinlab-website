/* Small progressive enhancements; all page content is already in the HTML. */
document.documentElement.classList.add('js');
const toggle=document.querySelector('.menu-toggle');
const navigation=document.querySelector('.primary-nav');
toggle?.addEventListener('click',()=>{
  const open=toggle.getAttribute('aria-expanded')!=='true';
  toggle.setAttribute('aria-expanded',String(open));
  navigation.classList.toggle('is-open',open);
});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&toggle?.getAttribute('aria-expanded')==='true'){
    toggle.setAttribute('aria-expanded','false');navigation.classList.remove('is-open');toggle.focus();
  }
});
const form=document.querySelector('.publication-filters');
if(form){
  const search=document.getElementById('paper-search'),category=document.getElementById('paper-area'),year=document.getElementById('paper-year');
  const rows=[...document.querySelectorAll('[data-paper]')].map(node=>({node,text:node.textContent.toLocaleLowerCase()}));
  const groups=[...document.querySelectorAll('[data-year-group]')];
  const apply=()=>{
    const query=search.value.toLocaleLowerCase().trim();let any=false;
    for(const {node,text} of rows){
      const visible=(!query||text.includes(query))&&(!category.value||node.dataset.area===category.value)&&(!year.value||node.dataset.year===year.value);
      node.hidden=!visible;any ||= visible;
    }
    for(const group of groups)group.hidden=![...group.querySelectorAll('[data-paper]')].some(row=>!row.hidden);
    document.getElementById('paper-empty').hidden=any;
  };
  form.addEventListener('submit',e=>e.preventDefault());form.addEventListener('input',apply);form.addEventListener('change',apply);
  form.addEventListener('reset',()=>setTimeout(apply,0));
}
const slides=[...document.querySelectorAll('.group-slide')];let slideIndex=0;
document.querySelectorAll('[data-slide]').forEach(button=>button.addEventListener('click',()=>{
  slideIndex=(slideIndex+Number(button.dataset.slide)+slides.length)%slides.length;
  slides.forEach((slide,i)=>{slide.hidden=i!==slideIndex;});
}));
