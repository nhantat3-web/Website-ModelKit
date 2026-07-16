
document.addEventListener("DOMContentLoaded", () => {
  fillCategoryOptions();
  applyQueryFromUrl();
  renderProducts();

  const filters = ["searchInput","categoryFilter","ageFilter","priceFilter","sortFilter"];
  filters.forEach(id => {
    const el = document.getElementById(id);
    if(el) el.addEventListener("input", renderProducts);
  });

  const searchInput = document.getElementById("searchInput");
  if(searchInput){
    const recordSearch = () => {
      if(searchInput.value.trim().length >= 2){
        trackSearchTerm(searchInput.value.trim());
      }
    };
    searchInput.addEventListener("keydown", (e) => {
      if(e.key === "Enter") recordSearch();
    });
    searchInput.addEventListener("change", recordSearch);
  }

  const categoryFilter = document.getElementById("categoryFilter");
  if(categoryFilter){
    categoryFilter.addEventListener("change", () => {
      if(categoryFilter.value) trackCategoryFilter(categoryFilter.value);
    });
  }

  const resetBtn = document.getElementById("resetFilters");
  if(resetBtn){
    resetBtn.addEventListener("click", () => {
      document.getElementById("searchInput").value = "";
      document.getElementById("categoryFilter").value = "";
      document.getElementById("ageFilter").value = "";
      document.getElementById("priceFilter").value = "";
      document.getElementById("sortFilter").value = "default";
      renderProducts();
    });
  }
});

function applyQueryFromUrl(){
  const params = new URLSearchParams(window.location.search);
  const search = params.get("search");
  const input = document.getElementById("searchInput");
  if(input && search){
    input.value = search;
    trackSearchTerm(search);
  }
}

function fillCategoryOptions(){
  const select = document.getElementById("categoryFilter");
  if(!select) return;

  const categories = [...new Set(getProducts().map(p => p.category))];
  select.innerHTML = `<option value="">Tất cả danh mục</option>` + categories.map(cat => `<option value="${cat}">${cat}</option>`).join("");
}

function renderProducts(){
  const list = document.getElementById("productList");
  const count = document.getElementById("productCount");
  if(!list) return;

  let products = getProducts();

  const search = document.getElementById("searchInput")?.value.toLowerCase().trim() || "";
  const category = document.getElementById("categoryFilter")?.value || "";
  const age = document.getElementById("ageFilter")?.value || "";
  const price = document.getElementById("priceFilter")?.value || "";
  const sort = document.getElementById("sortFilter")?.value || "default";

  if(search){
    products = products.filter(p =>
      p.name.toLowerCase().includes(search) ||
      p.category.toLowerCase().includes(search) ||
      p.brand.toLowerCase().includes(search)
    );
  }

  if(category) products = products.filter(p => p.category === category);
  if(age) products = products.filter(p => p.age === age);

  if(price === "under150") products = products.filter(p => p.price < 500000);
  if(price === "150to300") products = products.filter(p => p.price >= 500000 && p.price <= 1000000);
  if(price === "over300") products = products.filter(p => p.price > 1000000);

  if(sort === "priceAsc") products.sort((a,b) => a.price - b.price);
  if(sort === "priceDesc") products.sort((a,b) => b.price - a.price);
  if(sort === "ratingDesc") products.sort((a,b) => b.rating - a.rating);

  count.textContent = `Hiển thị ${products.length} mô hình`;

  if(products.length === 0){
    list.innerHTML = `<div class="empty">Không tìm thấy mô hình phù hợp.</div>`;
    return;
  }

  list.innerHTML = products.map(productCardHTML).join("");
}

function productCardHTML(product){
  return `
    <div class="product-card">
      <a href="product-detail.html?id=${product.id}" class="product-img">
        <img src="${productImage(product)}" alt="${product.name}">
      </a>
      <div class="product-info">
        <div class="product-meta">
          <span>${product.category}</span>
          <span>⭐ ${product.rating}</span>
        </div>
        <h3>${product.name}</h3>
        <div class="product-meta">
          <span>${product.age}</span>
          <span>${product.brand}</span>
        </div>
        <p class="product-desc">${product.desc}</p>
        <div class="price">${formatVND(product.price)}</div>
        <div class="product-actions">
          <a class="btn btn-light" href="product-detail.html?id=${product.id}">Chi tiết</a>
          <button class="btn btn-primary" onclick="addToCart(${product.id})">Thêm</button>
        </div>
      </div>
    </div>
  `;
}
