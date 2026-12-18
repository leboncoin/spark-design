// Converts the upstream decisionTree.ts of leboncoin/spark-web to plain JSON (strips the TS import and type).
// Usage: node ts2json.js <decisionTree.ts> <out.json>
// Output: writes <out.json>, in the format of specs/decision-tree/tools/decision-tree-web.json.
// Exit codes: 0 on success, 2 for a wrong number of arguments, 1 when the file cannot be read or evaluated.
// package.json in this folder sets "type": "commonjs", because the root package.json sets "type": "module".
if(process.argv.length!==4){console.error('usage: node ts2json.js <decisionTree.ts> <out.json>');process.exit(2);}
const fs=require('fs');let s=fs.readFileSync(process.argv[2],'utf8');
s=s.replace(/^import .*$/mg,'').replace(/export const decisionTree:\s*DecisionTreeNode\s*=/,'module.exports=');
const m={exports:{}};new Function('module',s)(m);
fs.writeFileSync(process.argv[3],JSON.stringify(m.exports,null,1)+'\n');
