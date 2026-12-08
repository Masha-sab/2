fetch("data/program.json")
  .then(response => {
    if (!response.ok) throw new Error("Ошибка загрузки программы");
    return response.json();
  })
  .then(data => {
    document.getElementById("program-name").textContent = data.program.name;
    document.getElementById("program-description").textContent = data.program.description;
    document.getElementById("program-details").textContent = data.program.details;
    document.getElementById("program-link").href = data.program.url;
    data.people.forEach(person => {
      const photo = person.photo
        ? `<img src="${person.photo}" alt="${person.name}" loading="lazy">`
        : `<div class="photo-placeholder">Фотография пока не добавлена</div>`;
      const email = person.email
        ? `<a href="mailto:${person.email}">${person.email}</a>`
        : `<p class="missing">Электронная почта пока не добавлена.</p>`;
      const links = person.links.map(link => link.url
        ? `<a href="${link.url}" target="_blank" rel="noopener">${link.label}</a>`
        : `<p class="missing">${link.label}: ссылка пока не добавлена.</p>`).join("");
      document.getElementById("people-list").innerHTML += `
        <article class="person">
          ${photo}
          <p class="eyebrow">${person.role}</p>
          <h3>${person.name}</h3>
          <p class="muted">${person.description}</p>
          ${email}${links}
        </article>`;
    });
    document.getElementById("program-status").hidden = true;
  })
  .catch(error => {
    document.getElementById("program-status").textContent = "Не удалось загрузить данные. Попробуйте обновить страницу.";
    console.error(error);
  });
