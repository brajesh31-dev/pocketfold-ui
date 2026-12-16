import './foldout-stack/index.js?edition=photo-02';
import './index-drawer/index.js?edition=studio-03';
import './specimen-loupe/index.js?edition=studio-03';

import {photos,notes} from './foldout-stack/demo-data.js?edition=photo-02';

const stack=document.querySelector('#material-folder'),field=document.querySelector('#field-folder');
stack.items=photos;field.items=notes;
stack.setAttribute('scatter','.68');field.setAttribute('scatter','.74');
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
 range.value='68';range.dispatchEvent(new Event('input'));status.textContent='Closed';
});
