const productSelect = document.getElementById("product");
const quantityInput = document.getElementById("quantity");
const orderButton = document.getElementById("order-button");
let menu = [];
function updateSummary() {
  const item = menu.find(product => product.id === productSelect.value);
  const quantity = Number(quantityInput.value);
  if (!item) return;
  document.getElementById("summary-name").textContent = item.name;
  document.getElementById("summary-total").textContent = quantity >= 1 && quantity <= 20 ? item.price * quantity + " ₽" : "Укажите 1–20 порций";
  document.getElementById("summary-image").src = item.image;
  document.getElementById("summary-image").alt = item.name;
}

fetch("data/menu.json")
  .then(response => {
    if (!response.ok) throw new Error("Ошибка загрузки меню");
    return response.json();
  })
  .then(items => {
    menu = items;
    productSelect.innerHTML = "";
    items.forEach(item => {
      const option = document.createElement("option");
      option.value = item.id;
      option.textContent = item.name + " · " + item.price + " ₽";
      productSelect.append(option);
    });
    const selectedId = new URLSearchParams(window.location.search).get("item");
    if (items.some(item => item.id === selectedId)) productSelect.value = selectedId;
    productSelect.disabled = false;
    orderButton.disabled = false;
    updateSummary();
  })
  .catch(error => {
    document.getElementById("form-status").textContent = "Не удалось загрузить меню. Обновите страницу, чтобы оформить учебный заказ.";
    console.error(error);
  });

productSelect.addEventListener("change", updateSummary);
quantityInput.addEventListener("input", updateSummary);
