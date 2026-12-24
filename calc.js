// Exact integer fractions until the displayed result, rounded to 12 decimal places.
function calculate(input) {
  const tokens = input.match(/\d+\.?\d*|[+*/-]/g);
  if (!tokens || tokens.join('') !== input) throw Error('Invalid input');
  if (tokens[0] === '-') tokens.unshift('0');
  function fraction(value) {
    if (!/^\d+\.?\d*$/.test(value)) throw Error('Incomplete expression');
    const [integer, decimals = ''] = value.split('.');
    return [BigInt(integer + decimals), 10n ** BigInt(decimals.length)];
  }
  let [n,d] = fraction(tokens[0]);
  let sum = 0n, denominator = 1n;
  for (let i=1;i<tokens.length;i+=2) {
    const op=tokens[i], [a,b]=fraction(tokens[i+1]);
    if (op==='*') { n*=a; d*=b; }
    else if (op==='/') {
      if (!a) throw Error('Cannot divide by zero');
      n*=b; d*=a;
    } else if (op==='+' || op==='-') {
      sum=sum*d+n*denominator; denominator*=d;
      n=op==='-' ? -a : a; d=b;
    } else throw Error('Invalid input');
  }
  n=sum*d+n*denominator; d*=denominator;
  const rounded=((n<0n?-n:n)*10n**12n+d/2n)/d;
  const digits=String(rounded).padStart(13,'0');
  const decimal=digits.slice(-12).replace(/0+$/,'');
  return (n<0n && rounded?'-':'')+digits.slice(0,-12)+(decimal?'.'+decimal:'');
}
if (typeof module !== 'undefined') module.exports=calculate;
if (typeof document !== 'undefined') {
  const screen=document.querySelector('output'), history=document.querySelector('#expression');
  let value='', done=false, error=false, navigating=false;
  function press(k) {
    const operator=/^[+*/-]$/.test(k);
    if (k==='=') k='Enter';
    if (k==='Enter' && (done || error || !value)) return;
    if (error || (done && !operator && k!=='Backspace')) value='';
    done=error=false;
    history.textContent='';
    if (k==='Escape') value='';
    else if (k==='Backspace') value=value.slice(0,-1);
    else if (k==='Enter') {
      history.textContent=value+' =';
      try { value=calculate(value); done=true; }
      catch(e) { value=e.message; error=true; }
    } else if (operator) {
      if (!value || value==='-') value=k==='-'?'-':value;
      else value=value.replace(/[+*/-]$/,'')+k;
    } else if (value.length<64) {
      const current=value.split(/[+*/-]/).pop();
      if (k==='.') {
        if (!current.includes('.')) value+=current?'.':'0.';
      } else value+=k;
    }
    screen.classList.toggle('error',error);screen.textContent=value||'0';
    screen.classList.toggle('compact',value.length>9);
    screen.scrollLeft=screen.scrollWidth;
    history.scrollLeft=history.scrollWidth;
  }
  document.querySelectorAll('button').forEach(b=>b.onclick=()=>press(b.dataset.k||b.textContent));
  document.addEventListener('keydown',e=>{
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key==='Tab') navigating=true;
    if (e.key==='Enter' && navigating && e.target.tagName==='BUTTON') return;
    if (/^[0-9.+*/=-]$/.test(e.key)||['Backspace','Enter','Escape'].includes(e.key)) {
      navigating=false; e.preventDefault(); press(e.key);
    }
  });
}
