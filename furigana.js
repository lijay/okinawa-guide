'use strict';
let furiganaEnabled=false;
const furiganaOriginals=new WeakMap();
const readingPattern=new RegExp(Object.keys(furiganaReadings).sort((a,b)=>b.length-a.length).map(s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),'g');
function clearFurigana(root){
 for(const wrapper of root.querySelectorAll('[data-furigana]')){
  const original=furiganaOriginals.get(wrapper);
  if(original)wrapper.replaceWith(original);
 }
}
function annotateFurigana(root){
 if(language!=='ja'||!furiganaEnabled)return;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const nodes=[];
 let node;
 while((node=walker.nextNode())){
  if(!/[一-龯々]/.test(node.nodeValue)||node.parentElement.closest('script,style,select,textarea,ruby,[data-furigana],.leaflet-control-attribution'))continue;
  nodes.push(node);
 }
 for(const node of nodes){
  const text=node.nodeValue;readingPattern.lastIndex=0;
  const matches=Array.from(text.matchAll(readingPattern));if(!matches.length)continue;
  const wrapper=document.createElement('span');wrapper.dataset.furigana='';let cursor=0;
  for(const match of matches){
   if(match.index>cursor)wrapper.append(document.createTextNode(text.slice(cursor,match.index)));
   const ruby=document.createElement('ruby');ruby.append(document.createTextNode(match[0]));
   const rp1=document.createElement('rp');rp1.textContent='（';ruby.append(rp1);
   const rt=document.createElement('rt');rt.textContent=furiganaReadings[match[0]];ruby.append(rt);
   const rp2=document.createElement('rp');rp2.textContent='）';ruby.append(rp2);
   wrapper.append(ruby);cursor=match.index+match[0].length;
  }
  if(cursor<text.length)wrapper.append(document.createTextNode(text.slice(cursor)));
  furiganaOriginals.set(wrapper,node);node.replaceWith(wrapper);
 }
}
function setupFurigana(){
 try{furiganaEnabled=localStorage.getItem('okinawa-furigana')==='true';}catch{}
 document.getElementById('furigana').checked=furiganaEnabled;
 document.getElementById('furigana').onchange=e=>{furiganaEnabled=e.target.checked;try{localStorage.setItem('okinawa-furigana',String(furiganaEnabled));}catch{}render();};
}
