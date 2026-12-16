// Prints the components of each generated tree (read from the full .mmd).  usage: node tree-components.js
const fs=require('fs'),p=require('path').join(__dirname,'../../../../specs/decision-tree');
for(const s of ['web','ios','android'])console.log(s+':',[...new Set([...fs.readFileSync(`${p}/${s}/assets/decision-tree-${s}.mmd`,'utf8').matchAll(/\(\["([^"]+)"\]\)/g)].map(m=>m[1]))].sort().join(' '));
