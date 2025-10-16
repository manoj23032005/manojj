(function(){
  const grid = document.getElementById('product-grid');
  const searchInput = document.getElementById('search');
  const categorySelect = document.getElementById('category');
  const conditionSelect = document.getElementById('condition');
  const sortSelect = document.getElementById('sort');

  function matchesQuery(p, q){
    if(!q) return true;
    q = q.toLowerCase();
    const hay = [p.title, p.description, p.material, p.brand, (p.tags||[]).join(' ')].join(' ').toLowerCase();
    return hay.includes(q);
  }

  function applyFilters(products){
    const q = searchInput.value.trim();
    const cat = categorySelect.value;
    const cond = conditionSelect.value;
    let filtered = products.filter(p => matchesQuery(p, q));
    if(cat) filtered = filtered.filter(p => p.category === cat);
    if(cond) filtered = filtered.filter(p => p.condition === cond);
    const sort = sortSelect.value;
    if(sort === 'price-asc') filtered.sort((a,b)=>a.price-b.price);
    else if(sort === 'price-desc') filtered.sort((a,b)=>b.price-a.price);
    else if(sort === 'newest') filtered.sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt));
    return filtered;
  }

  function render(products){
    if(!grid) return;
    if(products.length === 0){
      grid.innerHTML = '<div class="card empty">No items match your search.</div>';
      return;
    }
    grid.innerHTML = products.map(p => {
      const img = (p.images && p.images[0]) || '';
      const price = RF.formatCurrency(p.price);
      const inCart = RF.inCart(p.id);
      return `
        <article class="card">
          <img src="${img}" alt="${p.title}">
          <div class="card-body">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:12px">
              <h3 style="margin:0;font-size:16px;line-height:1.3">${p.title}</h3>
              <span class="price">${price}</span>
            </div>
            <div class="muted" style="font-size:12px;margin-top:6px">${p.category} • ${p.condition}</div>
            <div style="margin-top:10px;display:flex;gap:8px">
              <a class="btn" href="/product.html?id=${encodeURIComponent(p.id)}">View</a>
              <button class="btn primary add" data-id="${p.id}" ${inCart? 'disabled':''}>${inCart? 'In cart':'Add to cart'}</button>
            </div>
          </div>
        </article>`;
    }).join('');
    grid.querySelectorAll('button.add').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        RF.addToCart(id);
        btn.textContent = 'In cart';
        btn.disabled = true;
      });
    });
  }

  async function init(){
    const products = await RF.loadProducts();
    const catFromQS = new URLSearchParams(location.search).get('category');
    if(catFromQS && categorySelect){ categorySelect.value = catFromQS; }
    const doRender = () => render(applyFilters(products));
    [searchInput, categorySelect, conditionSelect, sortSelect].forEach(el => el && el.addEventListener('input', doRender));
    [categorySelect, conditionSelect, sortSelect].forEach(el => el && el.addEventListener('change', doRender));
    doRender();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
