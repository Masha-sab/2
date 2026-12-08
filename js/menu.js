fetch("data/menu.json")
  .then(response => {
    if (!response.ok) throw new Error("Ошибка загрузки меню");
    return response.json();
  })
  .then(items => {
    items.forEach(item => {
      const container = document.getElementById(item.category + "-list");
      container.innerHTML += `
        <article class="menu-card">
          <img src="${item.image}" alt="${item.name}" loading="lazy" width="600" height="480">
          <div class="card-heading">
            <h3>${item.name}</h3>
            <span class="price">${item.price} ₽</span>
          </div>
          <p>${item.description}</p>
          <div class="card-foot">
            <span class="muted">${item.size}</span>
            <a class="text-link" href="order.html?item=${item.id}">Выбрать</a>
          </div>
        </article>`;
    });
    document.getElementById("menu-status").hidden = true;
  })
  .catch(error => {
    document.getElementById("menu-status").textContent = "Меню не загрузилось. Попробуйте обновить страницу.";
    console.error(error);
  });
