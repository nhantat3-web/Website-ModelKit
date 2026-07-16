
document.addEventListener("DOMContentLoaded", renderCart);

function renderCart(){
  const tbody = document.getElementById("cartBody");
  const summary = document.getElementById("cartSummary");
  if(!tbody) return;

  const products = getProducts();
  const cart = getCart();

  if(cart.length === 0){
    tbody.innerHTML = `<tr><td colspan="6" class="empty">Giỏ hàng đang trống.</td></tr>`;
    summary.innerHTML = `
      <div class="summary-row total"><span>Tổng tiền</span><span>0đ</span></div>
      <a class="btn btn-primary btn-block" href="products.html">Mua sắm ngay</a>
    `;
    return;
  }

  let subtotal = 0;

  tbody.innerHTML = cart.map(item => {
    const product = products.find(p => Number(p.id) === Number(item.id));
    if(!product) return "";
    const line = product.price * item.qty;
    subtotal += line;

    return `
      <tr>
        <td>
          <div class="mini-product">
            <div class="mini-img"><img src="${productImage(product)}" alt="${product.name}"></div>
            <div>
              <strong>${product.name}</strong><br>
              <small>${product.category}</small>
            </div>
          </div>
        </td>
        <td>${formatVND(product.price)}</td>
        <td>
          <button class="btn btn-light btn-small" onclick="changeQty(${product.id}, -1)">-</button>
          <strong style="margin:0 10px">${item.qty}</strong>
          <button class="btn btn-light btn-small" onclick="changeQty(${product.id}, 1)">+</button>
        </td>
        <td>${formatVND(line)}</td>
        <td><button class="btn btn-danger btn-small" onclick="removeCartItem(${product.id})">Xóa</button></td>
      </tr>
    `;
  }).join("");

  const discount = subtotal >= 500000 ? 50000 : 0;
  const shipping = subtotal >= 300000 ? 0 : 30000;
  const total = subtotal - discount + shipping;

  summary.innerHTML = `
    <div class="summary-row"><span>Tạm tính</span><strong>${formatVND(subtotal)}</strong></div>
    <div class="summary-row"><span>Giảm giá</span><strong>-${formatVND(discount)}</strong></div>
    <div class="summary-row"><span>Phí vận chuyển</span><strong>${formatVND(shipping)}</strong></div>
    <div class="summary-row total"><span>Tổng tiền</span><span>${formatVND(total)}</span></div>
    <a class="btn btn-primary btn-block" href="checkout.html">Tiến hành thanh toán</a>
  `;
}

function changeQty(id, delta){
  const cart = getCart();
  const item = cart.find(item => Number(item.id) === Number(id));
  if(!item) return;
  item.qty += delta;
  if(item.qty <= 0){
    saveCart(cart.filter(i => Number(i.id) !== Number(id)));
  }else{
    saveCart(cart);
  }
  renderCart();
}

function removeCartItem(id){
  if(!confirm("Bạn muốn xóa mô hình này khỏi giỏ hàng?")) return;
  saveCart(getCart().filter(item => Number(item.id) !== Number(id)));
  renderCart();
}
