// Generates the decision tree markdown + mermaid diagrams, split by family
// (overview diagram + one diagram per family, the grand-children of the root).
// Usage: node decision-tree-gen.js <tree.json> <outDir> [name] [title] [source]
// Writes <outDir>/<name>.md and <outDir>/assets/*.mmd. script/decision-tree-build.sh renders the PNG files.
// Exits 1 when a name stays in bold although a DSDS entry matches it.
const fs=require('fs'),path=require('path');
const [treeFile,outDir,name='decision-tree',title='Decision tree',source='Source: Spark Storybook, *Components list > Decision tree*.']=process.argv.slice(2);
const t=JSON.parse(fs.readFileSync(treeFile));
// Component name (web, iOS or Android) to the id of its DSDS entry, for the names that kebab-case does not map.
const alias={TextEditor:'textarea',TextField:'input',Toggle:'switch',ButtonImage:'icon-button',UserAvatar:'avatar',RatingInput:'rating-input',Rating:'rating-input',BottomSheet:'bottom-sheet',ProgressBar:'progress',TextInput:'input',RadioButton:'radio-group',Snackbar:'toast',Textarea:'textarea',TextLink:'text-link',Toast:'toast',Dialog:'dialog',AlertDialog:'alert-dialog',RadioGroup:'radio-group',Radio:'radio-group',Tabs:'tabs',Tab:'tabs',SegmentedControl:'segmented-control',MultilineTextField:'textarea',ComboBox:'combobox',DropdownMenu:'menu',ModalScaffold:'dialog',Progress:'progress',Progressbar:'progress',Placeholder:'skeleton',RatingDisplay:'rating-display',IconToggleButton:'icon-button',FloatingActionButton:'button',CheckboxCard:'checkbox',RadioCard:'radio-group','Checkbox.Card':'checkbox','RadioButton.Card':'radio-group',ModalNavigationDrawer:'drawer'};
const familyTitles={'data-entry':'Data entry','action-or-nav':'Actions & navigation','feedback':'Status & feedback','structure-utility':'Structure & utility'};
const kebab=s=>s.replace(/([a-z0-9])([A-Z])/g,'$1-$2').replace(/([A-Z])([A-Z][a-z])/g,'$1-$2').toLowerCase();
// A name links to its DSDS entry (by id), otherwise stays bold.
const dsdsDir=path.join(outDir,'..','..','..','dsds','components');
const dsdsIds=new Set(fs.readdirSync(dsdsDir).filter(f=>f.endsWith('.dsds.yaml')).map(f=>f.slice(0,-'.dsds.yaml'.length)));
// Entries indexed by normalised id and name, to catch a bold name whose entry has another id.
const norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
const dsdsByName=new Map();
for(const id of dsdsIds){
  const m=fs.readFileSync(path.join(dsdsDir,id+'.dsds.yaml'),'utf8').match(/^name:\s*['"]?(.+?)['"]?\s*$/m);
  dsdsByName.set(norm(id),id);if(m)dsdsByName.set(norm(m[1]),id);
}
const link=c=>{
  const id=[kebab(c),alias[c]].find(i=>i&&dsdsIds.has(i));
  if(id)return `[${c}](${path.relative(outDir,path.join(dsdsDir,id+'.dsds.yaml')).split(path.sep).join('/')})`;
  if(dsdsByName.has(norm(c)))unlinked.set(c,dsdsByName.get(norm(c)));
  return `**${c}**`;
};
// missing: names left in bold (no DSDS entry). unlinked: bold names that match an entry anyway, which fails the build.
const missing=new Set(),unlinked=new Map();
const q=s=>'"'+s.replace(/"/g,'#quot;')+'"';
const CLASSES=['  classDef comp fill:#094171,color:#fff,stroke:#094171','  classDef family fill:#fff,color:#094171,stroke:#094171,stroke-width:2px'];

// Families: non-component grand-children of the root (component leaves stay in the overview).
const families=[];
for(const l1 of t.children||[])for(const l2 of l1.children||[])if(!l2.component)families.push({node:l2,parent:l1,slug:l2.id,title:familyTitles[l2.id]||l2.label});
const famOf=new Map(families.map(f=>[f.node,f]));

// Writes the nested Markdown list of a family: questions in italics, components as links.
function walk(n,d,md){
  for(const c of n.children||[]){
    const ind='  '.repeat(d);
    if(c.component){const l=link(c.component);if(l.startsWith('**'))missing.add(c.component);md.push(`${ind}- ${c.label===c.component?'→':c.label+' →'} ${l}`);}
    else{md.push(`${ind}- ${c.label}`);if(c.question)md.push(`${ind}  - *${c.question}*`);walk(c,d+2,md);}
  }
}
// Builds the Mermaid flowchart lines. With stopAt, a family becomes one link node, so the overview stays small.
function mermaid(rootNode,stopAt){
  const mm=['flowchart LR'];let i=0;const id=new Map();const nid=n=>{if(!id.has(n))id.set(n,'n'+(i++));return id.get(n);};
  (function m(n){const a=nid(n);const f=stopAt&&famOf.get(n);
    if(f){mm.push(`  ${a}[[${q(f.title+' ↗')}]]`,`  class ${a} family`);return;}
    mm.push(`  ${a}${n.component?'(['+q(n.component)+'])':'{{'+q(n.question||n.label)+'}}'}`);
    if(n.component)mm.push(`  class ${a} comp`);
    for(const c of n.children||[]){m(c);mm.push(c.component?`  ${a} --> ${nid(c)}`:`  ${a} -->|${q(c.label)}| ${nid(c)}`);}
  })(rootNode);
  return [...mm,...CLASSES];
}
const writeMmd=(file,mm)=>fs.writeFileSync(path.join(outDir,'assets',file+'.mmd'),mm.join('\n')+'\n');


const md=['# '+title,'','Answer the questions to find the component to use.','',source,'','Each link opens the DSDS entry of the component, a YAML file in French. A name in bold has no DSDS entry yet.',''];
md.push('## Overview','','Start here, then go to the family section.','',`![${title} – overview](assets/${name}-overview.png)`,'');
md.push(...families.map(f=>`- [${f.title}](#${kebab(f.title).replace(/[^a-z0-9 -]/g,'').replace(/ /g,'-')})`),'');
const overview=mermaid(t,true);writeMmd(name+'-overview',overview);
const sources=[['Overview',overview]];
for(const f of families){
  md.push('## '+f.title,'',`*${t.question}* → ${f.parent.label}  `,`*${f.parent.question}* → ${f.node.label}`,'',`![${title} – ${f.title}](assets/${name}-${f.slug}.png)`,'',`**${f.node.question}**`,'');
  walk(f.node,0,md);md.push('');
  const mm=mermaid(f.node,false);writeMmd(`${name}-${f.slug}`,mm);sources.push([f.title,mm]);
}
// Components directly in the overview (not in a family)
const direct=[];for(const l1 of t.children||[])for(const l2 of l1.children||[])if(l2.component)direct.push(l2);
if(direct.length){md.push('## Other','');walk({children:direct},0,md);md.push('');}
// Web components that the platform adapter removed (t.removed), minus the names that the tree still shows.
const shown=new Set();(function w(n){if(n.component)shown.add(n.component);(n.children||[]).forEach(w);})(t);
const removed=[...new Set(t.removed||[])].filter(c=>!shown.has(c)).sort();
if(removed.length)md.push('## Not on this platform','','The platform adapter removes these web components from this tree.','',...removed.map(c=>'- '+link(c)),'');
const full=mermaid(t,false);writeMmd(name,full);sources.push(['Full tree',full]);
md.push('## Full tree','','All families in one diagram.','',`![${title} – full tree](assets/${name}.png)`,'');
md.push('## Diagram sources','');
for(const [n,mm] of sources)md.push('<details>',`<summary>${n}</summary>`,'','```mermaid',...mm,'```','','</details>','');
fs.writeFileSync(path.join(outDir,name+'.md'),md.join('\n'));
console.log(name,'families:',families.map(f=>f.slug).join(', '),'| no DSDS link:',[...missing].join(', '));
if(unlinked.size){
  console.error(`FAIL ${name}: bold although a DSDS entry exists (add an alias): `+[...unlinked].map(([c,id])=>`${c} -> ${id}`).join(', '));
  process.exit(1);
}
