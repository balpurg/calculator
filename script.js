(() => {
  const display = document.getElementById('display');
  const keys = document.querySelector('.keys');

  function updateDisplay(value){ display.value = value }

  function append(char){
    if (display.value === '0') display.value = char; else display.value += char;
  }

  function clearAll(){ display.value = '' }

  function backspace(){ display.value = display.value.slice(0,-1) }

  function percent(){
    try{
      const val = parseFloat(display.value);
      if (!isNaN(val)) display.value = String(val / 100);
    }catch(e){}
  }

  function safeEval(expr){
    try{
      // very small safety: allow only digits, operators and dots
      if (!/^[0-9+\-*/().%\s]+$/.test(expr)) return 'Error';
      // replace % with /100
      const normalized = expr.replace(/%/g, '/100');
      // eslint-disable-next-line no-new-func
      return Function('return ' + normalized)();
    }catch(e){ return 'Error' }
  }

  keys.addEventListener('click', e => {
    const t = e.target;
    if (!t.matches('button')) return;
    const action = t.dataset.action;
    if (!action){ // number or dot
      append(t.textContent);
      return;
    }

    if (action === 'operator') append(' ' + t.textContent + ' ');
    else if (action === 'clear') clearAll();
    else if (action === 'back') backspace();
    else if (action === 'percent') percent();
    else if (action === 'equals'){
      const r = safeEval(display.value);
      updateDisplay(String(r));
    }
  });

  // keyboard support
  window.addEventListener('keydown', e => {
    const key = e.key;
    if ((/^[0-9.]$/).test(key)) append(key);
    else if (key === 'Enter'){
      e.preventDefault(); const r = safeEval(display.value); updateDisplay(String(r));
    } else if (key === 'Backspace') backspace();
    else if (key === 'Escape') clearAll();
    else if (['+','-','*','/','(',')','%'].includes(key)) append(' ' + key + ' ');
  });

  // initialize
  clearAll();
})();
