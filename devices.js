// Shrinks the laptop and monitor mockups to fit on wider screens.
// Uses transform, not zoom: Safari keeps small text full size under zoom, which breaks the layout.
// On phones devices.css lays the same screens out at full size instead.
(()=>{
const small=matchMedia('(max-width:760px)');
const fit=()=>document.querySelectorAll('.lap,.mon').forEach(el=>{
  const s=el.style;s.transform=s.marginLeft=s.marginRight=s.marginBottom='';
  if(small.matches)return;
  const p=el.parentElement,cs=getComputedStyle(p),w=p.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);
  if(w<=0)return;
  const W=el.offsetWidth,z=Math.min(1,w/(W*1.12));
  s.transformOrigin='0 0';s.transform=`scale(${z})`;
  s.marginLeft=(w-W*z)/2+'px';s.marginRight='0';s.marginBottom=-(1-z)*el.offsetHeight+'px';
});
addEventListener('resize',fit);addEventListener('load',fit);
addEventListener('hashchange',()=>setTimeout(fit,0));setTimeout(fit,0);
if(document.fonts)document.fonts.ready.then(fit);
})();
