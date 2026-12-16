import {defineConfig} from 'vite';
export default defineConfig({build:{lib:{entry:'tools/bench/scene.js',formats:['es'],fileName:()=> 'bench-renderer.js'},minify:true,target:'es2022',outDir:'/tmp/pocketfold-bench-build',emptyOutDir:true}});
