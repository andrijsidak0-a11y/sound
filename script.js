// LUTSK SOUND FEST 2026 — JavaScript інтерактивність (ПР №8)
console.log("Сайт LUTSK SOUND FEST 2026 успішно завантажено!");

// 1. Перемикання теми (зміна стилів елементів через classList.toggle)
const themeBtn = document.getElementById("themeToggle");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    const isLight = document.body.classList.contains("light-theme");
    themeBtn.textContent = isLight ? "🌙 Темна тема" : "☀️ Світла тема";
    console.log("Тему змінено на:", isLight ? "світлу" : "темну");
});

// 2. Обробка вибору квитка (обробка подій click + зміна класів)
const ticketCards = document.querySelectorAll(".ticket-card");
const selectedTicketInfo = document.getElementById("selectedTicketInfo");

ticketCards.forEach((card) => {
    const btn = card.querySelector(".select-ticket-btn");
    btn.addEventListener("click", () => {
        ticketCards.forEach((c) => c.classList.remove("active-ticket"));
        card.classList.add("active-ticket");

        const ticketName = card.dataset.ticket;
        const ticketPrice = card.dataset.price;

        selectedTicketInfo.textContent =
            `Ви обрали тариф "${ticketName}" — ${ticketPrice} грн.`;
        console.log(`Обрано квиток: ${ticketName}, ціна: ${ticketPrice} грн`);
    });
});

// 3. Динамічне створення елементів (додавання нового артиста у розклад)
const addBandForm = document.getElementById("addBandForm");

addBandForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const timeValue = document.getElementById("bandTime").value.trim();
    const nameValue = document.getElementById("bandName").value.trim();
    const targetDayId = document.getElementById("bandDay").value;

    if (!timeValue || !nameValue) {
        console.warn("Заповніть час та назву гурту!");
        return;
    }

    const li = document.createElement("li");
    li.innerHTML = `
        <span class="time">${timeValue}</span>
        <span class="artist">${nameValue}</span>
        <span class="stage">Новий виступ</span>
    `;

    document.getElementById(targetDayId).appendChild(li);
    console.log(`Додано виступ: ${timeValue} — ${nameValue} (${targetDayId})`);
    addBandForm.reset();
});