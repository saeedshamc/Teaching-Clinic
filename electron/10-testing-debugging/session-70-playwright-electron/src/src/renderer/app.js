const out = (t) => document.getElementById('result').textContent = t;
const notesEl = document.getElementById('notes');

async function add(){
  const a=+document.getElementById('a').value,b=+document.getElementById('b').value;
  try{out(String(await window.api.calc.add(a,b)));}catch(e){out('ERR: '+e.message);}
}
async function render(){
  const notes=await window.api.notes.list();
  notesEl.innerHTML=notes.map(n=>`<div class="note" data-id="${n.id}"><span>${n.title}</span><button class="del" data-id="${n.id}">×</button></div>`).join('')||'<i>empty</i>';
}
async function addNote(){
  const t=document.getElementById('nt').value;
  if(!t.trim())return;
  await window.api.notes.add(t);
  document.getElementById('nt').value='';
  render();
}
notesEl.addEventListener('click', async(e)=>{
  if(e.target.classList.contains('del')){
    await window.api.notes.delete(e.target.dataset.id);
    render();
  }
});
render();
