const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.querySelector('span').textContent=open?'−':'＋';});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.querySelector('span').textContent='＋';}));}

const galleryGrid=document.querySelector('.gallery-page-grid');
if(galleryGrid){
  const polishStyles=document.createElement('link');
  polishStyles.rel='stylesheet';
  polishStyles.href='gallery-polish.css';
  document.head.append(polishStyles);
  polishStyles.addEventListener('load',()=>{
    const galleryItems=[...galleryGrid.querySelectorAll('.gallery-page-item')];
    galleryItems.forEach((item,index)=>item.style.setProperty('--gallery-order',String(index%5)));
    galleryGrid.classList.add('motion-ready');
    if('IntersectionObserver' in window){
      const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
        if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target);}
      }),{rootMargin:'0px 0px -5% 0px',threshold:.08});
      galleryItems.forEach(item=>revealObserver.observe(item));
    }else{
      galleryItems.forEach(item=>item.classList.add('is-visible'));
    }
  });
}

const lightbox=document.querySelector('.lightbox');
const lightboxImage=lightbox?.querySelector('img');
const galleryButtons=[...document.querySelectorAll('.gallery-page-grid .photo-button[data-full]')];
let activePhoto=0;
let returnFocus=null;
let lightboxCount=null;
function showPhoto(index){
  if(!lightbox||!lightboxImage||galleryButtons.length===0)return;
  activePhoto=(index+galleryButtons.length)%galleryButtons.length;
  const button=galleryButtons[activePhoto];
  lightboxImage.src=button.dataset.full;
  lightboxImage.alt=button.querySelector('img')?.alt||'Portfolio photograph';
  if(lightboxCount)lightboxCount.textContent=String(activePhoto+1).padStart(2,'0')+' / '+String(galleryButtons.length).padStart(2,'0');
}
function closeLightbox(){
  if(!lightbox)return;
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden','true');
  if(lightboxImage)lightboxImage.src='';
  returnFocus?.focus();
}
if(lightbox&&lightboxImage&&galleryButtons.length){
  const previous=document.createElement('button');
  previous.className='lightbox-nav lightbox-prev';
  previous.type='button';
  previous.setAttribute('aria-label','Previous photograph');
  previous.textContent='‹';
  const next=document.createElement('button');
  next.className='lightbox-nav lightbox-next';
  next.type='button';
  next.setAttribute('aria-label','Next photograph');
  next.textContent='›';
  lightboxCount=document.createElement('p');
  lightboxCount.className='lightbox-count';
  lightboxCount.setAttribute('aria-live','polite');
  lightboxCount.setAttribute('aria-atomic','true');
  lightbox.append(previous,next,lightboxCount);
  previous.addEventListener('click',()=>showPhoto(activePhoto-1));
  next.addEventListener('click',()=>showPhoto(activePhoto+1));
  galleryButtons.forEach((button,index)=>button.addEventListener('click',()=>{
    returnFocus=button;
    showPhoto(index);
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden','false');
    lightbox.querySelector('.lightbox-close')?.focus();
  }));
}
lightbox?.querySelector('.lightbox-close')?.addEventListener('click',closeLightbox);
lightbox?.addEventListener('click',event=>{if(event.target===lightbox)closeLightbox();});
document.addEventListener('keydown',event=>{
  if(!lightbox?.classList.contains('open'))return;
  if(event.key==='Escape')closeLightbox();
  if(event.key==='ArrowLeft')showPhoto(activePhoto-1);
  if(event.key==='ArrowRight')showPhoto(activePhoto+1);
});
