// Converts upstream decisionTree.ts to plain JSON (strips the TS import/type).
const fs=require('fs');let s=fs.readFileSync(process.argv[2],'utf8');
s=s.replace(/^import .*$/mg,'').replace(/export const decisionTree:\s*DecisionTreeNode\s*=/,'module.exports=');
const m={exports:{}};new Function('module',s)(m);
fs.writeFileSync(process.argv[3],JSON.stringify(m.exports,null,1)+'\n');
