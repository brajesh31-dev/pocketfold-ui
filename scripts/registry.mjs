import {mkdir,readFile,writeFile} from 'node:fs/promises';
const home='https://brajesh31-dev.github.io/pocketfold-ui';
const packageRoot='https://cdn.jsdelivr.net/gh/brajesh31-dev/pocketfold-ui';
const plan=JSON.parse(await readFile(new URL('../release-plan.json',import.meta.url),'utf8'));
const directory=new URL('../dist/r/',import.meta.url);
if(!/^\d+\.\d+\.\d+$/.test(plan.version)||plan.components.length!==7||new Set(plan.components.map(({slug})=>slug)).size!==7)throw Error('Invalid release plan');
await mkdir(directory,{recursive:true});
const items=[];
for(const {slug,title} of plan.components){
 if(!/^[a-z][a-z0-9-]+$/.test(slug))throw Error('Invalid component slug');
 const pkg=JSON.parse(await readFile(new URL('../'+slug+'/package.json',import.meta.url),'utf8'));
 if(pkg.version!==plan.version)throw Error('Release plan differs from manifest: '+slug);
 const path='pocketfold/'+slug+'.js';
 const file={path,type:'registry:file',target:'~/public/'+path};
 const description=pkg.description||'Pocketfold UI browser-native custom element.';
 const item={name:slug,type:'registry:item',title,description,files:[file]};
 items.push(item);
 const target=packageRoot+'@'+slug+'-v'+plan.version+'/'+slug+'/index.js';
 const content='/** @license MIT; see https://github.com/brajesh31-dev/pocketfold-ui/blob/main/LICENSE */\nimport '+JSON.stringify(target)+';\n';
 await writeFile(new URL(slug+'.json',directory),JSON.stringify({$schema:'https://ui.shadcn.com/schema/registry-item.json',...item,files:[{...file,content}]},null,2)+'\n');
}
await writeFile(new URL('registry.json',directory),JSON.stringify({$schema:'https://ui.shadcn.com/schema/registry.json',name:'pocketfold-ui',homepage:home,items},null,2)+'\n');
