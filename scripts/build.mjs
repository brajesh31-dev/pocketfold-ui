import {cp,mkdir,rm,writeFile} from 'node:fs/promises';
const out=new URL('../dist/',import.meta.url);
const revision=process.env.GITHUB_SHA??'local';
if(!/^(?:[a-f0-9]{40}|local)$/.test(revision))throw Error('Invalid commit revision');
await rm(out,{recursive:true,force:true});
await mkdir(out,{recursive:true});
for(const name of ['index.html','studio.css','workbench.js','assets','foldout-stack','gatefold-proof','paper-loom','watermark-lift','carbon-duplex','fiber-bend','folio-balance','docs','LICENSE','README.md','CHANGELOG.md','SECURITY.md','CONTRIBUTING.md','llm.txt','llms.txt']){
 await cp(new URL('../'+name,import.meta.url),new URL(name,out),{recursive:true});
}
await writeFile(new URL('revision.txt',out),revision+'\n');
await writeFile(new URL('.nojekyll',out),'');
await import('./registry.mjs');
