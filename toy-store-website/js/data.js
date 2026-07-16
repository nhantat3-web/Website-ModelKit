
const DATA_VERSION = "modelkit-real-photo-v4";

const DEFAULT_PRODUCTS = [
  {
    "id": 1,
    "name": "Rising Freedom Blue Frame",
    "category": "Robot / Mecha",
    "age": "14+",
    "brand": "Bandai Style",
    "price": 1290000,
    "stock": 12,
    "image": "https://www.gundam.my/detailimage/interactive/8396/1.jpg",
    "rating": 4.9,
    "desc": "Mô hình robot lắp ráp tông xanh trắng, dáng đứng đẹp, phù hợp trưng bày và sưu tầm."
  },
  {
    "id": 2,
    "name": "Immortal Justice Red Frame",
    "category": "Robot / Mecha",
    "age": "14+",
    "brand": "Bandai Style",
    "price": 1190000,
    "stock": 8,
    "image": "https://www.gundam.my/detailimage/interactive/8397/1.jpg",
    "rating": 4.8,
    "desc": "Bộ kit robot đỏ nhiều chi tiết, khung dáng mạnh mẽ, thích hợp cho người mê mô hình cơ khí."
  },
  {
    "id": 3,
    "name": "Z'Gok Round Armor Kit",
    "category": "Robot / Mecha",
    "age": "12+",
    "brand": "Bandai Style",
    "price": 790000,
    "stock": 10,
    "image": "https://www.gundam.my/detailimage/interactive/9029/1.jpg",
    "rating": 4.6,
    "desc": "Mô hình thân tròn độc đáo, màu đỏ nổi bật, thiết kế khác biệt so với các dòng robot phổ thông."
  },
  {
    "id": 4,
    "name": "Freedom Renewal Display Model",
    "category": "Robot / Mecha",
    "age": "14+",
    "brand": "Gundam Universe",
    "price": 980000,
    "stock": 9,
    "image": "https://www.gundam.my/detailimage/interactive/10158/1.jpg",
    "rating": 4.7,
    "desc": "Mô hình robot tông trắng xanh, bố cục ảnh thật rõ nét, phù hợp làm sản phẩm nổi bật trên website."
  },
  {
    "id": 5,
    "name": "Mighty Strike White Gold Kit",
    "category": "Robot / Mecha",
    "age": "14+",
    "brand": "Third Party Kit",
    "price": 1350000,
    "stock": 6,
    "image": "https://www.gundam.my/detailimage/interactive/9238/1.jpg",
    "rating": 4.8,
    "desc": "Mô hình trắng vàng với chi tiết cánh lớn, kiểu dáng bắt mắt cho kệ trưng bày."
  },
  {
    "id": 6,
    "name": "Super Nova Firelord Frame",
    "category": "Robot / Mecha",
    "age": "14+",
    "brand": "SNAA",
    "price": 1520000,
    "stock": 5,
    "image": "https://www.gundam.my/detailimage/interactive/9406/1.jpg",
    "rating": 4.9,
    "desc": "Mô hình mecha cao cấp với tông trắng xanh mint, chi tiết giáp phức tạp và hình ảnh sản phẩm sắc nét."
  },
  {
    "id": 7,
    "name": "White Gold Action Pose Kit",
    "category": "Robot / Mecha",
    "age": "14+",
    "brand": "Action Frame",
    "price": 1380000,
    "stock": 7,
    "image": "https://www.gundam.my/detailimage/interactive/9238/2.jpg",
    "rating": 4.7,
    "desc": "Mẫu robot tạo dáng hành động, thích hợp làm card sản phẩm nổi bật cho concept mecha."
  },
  {
    "id": 8,
    "name": "Rising Freedom Back View",
    "category": "Robot / Mecha",
    "age": "14+",
    "brand": "Bandai Style",
    "price": 1260000,
    "stock": 11,
    "image": "https://www.gundam.my/detailimage/interactive/8396/2.jpg",
    "rating": 4.6,
    "desc": "Hình ảnh góc sau của mô hình, thể hiện phần cánh và chi tiết lưng rõ ràng."
  },
  {
    "id": 9,
    "name": "Justice Rear Armor Frame",
    "category": "Robot / Mecha",
    "age": "14+",
    "brand": "Bandai Style",
    "price": 1180000,
    "stock": 10,
    "image": "https://www.gundam.my/detailimage/interactive/8397/3.jpg",
    "rating": 4.5,
    "desc": "Mẫu robot tông đỏ được chụp ở góc sau, phù hợp hiển thị biến thể trong bộ sưu tập."
  },
  {
    "id": 10,
    "name": "Justice Detail Display Kit",
    "category": "Robot / Mecha",
    "age": "14+",
    "brand": "Bandai Style",
    "price": 1220000,
    "stock": 9,
    "image": "https://www.gundam.my/detailimage/interactive/8397/4.jpg",
    "rating": 4.5,
    "desc": "Biến thể hình ảnh chi tiết của dòng robot đỏ, dùng để đa dạng hóa danh sách sản phẩm."
  },
  {
    "id": 11,
    "name": "Metal Humanoid Assembly 700PCS",
    "category": "Robot / Mecha",
    "age": "16+",
    "brand": "Metal Build",
    "price": 1650000,
    "stock": 4,
    "image": "https://i5.walmartimages.com/seo/DIY-Metal-Humanoid-Robot-Assembly-Kit-Humanoid-1-700-PCS-Articulated-Future-Mech-Figure-with-Lights-Engineering-Display-Model_c6f22f8c-532a-4b3d-982a-500b622f78a3.aaf51d90eaa319017ba2429052280878.jpeg?odnBg=FFFFFF&odnHeight=573&odnWidth=573",
    "rating": 4.8,
    "desc": "Bộ mô hình robot kim loại lắp ráp nhiều chi tiết, phong cách kỹ thuật cơ khí và sưu tầm."
  },
  {
    "id": 12,
    "name": "Metal Humanoid Studio Pose",
    "category": "Robot / Mecha",
    "age": "16+",
    "brand": "Metal Build",
    "price": 1580000,
    "stock": 5,
    "image": "https://i5.walmartimages.com/asr/7e883bc2-5d60-471d-a56b-29b72fb4d79c.94acaa0979ba48674b4bae61d7ab1f17.jpeg?odnBg=FFFFFF&odnHeight=573&odnWidth=573",
    "rating": 4.7,
    "desc": "Ảnh mô hình robot kim loại ở góc chụp khác, giúp website không bị lặp hình."
  },
  {
    "id": 13,
    "name": "Metal Humanoid Dynamic Pose",
    "category": "Robot / Mecha",
    "age": "16+",
    "brand": "Metal Build",
    "price": 1620000,
    "stock": 5,
    "image": "https://i5.walmartimages.com/asr/6a702af3-05a9-45e5-83a4-b861b9c6296c.9a755b90df285790991d87ddae5d70cd.jpeg?odnBg=FFFFFF&odnHeight=573&odnWidth=573",
    "rating": 4.7,
    "desc": "Mô hình kim loại với dáng pose thấp, phù hợp nhóm sản phẩm robot lắp ráp cao cấp."
  },
  {
    "id": 14,
    "name": "Lexus LS400 1/24 Model Kit",
    "category": "Xe mô hình",
    "age": "14+",
    "brand": "Tamiya",
    "price": 720000,
    "stock": 15,
    "image": "https://image-cache.simba-dickie.com/6O3A5DME-8u4qRADtT4YzccKmB6i_mLb7AHIF5IbpkI/max_bytes%3A500000/fn%3AbGV4dXMtbHM0MDAtMzAwMDI0MTE0LWVuXzAw%3A1/cb%3AMTcwNjg3NDExNQ/aHR0cHM6Ly9jZG4uc2ltYmEtZGlja2llLWdyb3VwLmRlL21lZGlhX25ldy9zaG9wLXRhbWl5YS9wcm9kdWN0cy8zMDAwMjQxMTQvMDAvZGV0YWlsX21vYmlsZS9sZXh1cy1sczQwMC0zMDAwMjQxMTQtZW5fMDAuanBlZz92PTE3MDY4NzQxMTU/lexus-ls400-300024114-en_00.v1.avif",
    "rating": 4.6,
    "desc": "Mô hình xe tỉ lệ 1/24, ảnh thật nền trắng, phù hợp danh mục xe mô hình lắp ráp."
  },
  {
    "id": 15,
    "name": "Lexus LS400 Box Art Kit",
    "category": "Xe mô hình",
    "age": "14+",
    "brand": "Tamiya",
    "price": 740000,
    "stock": 12,
    "image": "https://image-cache.simba-dickie.com/bj_9rFVYfET4mkDKFRzFAqJ3hDmVrB1_qI0X3t5V4d8/max_bytes%3A500000/fn%3AbGV4dXMtbHM0MDAtMzAwMDI0MTE0LWVuXzAx%3A1/cb%3AMTcwNjg3NDExNQ/aHR0cHM6Ly9jZG4uc2ltYmEtZGlja2llLWdyb3VwLmRlL21lZGlhX25ldy9zaG9wLXRhbWl5YS9wcm9kdWN0cy8zMDAwMjQxMTQvMDEvZGV0YWlsX21vYmlsZS9sZXh1cy1sczQwMC0zMDAwMjQxMTQtZW5fMDEuanBlZz92PTE3MDY4NzQxMTU/lexus-ls400-300024114-en_01.v1.avif",
    "rating": 4.5,
    "desc": "Ảnh hộp sản phẩm xe mô hình, giúp trang web có hình sản phẩm thực tế hơn."
  },
  {
    "id": 16,
    "name": "QuickBuild Bugatti Chiron",
    "category": "Xe mô hình",
    "age": "8+",
    "brand": "Airfix",
    "price": 520000,
    "stock": 18,
    "image": "https://m.media-amazon.com/images/I/81FmWqOn0vL.jpg",
    "rating": 4.6,
    "desc": "Bộ xe mô hình lắp ráp nhanh, ảnh sản phẩm thật với hộp và mẫu xe hoàn thiện."
  },
  {
    "id": 17,
    "name": "Bugatti Chiron Box Version",
    "category": "Xe mô hình",
    "age": "8+",
    "brand": "Airfix",
    "price": 510000,
    "stock": 17,
    "image": "https://m.media-amazon.com/images/I/81FmWqOn0vL._US500_.jpg",
    "rating": 4.5,
    "desc": "Biến thể ảnh khác của bộ Bugatti, phù hợp hiển thị thêm sản phẩm xe lắp ráp."
  },
  {
    "id": 18,
    "name": "Ferrari SF90 Full Detail Kit",
    "category": "Xe mô hình",
    "age": "14+",
    "brand": "Alpha Model",
    "price": 1390000,
    "stock": 6,
    "image": "https://images.51microshop.com/8867/%E5%90%B4%E9%AB%98%E4%BF%8A%E5%95%86%E5%93%81%E8%AF%A6%E6%83%85%E5%9B%BE%E7%89%87/Ferrari_SF90_Stradale/0042-0.jpg",
    "rating": 4.8,
    "desc": "Bộ xe mô hình tỉ lệ 1/24 với hình ảnh sản phẩm thật, màu đỏ nổi bật."
  },
  {
    "id": 19,
    "name": "Display Stand Clear Base",
    "category": "Phụ kiện & trưng bày",
    "age": "12+",
    "brand": "ShowBase",
    "price": 180000,
    "stock": 30,
    "image": "https://www.gundam.my/detailimage/interactive/8397/1.jpg",
    "rating": 4.5,
    "desc": "Đế trưng bày trong suốt dùng để đặt mô hình robot hoặc xe mô hình trên kệ."
  },
  {
    "id": 20,
    "name": "Premium Decal Detail Set",
    "category": "Phụ kiện & trưng bày",
    "age": "12+",
    "brand": "DetailUp",
    "price": 260000,
    "stock": 22,
    "image": "https://images.51microshop.com/8867/%E5%90%B4%E9%AB%98%E4%BF%8A%E5%95%86%E5%93%81%E8%AF%A6%E6%83%85%E5%9B%BE%E7%89%87/Ferrari_SF90_Stradale/0042-0.jpg",
    "rating": 4.4,
    "desc": "Bộ decal và chi tiết trang trí giúp mô hình trông thực tế hơn khi hoàn thiện."
  }
];

const DEFAULT_ORDERS = [
  {
    id: "DH001",
    customer: "Nguyễn Minh Khang",
    phone: "0901000111",
    address: "Quận 1, TP.HCM",
    date: "2026-06-10",
    total: 1470000,
    payment: "COD",
    status: "Chờ xác nhận",
    items: "Rising Freedom Blue Frame, Display Stand Clear Base"
  },
  {
    id: "DH002",
    customer: "Trần Quốc Huy",
    phone: "0902000222",
    address: "Quận Bình Thạnh, TP.HCM",
    date: "2026-06-11",
    total: 990000,
    payment: "Chuyển khoản",
    status: "Đang giao",
    items: "Freedom Renewal Display Model"
  },
  {
    id: "DH003",
    customer: "Lê Minh Thư",
    phone: "0903000333",
    address: "Thủ Đức, TP.HCM",
    date: "2026-06-12",
    total: 520000,
    payment: "COD",
    status: "Đã giao",
    items: "QuickBuild Bugatti Chiron"
  }
];

const DEFAULT_CUSTOMERS = [
  {id: 1, name: "Nguyễn Minh Khang", email: "khang@example.com", phone: "0901000111", orders: 4, status: "Hoạt động"},
  {id: 2, name: "Trần Quốc Huy", email: "quochuy@example.com", phone: "0902000222", orders: 2, status: "Hoạt động"},
  {id: 3, name: "Lê Minh Thư", email: "minhthu@example.com", phone: "0903000333", orders: 5, status: "Hoạt động"}
];

function formatVND(value){
  return Number(value || 0).toLocaleString("vi-VN") + "đ";
}

function productImage(product){
  return product.image || "assets/images/model-kit-reference.png";
}

function imageForAdmin(product){
  const img = productImage(product);
  return /^https?:\/\//.test(img) ? img : "../" + img;
}

function getProducts(){
  const version = localStorage.getItem("model_data_version");
  const saved = localStorage.getItem("model_products");
  if(saved && version === DATA_VERSION){
    return JSON.parse(saved);
  }
  localStorage.setItem("model_products", JSON.stringify(DEFAULT_PRODUCTS));
  localStorage.setItem("model_data_version", DATA_VERSION);
  return DEFAULT_PRODUCTS;
}

function saveProducts(products){
  localStorage.setItem("model_products", JSON.stringify(products));
  localStorage.setItem("model_data_version", DATA_VERSION);
}

function getCart(){
  return JSON.parse(localStorage.getItem("model_cart") || "[]");
}

function saveCart(cart){
  localStorage.setItem("model_cart", JSON.stringify(cart));
  updateCartCount();
}

function getOrders(){
  const saved = localStorage.getItem("model_orders");
  if(saved) return JSON.parse(saved);
  localStorage.setItem("model_orders", JSON.stringify(DEFAULT_ORDERS));
  return DEFAULT_ORDERS;
}

function saveOrders(orders){
  localStorage.setItem("model_orders", JSON.stringify(orders));
}

function getCustomers(){
  return getRegisteredUsers().map((user, index) => ({
    id: user.id || Number(`9${index + 1}`),
    name: user.name,
    email: user.email,
    phone: user.phone,
    orders: Number(user.orders || 0),
    status: user.status || "Hoạt động",
    createdAt: user.createdAt || ""
  }));
}

function updateCartCount(){
  const badge = document.querySelector("[data-cart-count]");
  if(!badge) return;
  const totalQty = getCart().reduce((sum, item) => sum + item.qty, 0);
  badge.textContent = totalQty;
}

function addToCart(productId, qty = 1){
  const products = getProducts();
  const product = products.find(p => Number(p.id) === Number(productId));
  if(!product) return;
  const cart = getCart();
  const existing = cart.find(item => Number(item.id) === Number(productId));
  if(existing) existing.qty += qty;
  else cart.push({id: product.id, qty});
  saveCart(cart);
  alert("Đã thêm mô hình vào giỏ hàng!");
}

function getStatusClass(status){
  if(status === "Đã giao") return "done";
  if(status === "Đang giao") return "shipping";
  if(status === "Đã hủy") return "cancel";
  return "pending";
}



const ADMIN_ACCOUNT = {
  name: "Admin ModelKit",
  email: "admin@modelkit.vn",
  password: "123456"
};

function getRegisteredUsers(){
  return JSON.parse(localStorage.getItem("model_registered_users") || "[]");
}

function saveRegisteredUsers(users){
  localStorage.setItem("model_registered_users", JSON.stringify(users));
}

function getCurrentUser(){
  return JSON.parse(localStorage.getItem("model_user") || "null");
}

function setCurrentUser(user){
  localStorage.setItem("model_user", JSON.stringify(user));
}

function logoutCurrentUser(){
  localStorage.removeItem("model_user");
}

function isAdminLoggedIn(){
  return localStorage.getItem("model_admin") === "true";
}

function setAdminSession(){
  localStorage.setItem("model_admin", "true");
  localStorage.setItem("model_admin_profile", JSON.stringify({
    name: ADMIN_ACCOUNT.name,
    email: ADMIN_ACCOUNT.email
  }));
}

function clearAdminSession(){
  localStorage.removeItem("model_admin");
  localStorage.removeItem("model_admin_profile");
}

function getAdminProfile(){
  return JSON.parse(localStorage.getItem("model_admin_profile") || JSON.stringify({
    name: ADMIN_ACCOUNT.name,
    email: ADMIN_ACCOUNT.email
  }));
}

function isAdminCredential(email, password){
  return (String(email || "").trim().toLowerCase() === ADMIN_ACCOUNT.email.toLowerCase()) && String(password || "") === ADMIN_ACCOUNT.password;
}



/* ===== Customer behavior analytics ===== */
function getAnalytics(){
  return JSON.parse(localStorage.getItem("model_analytics") || JSON.stringify({
    searches: {},
    productViews: {},
    categoryFilters: {},
    events: []
  }));
}

function saveAnalytics(analytics){
  localStorage.setItem("model_analytics", JSON.stringify(analytics));
}

function analyticsTime(){
  return new Date().toLocaleString("vi-VN");
}

function pushAnalyticsEvent(type, label, detail = {}){
  const analytics = getAnalytics();
  analytics.events.unshift({
    id: Date.now(),
    type,
    label,
    detail,
    time: analyticsTime()
  });
  analytics.events = analytics.events.slice(0, 80);
  saveAnalytics(analytics);
}

function trackSearchTerm(term){
  const keyword = String(term || "").trim();
  if(keyword.length < 2) return;

  const normalized = keyword.toLowerCase();
  const analytics = getAnalytics();
  if(!analytics.searches[normalized]){
    analytics.searches[normalized] = {
      keyword,
      count: 0,
      lastAt: ""
    };
  }

  analytics.searches[normalized].keyword = keyword;
  analytics.searches[normalized].count += 1;
  analytics.searches[normalized].lastAt = analyticsTime();
  analytics.events.unshift({
    id: Date.now(),
    type: "search",
    label: keyword,
    detail: { keyword },
    time: analytics.searches[normalized].lastAt
  });
  analytics.events = analytics.events.slice(0, 80);
  saveAnalytics(analytics);
}

function trackProductView(product){
  if(!product) return;

  const id = String(product.id);
  const analytics = getAnalytics();
  if(!analytics.productViews[id]){
    analytics.productViews[id] = {
      id: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      image: product.image,
      views: 0,
      lastAt: ""
    };
  }

  analytics.productViews[id].name = product.name;
  analytics.productViews[id].category = product.category;
  analytics.productViews[id].price = product.price;
  analytics.productViews[id].image = product.image;
  analytics.productViews[id].views += 1;
  analytics.productViews[id].lastAt = analyticsTime();
  analytics.events.unshift({
    id: Date.now(),
    type: "view_product",
    label: product.name,
    detail: { productId: product.id, category: product.category },
    time: analytics.productViews[id].lastAt
  });
  analytics.events = analytics.events.slice(0, 80);
  saveAnalytics(analytics);
}

function trackCategoryFilter(category){
  const value = String(category || "").trim();
  if(!value) return;

  const analytics = getAnalytics();
  if(!analytics.categoryFilters[value]){
    analytics.categoryFilters[value] = {
      category: value,
      count: 0,
      lastAt: ""
    };
  }

  analytics.categoryFilters[value].count += 1;
  analytics.categoryFilters[value].lastAt = analyticsTime();
  analytics.events.unshift({
    id: Date.now(),
    type: "filter_category",
    label: value,
    detail: { category: value },
    time: analytics.categoryFilters[value].lastAt
  });
  analytics.events = analytics.events.slice(0, 80);
  saveAnalytics(analytics);
}

function clearAnalytics(){
  localStorage.removeItem("model_analytics");
}

function seedAnalyticsData(){
  const products = getProducts();
  const analytics = {
    searches: {
      "robot": { keyword: "robot", count: 12, lastAt: analyticsTime() },
      "mecha": { keyword: "mecha", count: 9, lastAt: analyticsTime() },
      "gundam": { keyword: "gundam", count: 7, lastAt: analyticsTime() },
      "xe mô hình": { keyword: "xe mô hình", count: 6, lastAt: analyticsTime() },
      "dưới 1 triệu": { keyword: "dưới 1 triệu", count: 4, lastAt: analyticsTime() }
    },
    productViews: {},
    categoryFilters: {
      "Robot / Mecha": { category: "Robot / Mecha", count: 10, lastAt: analyticsTime() },
      "Xe mô hình": { category: "Xe mô hình", count: 6, lastAt: analyticsTime() },
      "Phụ kiện & trưng bày": { category: "Phụ kiện & trưng bày", count: 3, lastAt: analyticsTime() }
    },
    events: []
  };

  products.slice(0, 8).forEach((product, index) => {
    analytics.productViews[String(product.id)] = {
      id: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      image: product.image,
      views: [14, 11, 9, 8, 7, 6, 5, 4][index],
      lastAt: analyticsTime()
    };
  });

  analytics.events = [
    { id: Date.now() + 1, type: "search", label: "robot", detail: {}, time: analyticsTime() },
    { id: Date.now() + 2, type: "view_product", label: products[0]?.name || "Sản phẩm", detail: {}, time: analyticsTime() },
    { id: Date.now() + 3, type: "filter_category", label: "Robot / Mecha", detail: {}, time: analyticsTime() },
    { id: Date.now() + 4, type: "search", label: "xe mô hình", detail: {}, time: analyticsTime() }
  ];

  saveAnalytics(analytics);
}


document.addEventListener("DOMContentLoaded", updateCartCount);
