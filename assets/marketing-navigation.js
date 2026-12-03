/* Native details keeps calculator links usable without JavaScript. */
(()=>{
 const dropdown=document.querySelector('.calculator-dropdown');if(!dropdown)return;
 document.addEventListener('pointerdown',e=>{if(!dropdown.contains(e.target))dropdown.open=false;});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&dropdown.open){dropdown.open=false;dropdown.querySelector('summary').focus();}});
 dropdown.addEventListener('focusout',e=>{if(e.relatedTarget&&!dropdown.contains(e.relatedTarget))dropdown.open=false;});
 dropdown.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{dropdown.open=false;}));
})();
