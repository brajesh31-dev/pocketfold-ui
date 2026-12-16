import {defineConfig} from 'vite';

const uuid=/function generateUUID\(\)\s*\{[\s\S]*?\n\}/;
const renderOnly=`
let __pfVisualState=0x6d2b79f5;
let __pfRenderId=0;
function __pfVisualUnit(){
  let bits=__pfVisualState;
  bits^=bits<<13;bits^=bits>>>17;bits^=bits<<5;
  __pfVisualState=bits>>>0;
  return __pfVisualState/4294967296;
}
function __pfRendererUUID(){
  if(typeof globalThis.crypto?.randomUUID==='function')return globalThis.crypto.randomUUID();
  // Local renderer keys are not credentials. The local module owns this counter.
  return '00000000-0000-4000-8000-'+(++__pfRenderId).toString(16).padStart(12,'0');
}
`;
const guardedRandom={
 name:'pocketfold-three-renderer-identifiers',
 enforce:'pre',
 transform(code,id){
  if(!id.replaceAll('\\','/').includes('/three/')||!code.includes('Math.random('))return null;
  if(code.includes('function generateUUID()')&&!uuid.test(code))throw Error('Three UUID source changed; review the pinned renderer build');
  const transformed=code.replace(uuid,'function generateUUID(){return __pfRendererUUID();}').replace(/\bMath\.random\(\s*\)/g,'__pfVisualUnit()');
  return {code:renderOnly+transformed,map:null};
 }
};
export default defineConfig({plugins:[guardedRandom],build:{lib:{entry:'tools/bench/scene.js',formats:['es'],fileName:()=> 'bench-renderer.js'},minify:true,target:'es2022',outDir:'/tmp/pocketfold-bench-build',emptyOutDir:true}});
