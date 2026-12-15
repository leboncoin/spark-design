const fs=require('fs'),path=require('path');
const [treeFile,outDir,name='decision-tree',title='Decision tree',source='Source: Spark Storybook, *Components list > Decision tree*.']=process.argv.slice(2);
const t=JSON.parse(fs.readFileSync(treeFile));
const specs=new Set(fs.readdirSync(path.join(outDir,'..','components')));
const alias={TextEditor:'text-area',TextField:'input',Toggle:'switch',ButtonImage:'icon-button',UserAvatar:'avatar',RatingInput:'rating',BottomSheet:'bottom-sheet',ProgressBar:'progress-bar',TextInput:'input',RadioButton:'radio-button',Snackbar:'toast-snackbar',TextEditor:'text-area',Textarea:'text-area',TextLink:'textlink',Toast:'toast-snackbar',Snackbar:'toast-snackbar',Dialog:'modal-dialog',AlertDialog:'alert-dialog',RadioGroup:'radio-button',Radio:'radio-button',Tabs:'tab',Tab:'tab',SegmentedControl:'segmented-control',MultilineTextField:'text-area',ComboBox:'combobox',DropdownMenu:'menu',ModalScaffold:'modal-dialog',Progressbar:'progress-bar',Placeholder:'skeleton',FloatingActionButton:'button'};
const kebab=s=>s.replace(/([a-z0-9])([A-Z])/g,'$1-$2').replace(/([A-Z])([A-Z][a-z])/g,'$1-$2').toLowerCase();
const link=c=>{let f=(alias[c]||kebab(c))+'.md';return specs.has(f)?`[${c}](../components/${f})`:`**${c}**`;};
const missing=new Set();
let md=['# '+title,'','Answer the questions to find the component to use.','',source,'','!['+title+'](assets/'+name+'.png)',''];
function walk(n,d){
  for(const c of n.children||[]){
    const ind='  '.repeat(d);
    if(c.component){const l=link(c.component);if(l.startsWith('**'))missing.add(c.component);md.push(`${ind}- ${c.label===c.component?'→':c.label+' →'} ${l}`);}
    else{md.push(`${ind}- ${c.label}`);if(c.question)md.push(`${ind}  - *${c.question}*`);walk(c,d+2);}
  }
}
md.push('## Tree','',`**${t.question}**`,'');walk(t,0);
// mermaid
const q=s=>'"'+s.replace(/"/g,'#quot;')+'"';
let mm=['flowchart LR'];let i=0;const id=new Map();const nid=n=>{if(!id.has(n))id.set(n,'n'+(i++));return id.get(n);};
function m(n){const a=nid(n);
  mm.push(`  ${a}${n.component?'(['+q(n.component)+'])':'{{'+q(n.question||n.label)+'}}'}`);
  if(n.component)mm.push(`  class ${a} comp`);
  for(const c of n.children||[]){if(!c.component){m(c);mm.push(`  ${a} -->|${q(c.label)}| ${nid(c)}`);}else{m(c);mm.push(`  ${a} --> ${nid(c)}`);}}}
m(t);mm.push('  classDef comp fill:#094171,color:#fff,stroke:#094171');
fs.writeFileSync(path.join(outDir,'assets',name+'.mmd'),mm.join('\n')+'\n');
md.push('','## Diagram source','','```mermaid',...mm,'```','');
fs.writeFileSync(path.join(outDir,name+'.md'),md.join('\n'));
console.log('no spec file:',[...missing].join(', '));
