
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector("[data-admin-toggle]");
  const sidebar = document.querySelector("[data-admin-sidebar]");
  if(toggle && sidebar){
    toggle.addEventListener("click", () => sidebar.classList.toggle("open"));
  }

  const adminLogin = document.getElementById("adminLoginForm");
  const isLoginPage = !!adminLogin;

  if(isLoginPage){
    if(isAdminLoggedIn()){
      window.location.href = "dashboard.html";
      return;
    }

    adminLogin.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(adminLogin);
      const email = fd.get("email");
      const password = fd.get("password");
      if(isAdminCredential(email, password)){
        setAdminSession();
        alert("Đăng nhập admin thành công!");
        window.location.href = "dashboard.html";
      } else {
        alert("Sai tài khoản hoặc mật khẩu. Gợi ý: admin@modelkit.vn / 123456");
      }
    });
    return;
  }

  if(!isAdminLoggedIn()){
    alert("Bạn cần đăng nhập bằng tài khoản admin để vào trang quản trị.");
    window.location.href = "admin-login.html";
    return;
  }

  injectAdminSessionUI();
  renderDashboard();
  renderAdminProducts();
  setupProductForm();
  renderAdminOrders();
  renderAdminCustomers();
  renderReports();
  renderUserAnalytics();
});

function injectAdminSessionUI(){
  const profile = getAdminProfile();
  document.querySelectorAll('.admin-user').forEach(box => {
    box.innerHTML = `<div class="avatar">A</div> ${profile.name}`;
  });

  document.querySelectorAll('.topbar').forEach(topbar => {
    if(!topbar.querySelector('[data-admin-logout]')){
      const logoutBtn = document.createElement('button');
      logoutBtn.className = 'btn btn-danger';
      logoutBtn.textContent = 'Đăng xuất';
      logoutBtn.setAttribute('data-admin-logout', 'true');
      logoutBtn.addEventListener('click', adminLogout);
      topbar.appendChild(logoutBtn);
    }
  });
}

function adminLogout(){
  clearAdminSession();
  alert('Đã đăng xuất tài khoản admin!');
  window.location.href = 'admin-login.html';
}

function renderDashboard(){
  const stats = document.getElementById("dashboardStats");
  const recent = document.getElementById("recentOrders");
  if(!stats) return;

  const products = getProducts();
  const orders = getOrders();
  const customers = getCustomers();
  const revenue = orders.filter(o => o.status !== "Đã hủy").reduce((sum,o) => sum + Number(o.total || 0), 0);

  stats.innerHTML = `
    <div class="stat-card"><p>Tổng doanh thu</p><h2>${formatVND(revenue)}</h2></div>
    <div class="stat-card"><p>Số đơn hàng</p><h2>${orders.length}</h2></div>
    <div class="stat-card"><p>Tài khoản đã đăng ký</p><h2>${customers.length}</h2></div>
    <div class="stat-card"><p>Mô hình</p><h2>${products.length}</h2></div>
  `;

  if(recent){
    recent.innerHTML = orders.slice(0,5).map(order => `
      <tr>
        <td>${order.id}</td>
        <td>${order.customer}</td>
        <td>${formatVND(order.total)}</td>
        <td><span class="status ${getStatusClass(order.status)}">${order.status}</span></td>
      </tr>
    `).join("");
  }
}

function renderAdminProducts(){
  const body = document.getElementById("adminProductBody");
  if(!body) return;

  body.innerHTML = getProducts().map(product => `
    <tr>
      <td>${product.id}</td>
      <td><img src="${imageForAdmin(product)}" alt="${product.name}" class="admin-product-img"></td>
      <td><strong>${product.name}</strong><br><small>${product.brand}</small></td>
      <td>${product.category}</td>
      <td>${formatVND(product.price)}</td>
      <td>${product.stock}</td>
      <td>
        <div class="actions">
          <a class="btn btn-light btn-small" href="product-form.html?id=${product.id}">Sửa</a>
          <button class="btn btn-danger btn-small" onclick="deleteProduct(${product.id})">Xóa</button>
        </div>
      </td>
    </tr>
  `).join("");
}

function deleteProduct(id){
  if(!confirm("Bạn có chắc muốn xóa mô hình này?")) return;
  const products = getProducts().filter(p => Number(p.id) !== Number(id));
  saveProducts(products);
  renderAdminProducts();
}

function setupProductForm(){
  const form = document.getElementById("productForm");
  if(!form) return;

  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id"));
  const products = getProducts();
  const product = products.find(p => Number(p.id) === id);

  if(product){
    document.getElementById("formTitle").textContent = "Sửa mô hình";
    Object.keys(product).forEach(key => {
      const input = form.querySelector(`[name="${key}"]`);
      if(input) input.value = product[key];
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const productData = {
      id: product ? product.id : Date.now(),
      name: fd.get("name"),
      category: fd.get("category"),
      age: fd.get("age"),
      brand: fd.get("brand"),
      price: Number(fd.get("price")),
      stock: Number(fd.get("stock")),
      image: fd.get("image") || "https://www.gundam.my/detailimage/interactive/8396/1.jpg",
      rating: Number(fd.get("rating") || 4.5),
      desc: fd.get("desc")
    };

    let newProducts = getProducts();
    if(product){
      newProducts = newProducts.map(p => Number(p.id) === Number(product.id) ? productData : p);
    } else {
      newProducts.unshift(productData);
    }

    saveProducts(newProducts);
    alert("Đã lưu mô hình!");
    window.location.href = "products.html";
  });
}

function renderAdminOrders(){
  const body = document.getElementById("adminOrderBody");
  if(!body) return;

  body.innerHTML = getOrders().map(order => `
    <tr>
      <td>${order.id}</td>
      <td><strong>${order.customer}</strong><br><small>${order.phone}</small></td>
      <td>${order.date}</td>
      <td>${formatVND(order.total)}</td>
      <td>
        <select onchange="updateOrderStatus('${order.id}', this.value)">
          ${["Chờ xác nhận","Đã xác nhận","Đang giao","Đã giao","Đã hủy"].map(st => `
            <option value="${st}" ${st === order.status ? "selected" : ""}>${st}</option>
          `).join("")}
        </select>
      </td>
      <td>${order.payment}</td>
      <td>${order.items}</td>
    </tr>
  `).join("");
}

function updateOrderStatus(id, status){
  const orders = getOrders().map(order => order.id === id ? {...order, status} : order);
  saveOrders(orders);
  renderAdminOrders();
}

function renderAdminCustomers(){
  const body = document.getElementById("adminCustomerBody");
  if(!body) return;

  const customers = getCustomers();
  if(!customers.length){
    body.innerHTML = `<tr><td colspan="6" style="text-align:center; padding:24px;">Chưa có tài khoản khách hàng nào đăng ký.</td></tr>`;
    return;
  }

  body.innerHTML = customers.map(c => `
    <tr>
      <td>${c.id}</td>
      <td><strong>${c.name}</strong></td>
      <td>${c.email}</td>
      <td>${c.phone}</td>
      <td>${c.orders || 0}</td>
      <td><span class="status done">${c.status || "Hoạt động"}</span></td>
    </tr>
  `).join("");
}

function renderReports(){
  const summary = document.getElementById("reportSummary");
  if(!summary) return;

  const orders = getOrders();
  const products = getProducts();
  const revenue = orders.filter(o => o.status !== "Đã hủy").reduce((sum,o) => sum + Number(o.total || 0), 0);
  const pending = orders.filter(o => o.status === "Chờ xác nhận").length;
  const shipping = orders.filter(o => o.status === "Đang giao").length;

  summary.innerHTML = `
    <div class="stat-card"><p>Doanh thu</p><h2>${formatVND(revenue)}</h2></div>
    <div class="stat-card"><p>Đơn chờ xử lý</p><h2>${pending}</h2></div>
    <div class="stat-card"><p>Đơn đang giao</p><h2>${shipping}</h2></div>
    <div class="stat-card"><p>Tài khoản khách hàng</p><h2>${getCustomers().length}</h2></div>
  `;
}


/* ===== Admin User Analytics ===== */
function renderUserAnalytics(){
  const stats = document.getElementById("analyticsStats");
  if(!stats) return;

  const analytics = getAnalytics();
  const searches = Object.values(analytics.searches || {}).sort((a,b) => b.count - a.count);
  const productViews = Object.values(analytics.productViews || {}).sort((a,b) => b.views - a.views);
  const categoryFilters = Object.values(analytics.categoryFilters || {}).sort((a,b) => b.count - a.count);
  const events = analytics.events || [];

  const totalSearches = searches.reduce((sum, item) => sum + Number(item.count || 0), 0);
  const totalViews = productViews.reduce((sum, item) => sum + Number(item.views || 0), 0);
  const totalFilters = categoryFilters.reduce((sum, item) => sum + Number(item.count || 0), 0);
  const topProduct = productViews[0]?.name || "Chưa có dữ liệu";

  stats.innerHTML = `
    <div class="stat-card"><p>Tổng lượt tìm kiếm</p><h2>${totalSearches}</h2></div>
    <div class="stat-card"><p>Tổng lượt xem sản phẩm</p><h2>${totalViews}</h2></div>
    <div class="stat-card"><p>Lượt lọc danh mục</p><h2>${totalFilters}</h2></div>
    <div class="stat-card"><p>Sản phẩm được xem nhiều nhất</p><h2 class="stat-small">${topProduct}</h2></div>
  `;

  renderAnalyticsBarChart("searchChart", searches.slice(0, 8), "keyword", "count", "Chưa có dữ liệu tìm kiếm.");
  renderAnalyticsBarChart("productChart", productViews.slice(0, 8), "name", "views", "Chưa có dữ liệu xem sản phẩm.");
  renderAnalyticsBarChart("categoryChart", categoryFilters.slice(0, 6), "category", "count", "Chưa có dữ liệu lọc danh mục.");

  renderSearchReport(searches);
  renderProductViewReport(productViews);
  renderRecentBehavior(events);
  setupAnalyticsButtons();
}

function renderAnalyticsBarChart(containerId, rows, labelKey, valueKey, emptyText){
  const box = document.getElementById(containerId);
  if(!box) return;

  if(!rows.length){
    box.innerHTML = `<div class="empty-chart">${emptyText}</div>`;
    return;
  }

  const maxValue = Math.max(...rows.map(row => Number(row[valueKey] || 0)), 1);
  box.innerHTML = rows.map(row => {
    const value = Number(row[valueKey] || 0);
    const percent = Math.max((value / maxValue) * 100, 6);
    return `
      <div class="chart-row">
        <div class="chart-label">${row[labelKey]}</div>
        <div class="chart-track">
          <div class="chart-fill" style="width:${percent}%"></div>
        </div>
        <div class="chart-value">${value}</div>
      </div>
    `;
  }).join("");
}

function renderSearchReport(searches){
  const body = document.getElementById("searchReportBody");
  if(!body) return;

  if(!searches.length){
    body.innerHTML = `<tr><td colspan="4" style="text-align:center;padding:24px;">Chưa có từ khóa tìm kiếm nào.</td></tr>`;
    return;
  }

  body.innerHTML = searches.map((item, index) => `
    <tr>
      <td>${index + 1}</td>
      <td><strong>${item.keyword}</strong></td>
      <td>${item.count}</td>
      <td>${item.lastAt || ""}</td>
    </tr>
  `).join("");
}

function renderProductViewReport(productViews){
  const body = document.getElementById("productViewReportBody");
  if(!body) return;

  if(!productViews.length){
    body.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:24px;">Chưa có lượt xem sản phẩm nào.</td></tr>`;
    return;
  }

  body.innerHTML = productViews.map((item, index) => `
    <tr>
      <td>${index + 1}</td>
      <td><img src="${imageForAdmin(item)}" alt="${item.name}" class="admin-product-img"></td>
      <td><strong>${item.name}</strong></td>
      <td>${item.category}</td>
      <td>${formatVND(item.price)}</td>
      <td>${item.views}</td>
      <td>${item.lastAt || ""}</td>
    </tr>
  `).join("");
}

function renderRecentBehavior(events){
  const body = document.getElementById("recentBehaviorBody");
  if(!body) return;

  if(!events.length){
    body.innerHTML = `<tr><td colspan="3" style="text-align:center;padding:24px;">Chưa có nhật ký hành vi.</td></tr>`;
    return;
  }

  const typeLabels = {
    search: "Tìm kiếm",
    view_product: "Xem sản phẩm",
    filter_category: "Lọc danh mục"
  };

  body.innerHTML = events.slice(0, 20).map(event => `
    <tr>
      <td>${event.time}</td>
      <td><span class="status shipping">${typeLabels[event.type] || event.type}</span></td>
      <td>${event.label}</td>
    </tr>
  `).join("");
}

function setupAnalyticsButtons(){
  const seedBtn = document.getElementById("seedAnalyticsBtn");
  const clearBtn = document.getElementById("clearAnalyticsBtn");

  if(seedBtn && !seedBtn.dataset.bound){
    seedBtn.dataset.bound = "true";
    seedBtn.addEventListener("click", () => {
      seedAnalyticsData();
      alert("Đã tạo dữ liệu mẫu để demo biểu đồ!");
      renderUserAnalytics();
    });
  }

  if(clearBtn && !clearBtn.dataset.bound){
    clearBtn.dataset.bound = "true";
    clearBtn.addEventListener("click", () => {
      if(!confirm("Bạn có chắc muốn xóa toàn bộ dữ liệu phân tích user?")) return;
      clearAnalytics();
      renderUserAnalytics();
    });
  }
}
