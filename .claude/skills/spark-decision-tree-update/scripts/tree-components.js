// Prints the components of each generated tree, read from the full .mmd of each stack in specs/decision-tree.
// Usage: node tree-components.js (no argument; it finds the repository from its own path)
// Output: one line per stack on stdout, "<stack>: <sorted component names>".
// Exit codes: 0 on success, 1 when a .mmd file is missing (run the build first).
const fs=require('fs'),p=require('path').join(__dirname,'../../../../specs/decision-tree');
for(const s of ['web','ios','android'])console.log(s+':',[...new Set([...fs.readFileSync(`${p}/${s}/assets/decision-tree-${s}.mmd`,'utf8').matchAll(/\(\["([^"]+)"\]\)/g)].map(m=>m[1]))].sort().join(' '));
