// ===============================
// 1. 加入購物車
// ===============================
function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem("cart") || "[]");
  const item = cart.find(i => i.id === id);

  if (item) {
    item.qty++;
  } else {
    cart.push({ id, qty: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert("已加入購物車");
}


// ===============================
// 2. 顯示購物車內容
// ===============================
async function renderCart() {
  const cart = JSON.parse(localStorage.getItem("cart") || "[]");
  const table = document.getElementById("cartTable");

  if (cart.length === 0) {
    table.innerHTML = "<tr><td>購物車是空的</td></tr>";
    document.getElementById("cartTotal").textContent = 0;
    return;
  }

  let html = `
    <tr>
      <th>商品</th>
      <th>數量</th>
      <th>價格</th>
      <th>小計</th>
      <th></th>
    </tr>
  `;

  let total = 0;

  for (let item of cart) {
    const p = await apiGet("product/" + item.id);
    const subtotal = p.price * item.qty;
    total += subtotal;

    html += `
      <tr>
        <td>${p.name}</td>
        <td>
          <button onclick="changeQty(${item.id}, -1)">-</button>
          ${item.qty}
          <button onclick="changeQty(${item.id}, 1)">+</button>
        </td>
        <td>$${p.price}</td>
        <td>$${subtotal}</td>
        <td><button onclick="removeItem(${item.id})">刪除</button></td>
      </tr>
    `;
  }

  table.innerHTML = html;
  document.getElementById("cartTotal").textContent = total;
}


// ===============================
// 3. 修改數量
// ===============================
function changeQty(id, delta) {
  let cart = JSON.parse(localStorage.getItem("cart") || "[]");
  const item = cart.find(i => i.id === id);

  if (!item) return;

  item.qty += delta;

  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== id);
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}


// ===============================
// 4. 刪除商品
// ===============================
function removeItem(id) {
  let cart = JSON.parse(localStorage.getItem("cart") || "[]");
  cart = cart.filter(i => i.id !== id);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}