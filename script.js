// Single gate: expect "BA" as exact output
const input = document.getElementById('puzzle-input');
const btn = document.getElementById('go-btn');
const msg = document.getElementById('puzzle-msg');

function norm(s){ return (s||'').trim(); }
function go(){
  const v = norm(input.value);
  if (!v){ msg.textContent = 'Type the exact output.'; msg.className = 'msg'; return; }
  if (v === 'BA'){
    // redirect to new page
    window.location.href = 'ba.html';
  } else {
    msg.textContent = 'Not quite. Re-check the instruction.'; msg.className = 'msg';
    input.focus();
  }
}

btn.addEventListener('click', go);
input.addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
