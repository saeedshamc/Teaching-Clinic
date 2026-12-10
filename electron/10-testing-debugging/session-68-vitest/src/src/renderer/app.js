const out = (t) => document.getElementById('result').textContent = t;
const notesEl = document.getElementById('notes');

async function calc(op){
  const a=+document.getElementById('a').value, b=+document.getElementById('b').value;
  try{ out(String(await window.api.calc[op](a,b))); }catch(e){ out('ERR: '+e.message); }
}
async function fmt(){
  const a=+document.getElementById('a').value;
  out(await window.api.calc.format(a,'USD'));
}
async function render(){
  const notes=await window.api.notes.list();
  notesEl.innerHTML=notes.map(n=>`<div class="note"><span>${n.title}</span><button onclick="del('${n.id}')">×</button></div>`).join('')||'<i>empty</i>';
}
async function addNote(){
  const t=document.getElementById('nt').value, tag=document.getElementById('ntag').value;
  await window.api.notes.add(t,tag?[tag]:[]); render();
}
async function del(id){ await window.api.notes.delete(id); render(); }
render();
