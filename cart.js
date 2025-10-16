(function(){
  const itemsEl = document.getElementById('cart-items');
  const subtotalEl = document.getElementById('subtotal');
  const checkoutBtn = document.getElementById('checkout');

  function renderEmpty(){
    itemsEl.innerHTML = '<div class="card empty">Your cart is empty.</div>';
    subtotalEl.textContent = RF.formatCurrency(0);
  }

  function renderItems(products){
    const cart = RF.getCart();
    if(cart.length === 0) { renderEmpty(); return; }
    const byId = Object.fromEntries(products.map(p=>[p.id,p]));
    let total = 0;
    itemsEl.innerHTML = cart.map(i => {
      const p = byId[i.id];
      if(!p) return '';
      const line = p.price * (i.qty||1);
      total += line;
      const img = (p.images && p.images[0]) || '';
      return `
        <div class="card" style="display:flex;gap:14px;align-items:center;padding:12px">
          <img src="${img}" alt="${p.title}" style="width:96px;height:96px;object-fit:cover;border-radius:10px">
          <div style="flex:1">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:12px">
              <div>
                <div style="font-weight:600">${p.title}</div>
                <div class="muted" style="font-size:12px">${p.category} • ${p.condition}</div>
              </div>
              <div class="price">${RF.formatCurrency(p.price)}</div>
            </div>
            <div style="margin-top:8px">
              <button class="btn remove" data-id="${p.id}">Remove</button>
            </div>
          </div>
        </div>`;
    }).join('');
    subtotalEl.textContent = RF.formatCurrency(total);
    itemsEl.querySelectorAll('button.remove').forEach(btn => {
      btn.addEventListener('click', () => {
        RF.removeFromCart(btn.getAttribute('data-id'));
        RF.updateCartBadge();
        init();
      });
    });
  }

  async function init(){
    const products = await RF.loadProducts();
    renderItems(products);
  }

  checkoutBtn && checkoutBtn.addEventListener('click', () => {
    if(RF.getCart().length === 0) return;
    alert('Checkout successful! We\'ll follow up via email.');
    RF.clearCart();
    RF.updateCartBadge();
    init();
  });

  document.addEventListener('DOMContentLoaded', init);
})();
