// Adapts the web decision tree to iOS (Spark iOS component names, without the Spark prefix).
// Usage: node decision-tree-ios.js <web.json> <out.json>
// map renames a web component, drop removes a web component that iOS does not have.
// out.json keeps the removed names in `removed`, for the "Not on this platform" section of decision-tree-gen.js.
const fs=require('fs');const t=JSON.parse(fs.readFileSync(process.argv[2]));
const map={Textarea:'TextEditor',Input:'TextField',Switch:'Toggle',Drawer:'BottomSheet',Combobox:'BottomSheet',Select:'BottomSheet',Dropdown:'BottomSheet',LinkBox:'Button',Progress:'ProgressBar',RadioGroup:'RadioButton',Tabs:'Tab',Toast:'Snackbar',Pagination:'DotsIndicator'};
const drop=new Set('AlertDialog Dialog Breadcrumb Carousel ScrollingList Label Accordion Collapsible Table Meter Skeleton Kbd Portal Slot VisuallyHidden'.split(' '));
const removed=[];
function f(n){if(n.component){if(drop.has(n.component)){removed.push(n.component);return null;}
  const c=map[n.component]||n.component;return {...n,component:c,label:n.label===n.component?c:n.label};}
  const seen=new Set();const ch=(n.children||[]).map(f).filter(Boolean).filter(c=>!c.component||c.label!==c.component||!seen.has(c.component)&&seen.add(c.component));
  if(!ch.length)return null;if(ch.length===1&&n.id!=="root"){const c=ch[0];return {...c,label:n.label};}return {...n,children:ch};}
const out=f(t);out.removed=[...new Set(removed)];
fs.writeFileSync(process.argv[3],JSON.stringify(out));console.error('removed:',[...new Set(removed)].join(', '));
