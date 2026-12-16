import './foldout-stack/index.js';
const stack=document.querySelector('pk-foldout-stack');
const status=document.querySelector('#stack-status'),range=document.querySelector('#scatter'),value=document.querySelector('#spread-value');
document.querySelectorAll('input[type=radio]').forEach(r=>r.addEventListener('change',()=>{if(r.checked)stack.setAttribute(r.name,r.value)}));
range.addEventListener('input',()=>{stack.setAttribute('scatter',String(Number(range.value)/100));value.textContent=range.value+'%';});
stack.addEventListener('foldoutstackchange',({detail})=>{status.textContent=detail.pinned?'Pinned open':detail.open?'Previewing':'Closed';});
document.querySelector('#reset').addEventListener('click',()=>{
 stack.open=false;
 for(const [name,initial] of [['presentation','tiles'],['trigger','hover']]){
  document.querySelector('input[name="'+name+'"][value="'+initial+'"]').checked=true;
  stack.setAttribute(name,initial);
 }
 range.value='56';range.dispatchEvent(new Event('input'));status.textContent='Closed';
});
