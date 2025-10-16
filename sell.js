(function(){
  const form = document.getElementById('sell-form');
  const confirmEl = document.getElementById('sell-confirm');

  function getSubmissions(){
    try { return JSON.parse(localStorage.getItem('rf_sell')||'[]'); } catch { return []; }
  }
  function setSubmissions(list){
    localStorage.setItem('rf_sell', JSON.stringify(list));
  }

  form && form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    data.images = String(data.images||'').split(',').map(s=>s.trim()).filter(Boolean);
    data.createdAt = new Date().toISOString();
    const list = getSubmissions();
    list.push(data);
    setSubmissions(list);
    form.reset();
    if(confirmEl){ confirmEl.hidden = false; }
  });
})();
