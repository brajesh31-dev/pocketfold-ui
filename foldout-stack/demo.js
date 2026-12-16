import './index.js?edition=photo-02';
import {photos} from './demo-data.js?edition=photo-02';
const folder=document.querySelector('pk-foldout-stack');
folder.items=photos;
folder.setAttribute('scatter','.68');
