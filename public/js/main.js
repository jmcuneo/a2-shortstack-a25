// FRONT-END (CLIENT) JAVASCRIPT HERE

const money = n => '$' + Number(n).toFixed(2); // helper to place two dp
const pct   = n => Math.round((Number(n) || 0) * 100) + '%'; //helper to convert to a percentage 

function render(data) {
  const rows = document.querySelector('#rows');
  rows.innerHTML = data.map(r => `
    <tr>
      <td>${r.type}</td>
      <td>${money(r.basePrice)}</td>
      <td>${pct(r.tipPercent)}</td>
      <td>${money(r.subtotal)}</td>
      <td>${money(r.tax)}</td>
      <td>${money(r.tip)}</td>
      <td><strong>${money(r.total)}</strong></td>
      <td>${r.durationMin}m</td>
      <td><button class="delete" data-id="${r.id}">Delete</button></td>
    </tr>
  `).join('');

  const totals = data.reduce((a, r) => {
    a.subtotal += r.subtotal || 0;
    a.tax      += r.tax || 0;
    a.tip      += r.tip || 0;
    a.total    += r.total || 0;
    return a;
  }, { subtotal: 0, tax: 0, tip: 0, total: 0 });

  document.querySelector('#sumSubtotal').textContent = money(totals.subtotal);
  document.querySelector('#sumTax').textContent      = money(totals.tax);
  document.querySelector('#sumTip').textContent      = money(totals.tip);
  document.querySelector('#sumTotal').textContent    = money(totals.total);
}


const submit = async function(event) { // submit handler
  event.preventDefault();

  const serviceid = Number(document.querySelector('#service').value);
  const tipInput  = Number(document.querySelector('#tip').value || 12); // 12 or 0.12 are accepted

  const resp = await fetch('/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ serviceid, tip: tipInput })
  });

  const updated = await resp.json();
  render(updated);
  document.querySelector('#ticketForm').reset();
};


window.onload = async function () {
  const res = await fetch('/catalog');
  const catalog = await res.json(); 
  document.querySelector('#service').innerHTML = catalog
    .map(s => `<option value="${s.id}">${s.type} — $${s.regularPrice} (${s.minLength}m)</option>`)
    .join('');

  
  const button = document.querySelector('form#ticketForm button[type="submit"]') || document.querySelector('button');
  button.onclick = submit; // button 

  
  document.querySelector('#rows').onclick = async (e) => { // deleting
    if (!e.target.matches('button.delete')) return;
    const id = Number(e.target.getAttribute('data-id'));
    const r = await fetch('/delete', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id })
    });
    render(await r.json());
  };


  const r = await fetch('/data');
  render(await r.json());


};