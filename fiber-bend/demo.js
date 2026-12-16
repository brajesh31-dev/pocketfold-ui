import './index.js';
const instrument=document.querySelector('pk-fiber-bend'),button=document.querySelector('#sound'),output=document.querySelector('output');
button.addEventListener('click',()=>{const enabled=instrument.toggleAttribute('sound');button.setAttribute('aria-pressed',String(enabled));button.textContent=enabled?'Sound on':'Sound off';});
instrument.addEventListener('fiberbendchange',({detail})=>{output.textContent=detail.value+' mm of compression';});
