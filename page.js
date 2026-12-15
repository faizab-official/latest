(async () => {
  const app = document.getElementById("app");
  await loadAll();
  const items = P.filter(p => true);
  app.innerHTML = '<h2 class="t">Latest Products</h2><input class="srch" id="q" placeholder="Search by name..." aria-label="Search"><div class="grid" id="g"></div>';
  const draw = t => { const r = items.filter(p => p.name.toLowerCase().includes(t)); document.getElementById("g").innerHTML = r.length ? r.map(card).join("") : '<p class="empty">No products found.</p>'; };
  draw(""); document.getElementById("q").oninput = e => draw(e.target.value.toLowerCase());
})();
