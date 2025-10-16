(function(){
  const CART_KEY = 'rf_cart';
  const PRODUCT_CACHE_KEY = '__rf_products_cache';

  async function fetchJSON(url){
    const res = await fetch(url, {cache: 'no-store'});
    if(!res.ok) throw new Error('Failed to fetch '+url);
    return await res.json();
  }

  async function loadProducts(){
    if(window[PRODUCT_CACHE_KEY]) return window[PRODUCT_CACHE_KEY];
    const products = await fetchJSON('/data/products.json');
    window[PRODUCT_CACHE_KEY] = products;
    return products;
  }

  function formatCurrency(amount){
    return new Intl.NumberFormat(undefined, {style:'currency', currency:'USD'}).format(amount);
  }

  function getParam(name){
    const params = new URLSearchParams(location.search);
    return params.get(name);
  }

  function getCart(){
    try { return JSON.parse(localStorage.getItem(CART_KEY)||'[]'); } catch{ return []; }
  }

  function setCart(cart){
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartBadge();
  }

  function inCart(productId){
    return getCart().some(i => i.id === productId);
  }

  function addToCart(productId){
    const cart = getCart();
    if(!cart.some(i => i.id === productId)){
      cart.push({id: productId, qty: 1}); // used items: qty 1
      setCart(cart);
    }
  }

  function removeFromCart(productId){
    const cart = getCart().filter(i => i.id !== productId);
    setCart(cart);
  }

  function clearCart(){ setCart([]); }

  function getCartCount(){
    return getCart().reduce((sum, i) => sum + (i.qty||1), 0);
  }

  function updateCartBadge(){
    const el = document.getElementById('cart-count');
    if(el) el.textContent = String(getCartCount());
  }

  document.addEventListener('DOMContentLoaded', updateCartBadge);

  window.RF = {
    fetchJSON, loadProducts, formatCurrency, getParam,
    getCart, setCart, addToCart, removeFromCart, clearCart,
    getCartCount, inCart, updateCartBadge
  };
})();
