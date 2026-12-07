import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const elements=new Map();
class Element {
  constructor(){this.listeners={};this.children=[];this.value='';this.hidden=true;this.disabled=true;this.textContent='';this.dataset={};}
  addEventListener(event,fn){this.listeners[event]=fn;}
  append(...nodes){this.children.push(...nodes);}
  replaceChildren(){this.children=[];}
  focus(){}
  scrollIntoView(){}
  click(){this.listeners.click?.();}
}
const element=id=>{if(!elements.has(id))elements.set(id,new Element());return elements.get(id);};
const buttons=[new Element(),new Element()];
buttons.forEach((b,i)=>b.dataset.scenario=String(i+1));
const document={getElementById:element,querySelectorAll:()=>buttons,querySelector:()=>buttons[0],createElement:()=>new Element(),createTextNode:text=>text};
const script=fs.readFileSync('practice.js','utf8');
vm.runInNewContext(script,{document,window:{},setTimeout,URL,Blob});
assert.ok(buttons.every(b=>!b.disabled));
assert.match(element('engine-status').textContent,/Ready/);
for (const b of buttons){
  b.click();assert.equal(element('practice').hidden,false);
  assert.match(JSON.stringify(element('dialogue').children),/Westbridge Exports/);
  element('reply').value='I am calling about a work placement';
  element('call-form').listeners.submit({preventDefault(){}});
  assert.equal(element('dialogue').children.length,3);
  element('end').click();assert.equal(element('summary').hidden,false);
  assert.match(element('report').textContent,/Practice report/);
}
console.log('Both scenario buttons, dialogue and feedback passed a simulated DOM smoke test.');
