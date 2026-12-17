// Applies the components of decision-tree-additions.json for one stack.
// usage: node decision-tree-add.js <in.json> <out.json> <web|ios|android>
const fs=require('fs'),path=require('path');
const [inFile,outFile,stack]=process.argv.slice(2);
const t=JSON.parse(fs.readFileSync(inFile));
const adds=JSON.parse(fs.readFileSync(path.join(__dirname,'decision-tree-additions.json')))[stack]||[];
const ids=new Set();(function w(n){ids.add(n.id);(n.children||[]).forEach(w);})(t);
for(const a of adds){
  if(ids.has(a.id))throw new Error(`id "${a.id}" already exists (${stack})`);
  let done=false;
  (function w(n){(n.children||[]).forEach((c,i)=>{
    if(done)return;
    if(c.id===a.at||c.component===a.at){
      const comp=a.component;
      n.children[i]={id:a.id,label:a.nodeLabel||c.label,question:a.question,children:[
        {id:'c-'+comp,label:a.label||comp,component:comp},
        {...c,label:a.elseLabel||c.label}]};
      done=true;ids.add(a.id);
    }else w(c);});})(t);
  if(!done)throw new Error(`"${a.at}" not found in the ${stack} tree (for ${a.component})`);
}
fs.writeFileSync(outFile,JSON.stringify(t));
if(adds.length)console.error(stack,'added:',adds.map(a=>a.component).join(', '));
