
document.addEventListener("DOMContentLoaded", () => {
  const mobileToggle = document.querySelector("[data-mobile-toggle]");
  const menu = document.querySelector("[data-menu]");
  if(mobileToggle && menu){
    mobileToggle.addEventListener("click", () => menu.classList.toggle("open"));
  }

  const searchMini = document.querySelector("[data-search-mini]");
  if(searchMini){
    searchMini.addEventListener("keydown", (e) => {
      if(e.key === "Enter" && searchMini.value.trim()){
        trackSearchTerm(searchMini.value.trim());
        window.location.href = `products.html?search=${encodeURIComponent(searchMini.value.trim())}`;
      }
    });
  }

  updateHeaderAuthState();
  renderHomeProducts();
});

function updateHeaderAuthState(){
  const adminNav = document.querySelector('.menu a[href="admin/admin-login.html"], .menu a[href="admin/dashboard.html"]');
  const authBtn = document.querySelector('.nav-actions a.btn.btn-light[href="login.html"], .nav-actions a.btn.btn-light[href="profile.html"], .nav-actions a.btn.btn-light[href="admin/dashboard.html"]');
  const navActions = document.querySelector('.nav-actions');

  if(adminNav){
    if(isAdminLoggedIn()){
      adminNav.href = "admin/dashboard.html";
      adminNav.textContent = "Admin";
    } else {
      adminNav.href = "admin/admin-login.html";
      adminNav.textContent = "Đăng nhập Admin";
    }
  }

  if(authBtn){
    const user = getCurrentUser();
    if(user){
      authBtn.href = "profile.html";
      authBtn.textContent = "Tài khoản";
    } else if(isAdminLoggedIn()){
      authBtn.href = "admin/dashboard.html";
      authBtn.textContent = "Admin";
    } else {
      authBtn.href = "login.html";
      authBtn.textContent = "Đăng nhập";
    }
  }

  const oldLogout = document.querySelector('[data-site-logout]');
  if(oldLogout) oldLogout.remove();

  if(navActions && (getCurrentUser() || isAdminLoggedIn())){
    const logoutBtn = document.createElement('button');
    logoutBtn.className = 'btn btn-light';
    logoutBtn.textContent = isAdminLoggedIn() ? 'Thoát admin' : 'Đăng xuất';
    logoutBtn.setAttribute('data-site-logout', 'true');
    logoutBtn.addEventListener('click', () => {
      if(isAdminLoggedIn()){
        clearAdminSession();
      }
      if(getCurrentUser()){
        logoutCurrentUser();
      }
      alert('Đã đăng xuất thành công!');
      window.location.href = 'index.html';
    });
    navActions.insertBefore(logoutBtn, navActions.querySelector('[data-mobile-toggle]'));
  }
}

function renderHomeProducts(){
  const featured = document.querySelector("[data-featured-products]");
  const newest = document.querySelector("[data-new-products]");
  if(!featured && !newest) return;

  const products = getProducts();

  if(featured){
    featured.innerHTML = products.slice(0,8).map(productCardHTML).join("");
  }

  if(newest){
    newest.innerHTML = products.slice(8,16).map(productCardHTML).join("");
  }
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
          <span>Còn ${product.stock}</span>
        </div>
        <div class="price">${formatVND(product.price)}</div>
        <div class="product-actions">
          <a class="btn btn-light" href="product-detail.html?id=${product.id}">Chi tiết</a>
          <button class="btn btn-primary" onclick="addToCart(${product.id})">Thêm</button>
        </div>
      </div>
    </div>
  `;
}
