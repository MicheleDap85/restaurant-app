import { menu } from "/data.js";

let order = [];

function getFeedHtml() {
  let feedHtml = ``;

  menu.forEach(function (item) {
    feedHtml += `
      <div class="item">
        <div class="item-img">${item.gif}</div>
        <div class="item-description">
          <h4 class="item-name">${item.name}</h4>
          <span>${item.description}</span>
          <span class="item-price">$${item.price}</span>
        </div>
        <button class="item-btn" data-name="${item.name}">+</button>
      </div>`;
  });
  return feedHtml;
}

function render() {
  document.getElementById("menu").innerHTML = getFeedHtml();
}

render();

document.getElementById("menu").addEventListener("click", (e) => {
  if (e.target.classList.contains("item-btn")) {
    const itemName = e.target.dataset.name;
    addToOrder(itemName);
  }
});

function addToOrder(itemName) {
  const item = menu.find((m) => m.name === itemName);
  if (item) {
    order.push(item);
    renderOrder();
  }
}

function renderOrder() {
  if (order.length === 0) {
    document.getElementById("order-summary").classList.add("hidden");
    return;
  }

  let orderHtml = `<h3>Your order</h3>`;

  order.forEach((item, index) => {
    orderHtml += `
      <div class="order-item">
        <div class="item-details">
          <span>${item.name}</span>
          <button class="remove-btn" data-index="${index}">remove</button>
        </div>
        <span class="price">$${item.price.toFixed(2)}</span>
      </div>`;
  });

  const total = order.reduce((sum, item) => sum + item.price, 0);

  orderHtml += `
    <div class="order-total">
      <strong>Total price:</strong> 
      <span>$${total.toFixed(2)}</span>
    </div>
    <div>
    <button class="complete" id="complete">Complete your order</button>
    </div>`;

  document.getElementById("order-summary").innerHTML = orderHtml;
  document.getElementById("order-summary").classList.remove("hidden");

  document.getElementById("complete").addEventListener("click", () => {
    document.querySelector(".payment").classList.remove("hidden");
  });

  document.getElementById("payment-btn").addEventListener("click", () => {
    document.querySelector(".payment").classList.add("hidden");
    document.querySelector(".end").classList.remove("hidden");
  });

  document.querySelectorAll(".remove-btn").forEach((button) => {
    button.removeEventListener("click", handleRemove);
    button.addEventListener("click", handleRemove);
  });

  document.getElementById("close-btn").addEventListener("click", () => {
    document.querySelector(".end").classList.add("hidden");
    order = [];
    document.querySelector(".payment").classList.add("hidden");
    document.getElementById("order-summary").classList.add("hidden");
    render();
  });
}

function handleRemove(e) {
  const itemIndex = e.target.dataset.index;
  removeFromOrder(itemIndex);
}

function removeFromOrder(index) {
  order.splice(index, 1);
  renderOrder();
}
