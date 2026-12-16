// One place for product links. Set url to the Gumroad product link once it exists.
window.TL_PRODUCTS = {
  bookkeeping: { name: 'Small Business Bookkeeping & Tax Tracker', price: '$17', url: 'https://taimurali4.gumroad.com/l/zbgedn', img: 'assets/img/bookkeeping_1_hero.jpg', blurb: 'Income, expenses, mileage, monthly profit, Schedule C totals and a quarterly tax set-aside.' },
  budget: { name: 'Personal Budget Planner', price: '$12', url: 'https://taimurali4.gumroad.com/l/uxnype', img: 'assets/img/budget_1_hero.jpg', blurb: 'Plan every dollar, log spending, budget vs actual for any month, 50/30/20 check.' },
  invoices: { name: 'Freelancer Invoice & Client Tracker', price: '$15', url: 'https://taimurali4.gumroad.com/l/ugfvc', img: 'assets/img/invoices_1_hero.jpg', blurb: 'Printable invoices, paid/overdue status, money owed by age, top clients.' },
  debt: { name: 'Debt Payoff Planner', price: '$12', url: 'https://taimurali4.gumroad.com/l/ufkhhf', img: 'assets/img/debt_1_hero.jpg', blurb: 'Snowball or avalanche, debt-free date, month-by-month payments, interest saved.' },
  rental: { name: 'Rental Property Tracker', price: '$19', url: 'https://taimurali4.gumroad.com/l/qintix', img: 'assets/img/rental_1_hero.jpg', blurb: 'Rent, expenses, cash flow, cap rate and Schedule E totals for up to 10 properties.' },
  bundle: { name: 'The Money Toolkit: all 5', price: '$39', url: 'https://taimurali4.gumroad.com/l/earta', img: '', blurb: 'All five spreadsheets in one download.' },
};
// Renders <div data-cta="key"> boxes and <div id="catalog"> grids.
(function () {
  const P = window.TL_PRODUCTS, base = document.documentElement.dataset.base || '';
  const buy = p => p.url ? `<a class="btn" href="${p.url}" rel="noopener">Get it for ${p.price}</a>` : `<span class="btn ghost" aria-disabled="true">Coming soon</span>`;
  document.querySelectorAll('[data-cta]').forEach(el => {
    const p = P[el.dataset.cta]; if (!p) return;
    el.innerHTML = `<div class="cta"><img src="${base}${p.img}" alt="${p.name} preview" loading="lazy"><div><b>Want this in a spreadsheet you keep?</b><h3 style="margin:4px 0">${p.name}</h3><p>${p.blurb} Excel and Google Sheets, one-time purchase, no subscription.</p>${buy(p)}</div></div>`;
  });
  const cat = document.getElementById('catalog');
  if (cat) cat.innerHTML = Object.entries(P).filter(([k, p]) => p.img).map(([k, p]) => `<div class="card prod"><img src="${base}${p.img}" alt="${p.name} preview" loading="lazy"><h3>${p.name}</h3><p class="note">${p.blurb}</p><p><span class="price">${p.price}</span></p>${buy(p)}</div>`).join('');
})();
