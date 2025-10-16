(function(){
  const container = document.getElementById('product');

  function renderNotFound(){
    container.innerHTML = '<div class="card empty">Product not found. <a class="btn" href="/products.html" style="margin-left:8px">Back to shop</a></div>';
  }

  function renderProduct(p){
    const img = (p.images && p.images[0]) || '';
    container.innerHTML = `
      <article class="card" style="display:grid;grid-template-columns:1.1fr .9fr;gap:20px;overflow:hidden">
        <img src="${img}" alt="${p.title}" style="width:100%;height:100%;max-height:520px;object-fit:cover">
        <div class="card-body">
          <h1 style="margin-top:0">${p.title}</h1>
          <div class="muted" style="margin-bottom:8px">${p.category} • ${p.condition}</div>
          <div class="price" style="font-size:22px">${RF.formatCurrency(p.price)}</div>
          <p style="margin-top:12px">${p.description}</p>
          <ul class="muted" style="list-style:none;padding:0;margin:12px 0">
            <li>Material: ${p.material||'-'}</li>
            <li>Color: ${p.color||'-'}</li>
            <li>Dimensions: ${p.dimensions? `${p.dimensions.width}×${p.dimensions.depth}×${p.dimensions.height} cm` : '-'}</li>
          </ul>
          <div style="display:flex;gap:10px;margin-top:12px">
            <button id="add" class="btn primary">${RF.inCart(p.id)?'In cart':'Add to cart'}</button>
            <a class="btn" href="/products.html">Back to shop</a>
          </div>
        </div>
      </article>`;
    const add = document.getElementById('add');
    if(RF.inCart(p.id)) add.disabled = true;
    add.addEventListener('click', () => {
      RF.addToCart(p.id);
      RF.updateCartBadge();
      add.textContent = 'In cart';
      add.disabled = true;
    });
  }

  async function init(){
    const id = RF.getParam('id');
    if(!id) { renderNotFound(); return; }
    const products = await RF.loadProducts();
    const p = products.find(x => x.id === id);
    if(!p) { renderNotFound(); return; }
    renderProduct(p);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
