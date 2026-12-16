import {defineConfig} from 'vite';

// The renderer uses these draws for visual/sampling utilities and object IDs.
// Transpile only Three's math calls and keep all application code in the scan.
const guardedRandom={
  name:'pocketfold-three-webcrypto',
  enforce:'pre',
  transform(code,id){
    if(!id.replaceAll('\\','/').includes('/three/')||!code.includes('Math.random('))return null;
    return {
      code:'function __pocketfoldCryptoUnit(){return globalThis.crypto.getRandomValues(new Uint32Array(1))[0]/4294967296;}\n'+code.replace(/\bMath\.random\(\s*\)/g,'__pocketfoldCryptoUnit()'),
      map:null
    };
  }
};
export default defineConfig({plugins:[guardedRandom],build:{lib:{entry:'tools/bench/scene.js',formats:['es'],fileName:()=> 'bench-renderer.js'},minify:true,target:'es2022',outDir:'/tmp/pocketfold-bench-build',emptyOutDir:true}});
