(() => {
  const balance = document.getElementById('balance');
  const results = document.getElementById('estimates');
  const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
  // Cents per point, using only the valuations published in the table.
  const rates = [
    ['Cash floor · Chase, Amex, Capital One and eligible Citi cards', 1, 1],
    ['Chase transfer estimate', 2, 2],
    ['Amex transfer estimate', 1.5, 2]
  ];
  function update() {
    if (!balance.validity.valid) {
      results.textContent = 'Enter a whole number from 0 to 999,999,999.';
      return;
    }
    const money = rate => usd.format(balance.valueAsNumber * rate / 100);
    results.innerHTML = rates.map(([label, low, high]) => {
      const value = low === high ? money(low) : money(low) + ' – ' + money(high);
      return `<div class="point-row"><span>${label}</span>
        <i class="value-track" aria-hidden="true"><i style="width:${low * 50}%"></i><i style="width:${(high-low)*50}%"></i></i>
        <b>${value}</b></div>`;
    }).join('');
  }
  balance.addEventListener('input', update);
  update();
  balance.closest('section').hidden = false;
})();
