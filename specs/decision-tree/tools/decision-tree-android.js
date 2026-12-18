// Adapts the web decision tree to Android (Spark Compose component names).
// Usage: node decision-tree-android.js <web.json> <out.json>
// map renames a web component, drop removes a web component that Android does not have, patch adds Android-only components.
// out.json keeps the removed names in `removed`, for the "Not on this platform" section of decision-tree-gen.js.
const fs=require('fs');const t=JSON.parse(fs.readFileSync(process.argv[2]));
const map={Textarea:'MultilineTextField',Input:'TextField',Combobox:'ComboBox',Select:'Dropdown',Dropdown:'DropdownMenu',Drawer:'BottomSheet',Dialog:'ModalScaffold',LinkBox:'Button',Progress:'Progressbar',RadioGroup:'RadioButton',Tabs:'Tab',Toast:'Snackbar',Skeleton:'Placeholder',Pagination:'DotsIndicator'};
const drop=new Set('Accordion Breadcrumb Carousel Collapsible Kbd Label Meter Portal ScrollingList Slot Table VisuallyHidden InputOTP FormField'.split(' '));
const removed=[];
function f(n){if(n.component){if(drop.has(n.component)){removed.push(n.component);return null;}
  const c=map[n.component]||n.component;return {...n,component:c,label:n.label===n.component?c:n.label};}
  const seen=new Set();const ch=(n.children||[]).map(f).filter(Boolean).filter(c=>!c.component||c.label!==c.component||!seen.has(c.component)&&seen.add(c.component));
  if(!ch.length)return null;if(ch.length===1&&n.id!=="root"){const c=ch[0];return {...c,label:n.label};}return {...n,children:ch};}
const out=f(t);
// Android-only components
const comp=c=>({id:'c-'+c,label:c,component:c});
function patch(n){(n.children||[]).forEach((c,i)=>{
  if(c.component==='Icon'&&n.id==='icon-or-avatar')n.children[i]={id:'icon-or-image',label:'Not a profile picture',question:'Is it a picture or an illustration?',children:[comp('Image'),comp('Icon')]};
  if(c.component==='Button'&&n.id==='button')n.children[i]={id:'text-button',label:'Has a text label',question:'Is it a floating main action of the screen?',children:[comp('FloatingActionButton'),comp('Button')]};
  patch(c);});}
patch(out);
out.removed=[...new Set(removed)];
fs.writeFileSync(process.argv[3],JSON.stringify(out));console.error('removed:',[...new Set(removed)].join(', '));
