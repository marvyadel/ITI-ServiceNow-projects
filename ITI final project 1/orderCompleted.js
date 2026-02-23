function renderOrderComplete() {
  const raw = sessionStorage.getItem("bb_last_order");

  const order = JSON.parse(raw);

  document.getElementById("orderName").textContent =
    `Order Details:`;



  const list = document.getElementById("orderItems");
  list.innerHTML = "";

  for (let i = 0; i < order.items.length; i++) {
    const item = order.items[i];

    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center";
    li.innerHTML = `
      <div class="d-flex align-items-center gap-3">
        <img src="${item.image}" style="width:55px;height:55px;object-fit:cover;border-radius:10px;">
        <div>
          <div class="fw-semibold">${item.name}</div>
          <div class="text-muted small">${item.quantity} × ${item.price} EGP</div>
        </div>
      </div>
      <div class="fw-semibold">${item.price * item.quantity} EGP</div>
    `;
    list.appendChild(li);
  }

  document.getElementById("orderSubtotal").textContent = order.subtotal + " EGP";
  document.getElementById("orderShipping").textContent = order.shipping + " EGP";
  document.getElementById("orderTotal").textContent = order.total + " EGP";

}

document.addEventListener("DOMContentLoaded", renderOrderComplete);