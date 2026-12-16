import './index.js';
import {photos} from './demo-data.js';
const folder=document.querySelector('pk-foldout-stack');
folder.items=photos;
folder.setAttribute('scatter','.68');
