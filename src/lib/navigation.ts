export function scrollToArchive(smooth=true){
 const scene=document.getElementById('inicio');
 if(!scene)return;
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(reduced){document.getElementById('universos')?.scrollIntoView({behavior:'instant'});return}
 const top=window.scrollY+scene.getBoundingClientRect().top;
 const distance=Math.max(0,scene.offsetHeight-window.innerHeight);
 window.scrollTo({top:top+distance,behavior:smooth&&!reduced?'smooth':'instant'});
}
