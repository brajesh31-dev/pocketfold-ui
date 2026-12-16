import './index.js';
const instrument=document.querySelector('pk-folio-balance'),button=document.querySelector('#sound'),output=document.querySelector('output');
button.addEventListener('click',()=>{const enabled=instrument.toggleAttribute('sound');button.setAttribute('aria-pressed',String(enabled));button.textContent=enabled?'Sound on':'Sound off';});
instrument.addEventListener('foliobalancechange',({detail})=>{output.textContent=detail.left+' g left · '+detail.right+' g right'+(detail.balanced?' · balanced':'');});
