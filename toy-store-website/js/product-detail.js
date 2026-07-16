
let currentProduct = null;
let currentQty = 1;

document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id")) || 1;
  currentProduct = getProducts().find(p => Number(p.id) === id);

  if(!currentProduct){
    document.getElementById("detailContent").innerHTML = `<div class="empty">Không tìm thấy mô hình.</div>`;
    return;
  }

  trackProductView(currentProduct);
  renderProductDetail();
  renderRelatedProducts();

  document.getElementById("qtyMinus").addEventListener("click", () => {
    if(currentQty > 1) currentQty--;
    updateQty();
  });

  document.getElementById("qtyPlus").addEventListener("click", () => {
    currentQty++;
    updateQty();
  });

  document.getElementById("addDetailCart").addEventListener("click", () => {
    addToCart(currentProduct.id, currentQty);
  });

  document.getElementById("buyNow").addEventListener("click", () => {
    addToCart(currentProduct.id, currentQty);
    window.location.href = "cart.html";
  });
});

function updateQty(){
  document.getElementById("qtyValue").textContent = currentQty;
}

function renderProductDetail(){
  document.getElementById("detailImage").innerHTML = `<img src="${productImage(currentProduct)}" alt="${currentProduct.name}">`;
  document.getElementById("detailName").textContent = currentProduct.name;
  document.getElementById("detailCategory").textContent = currentProduct.category;
  document.getElementById("detailRating").textContent = `⭐ ${currentProduct.rating}`;
  document.getElementById("detailPrice").textContent = formatVND(currentProduct.price);
  document.getElementById("detailAge").textContent = currentProduct.age;
  document.getElementById("detailBrand").textContent = currentProduct.brand;
  document.getElementById("detailStock").textContent = currentProduct.stock > 0 ? `Còn hàng (${currentProduct.stock})` : "Hết hàng";
  document.getElementById("detailDesc").textContent = currentProduct.desc;
  document.getElementById("descFull").textContent = currentProduct.desc + " Bộ mô hình phù hợp để lắp ráp, tạo dáng, chụp ảnh sản phẩm và trưng bày trên kệ sưu tầm.";
}

function renderRelatedProducts(){
  const list = document.getElementById("relatedProducts");
  const related = getProducts().filter(p => p.category === currentProduct.category && p.id !== currentProduct.id).slice(0,4);
  const fallback = getProducts().filter(p => p.id !== currentProduct.id).slice(0,4);
  const products = related.length ? related : fallback;

  list.innerHTML = products.map(product => `
    <div class="product-card">
      <a href="product-detail.html?id=${product.id}" class="product-img">
        <img src="${productImage(product)}" alt="${product.name}">
      </a>
      <div class="product-info">
        <h3>${product.name}</h3>
        <div class="product-meta">
          <span>${product.age}</span>
          <span>⭐ ${product.rating}</span>
        </div>
        <div class="price">${formatVND(product.price)}</div>
        <div class="product-actions">
          <a class="btn btn-light" href="product-detail.html?id=${product.id}">Chi tiết</a>
          <button class="btn btn-primary" onclick="addToCart(${product.id})">Thêm</button>
        </div>
      </div>
    </div>
  `).join("");
}
