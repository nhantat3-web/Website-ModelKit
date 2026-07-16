
document.addEventListener("DOMContentLoaded", () => {
  prefillCheckoutUser();
  renderCheckoutSummary();

  const form = document.getElementById("checkoutForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const cart = getCart();
    if(cart.length === 0){
      alert("Giỏ hàng đang trống!");
      return;
    }

    const currentUser = getCurrentUser();
    if(!currentUser){
      const goLogin = confirm("Bạn cần đăng nhập tài khoản khách hàng để lưu đơn hàng vào lịch sử. Chuyển sang trang đăng nhập?");
      if(goLogin){
        window.location.href = "login.html";
      }
      return;
    }

    const products = getProducts();
    const subtotal = cart.reduce((sum, item) => {
      const p = products.find(product => Number(product.id) === Number(item.id));
      return sum + (p ? p.price * item.qty : 0);
    }, 0);
    const discount = subtotal >= 500000 ? 50000 : 0;
    const shipping = subtotal >= 300000 ? 0 : 30000;
    const total = subtotal - discount + shipping;

    const formData = new FormData(form);
    const orders = getOrders();
    const newOrder = {
      id: "DH" + String(Date.now()).slice(-5),
      userId: currentUser.id,
      userEmail: String(currentUser.email || formData.get("email") || "").toLowerCase(),
      customer: formData.get("name"),
      phone: formData.get("phone"),
      email: formData.get("email"),
      address: formData.get("address"),
      date: new Date().toISOString().slice(0,10),
      total,
      payment: formData.get("payment"),
      status: "Chờ xác nhận",
      items: cart.map(item => {
        const p = products.find(product => Number(product.id) === Number(item.id));
        return p ? `${p.name} x${item.qty}` : "";
      }).join(", ")
    };

    orders.unshift(newOrder);
    saveOrders(orders);
    increaseCurrentUserOrderCount(currentUser.email);

    saveCart([]);
    document.getElementById("orderSuccess").style.display = "block";
    form.reset();
    prefillCheckoutUser();
    renderCheckoutSummary();
    updateCartCount();
  });
});

function prefillCheckoutUser(){
  const form = document.getElementById("checkoutForm");
  const user = getCurrentUser();
  if(!form || !user) return;

  const nameInput = form.querySelector('[name="name"]');
  const phoneInput = form.querySelector('[name="phone"]');
  const emailInput = form.querySelector('[name="email"]');

  if(nameInput && !nameInput.value) nameInput.value = user.name || "";
  if(phoneInput && !phoneInput.value) phoneInput.value = user.phone || "";
  if(emailInput && !emailInput.value) emailInput.value = user.email || "";
}

function increaseCurrentUserOrderCount(email){
  const users = getRegisteredUsers();
  const index = users.findIndex(user => String(user.email || "").toLowerCase() === String(email || "").toLowerCase());
  if(index >= 0){
    users[index].orders = Number(users[index].orders || 0) + 1;
    saveRegisteredUsers(users);
  }
}

function renderCheckoutSummary(){
  const box = document.getElementById("checkoutSummary");
  const products = getProducts();
  const cart = getCart();

  if(cart.length === 0){
    box.innerHTML = `<div class="empty">Chưa có mô hình trong giỏ hàng.</div>`;
    return;
  }

  let subtotal = 0;
  const itemHTML = cart.map(item => {
    const product = products.find(p => Number(p.id) === Number(item.id));
    if(!product) return "";
    subtotal += product.price * item.qty;
    return `
      <div class="summary-row">
        <span><img src="${productImage(product)}" alt="${product.name}" class="summary-img"> ${product.name} x${item.qty}</span>
        <strong>${formatVND(product.price * item.qty)}</strong>
      </div>
    `;
  }).join("");

  const discount = subtotal >= 500000 ? 50000 : 0;
  const shipping = subtotal >= 300000 ? 0 : 30000;
  const total = subtotal - discount + shipping;

  box.innerHTML = `
    ${itemHTML}
    <div class="summary-row"><span>Tạm tính</span><strong>${formatVND(subtotal)}</strong></div>
    <div class="summary-row"><span>Giảm giá</span><strong>-${formatVND(discount)}</strong></div>
    <div class="summary-row"><span>Phí vận chuyển</span><strong>${formatVND(shipping)}</strong></div>
    <div class="summary-row total"><span>Tổng cộng</span><span>${formatVND(total)}</span></div>
  `;
}
