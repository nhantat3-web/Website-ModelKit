
document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");
  const profileBox = document.getElementById("profileBox");
  const ordersBox = document.getElementById("userOrders");
  const accountCount = document.getElementById("accountCount");

  if(accountCount){
    accountCount.textContent = getRegisteredUsers().length;
  }

  if(loginForm){
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(loginForm);
      const email = String(fd.get("email") || "").trim().toLowerCase();
      const password = String(fd.get("password") || "");

      if(isAdminCredential(email, password)){
        setAdminSession();
        alert("Đăng nhập admin thành công!");
        window.location.href = "admin/dashboard.html";
        return;
      }

      const users = getRegisteredUsers();
      const found = users.find(user => String(user.email).toLowerCase() === email && user.password === password);

      if(!found){
        alert("Tài khoản không tồn tại hoặc mật khẩu chưa đúng. Vui lòng đăng ký trước.");
        return;
      }

      setCurrentUser({
        id: found.id,
        name: found.name,
        email: found.email,
        phone: found.phone,
        status: found.status || "Hoạt động",
        createdAt: found.createdAt || ""
      });

      alert("Đăng nhập thành công!");
      window.location.href = "profile.html";
    });
  }

  if(registerForm){
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(registerForm);
      const name = String(fd.get("name") || "").trim();
      const email = String(fd.get("email") || "").trim().toLowerCase();
      const phone = String(fd.get("phone") || "").trim();
      const password = String(fd.get("password") || "");
      const confirmPassword = String(fd.get("confirmPassword") || "");

      if(password.length < 6){
        alert("Mật khẩu phải có ít nhất 6 ký tự.");
        return;
      }

      if(password !== confirmPassword){
        alert("Mật khẩu xác nhận không khớp.");
        return;
      }

      if(isAdminCredential(email, password)){
        alert("Email này đã được dùng cho tài khoản admin. Vui lòng dùng email khách hàng khác.");
        return;
      }

      const users = getRegisteredUsers();
      const existed = users.some(user => String(user.email).toLowerCase() === email);
      if(existed){
        alert("Email này đã được đăng ký. Vui lòng đăng nhập.");
        window.location.href = "login.html";
        return;
      }

      const newUser = {
        id: Date.now(),
        name,
        email,
        phone,
        password,
        orders: 0,
        status: "Hoạt động",
        createdAt: new Date().toLocaleDateString("vi-VN")
      };

      users.unshift(newUser);
      saveRegisteredUsers(users);
      setCurrentUser({
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone,
        status: newUser.status,
        createdAt: newUser.createdAt
      });

      alert("Đăng ký tài khoản thành công!");
      window.location.href = "profile.html";
    });
  }

  if(profileBox){
    const user = getCurrentUser();
    if(!user){
      profileBox.innerHTML = `
        <h2>Bạn chưa đăng nhập</h2>
        <p>Vui lòng đăng nhập hoặc đăng ký để xem thông tin tài khoản.</p>
        <div style="display:flex; gap:12px; flex-wrap:wrap; margin-top:16px;">
          <a class="btn btn-primary" href="login.html">Đăng nhập</a>
          <a class="btn btn-light" href="register.html">Đăng ký</a>
        </div>
      `;
    } else {
      profileBox.innerHTML = `
        <h2>Thông tin cá nhân</h2>
        <p><strong>Họ tên:</strong> ${user.name}</p>
        <p><strong>Email:</strong> ${user.email}</p>
        <p><strong>Số điện thoại:</strong> ${user.phone}</p>
        <p><strong>Trạng thái:</strong> ${user.status || "Hoạt động"}</p>
        <p><strong>Ngày đăng ký:</strong> ${user.createdAt || "Chưa cập nhật"}</p>
        <div style="display:flex; gap:12px; flex-wrap:wrap; margin-top:16px;">
          <a class="btn btn-primary" href="orders.html">Xem lịch sử đơn hàng</a>
          <button class="btn btn-light" id="logoutUserBtn">Đăng xuất</button>
        </div>
      `;

      const logoutBtn = document.getElementById("logoutUserBtn");
      if(logoutBtn){
        logoutBtn.addEventListener("click", () => {
          logoutCurrentUser();
          alert("Đã đăng xuất tài khoản khách hàng!");
          window.location.href = "index.html";
        });
      }
    }
  }

  if(ordersBox){
    renderUserOrders(ordersBox);
  }
});

function renderUserOrders(ordersBox){
  const user = getCurrentUser();

  if(!user){
    ordersBox.innerHTML = `
      <tr>
        <td colspan="5" class="empty">
          Bạn cần đăng nhập tài khoản khách hàng để xem lịch sử đơn hàng.
          <br><br>
          <a class="btn btn-primary" href="login.html">Đăng nhập</a>
        </td>
      </tr>
    `;
    return;
  }

  const userEmail = String(user.email || "").toLowerCase();
  const userPhone = String(user.phone || "").trim();

  const orders = getOrders().filter(order => {
    const orderEmail = String(order.userEmail || "").toLowerCase();
    const orderPhone = String(order.phone || "").trim();

    // Đơn hàng mới sẽ lưu userEmail. 
    // Đơn cũ trước khi sửa chưa có userEmail thì chỉ lấy nếu trùng số điện thoại của tài khoản hiện tại.
    return orderEmail === userEmail || (!orderEmail && userPhone && orderPhone === userPhone);
  });

  if(orders.length === 0){
    ordersBox.innerHTML = `
      <tr>
        <td colspan="5" class="empty">
          Tài khoản này chưa có đơn hàng nào.
          <br><br>
          <a class="btn btn-primary" href="products.html">Mua mô hình ngay</a>
        </td>
      </tr>
    `;
    return;
  }

  ordersBox.innerHTML = orders.map(order => `
    <tr>
      <td>${order.id}</td>
      <td>${order.date}</td>
      <td>${order.items}</td>
      <td>${formatVND(order.total)}</td>
      <td><span class="status ${getStatusClass(order.status)}">${order.status}</span></td>
    </tr>
  `).join("");
}
