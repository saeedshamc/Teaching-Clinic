const out = (t) => document.getElementById('result').textContent = t;
async function add(){
  const a=+document.getElementById('a').value,b=+document.getElementById('b').value;
  try{out(String(await window.api.calc.add(a,b)));}catch(e){out('ERR: '+e.message);}
}
async function mul(){
  const a=+document.getElementById('a').value,b=+document.getElementById('b').value;
  try{out(String(await window.api.calc.multiply(a,b)));}catch(e){out('ERR: '+e.message);}
}
