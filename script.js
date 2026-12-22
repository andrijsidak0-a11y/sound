// LUTSK SOUND FEST 2026 — JavaScript інтерактивність та мобільне меню (ПР №9)
console.log("Адаптивний сайт LUTSK SOUND FEST 2026 завантажено!");

// 1. Мобільне меню-«бургер»
const burgerBtn = document.getElementById("burgerBtn");
const mainNav = document.getElementById("mainNav");

if (burgerBtn && mainNav) {
    burgerBtn.addEventListener("click", () => {
        const isOpen = mainNav.classList.toggle("is-open");
        burgerBtn.classList.toggle("is-open", isOpen);
        burgerBtn.setAttribute("aria-expanded", String(isOpen));
        console.log("Мобільне меню:", isOpen ? "відкрито" : "закрито");
    });

    mainNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            mainNav.classList.remove("is-open");
            burgerBtn.classList.remove("is-open");
            burgerBtn.setAttribute("aria-expanded", "false");
        });
    });
}

// 2. Перемикання теми
const themeBtn = document.getElementById("themeToggle");
if (themeBtn) {
    themeBtn.addEventListener("click", () => {
        document.body.classList.toggle("light-theme");
        const isLight = document.body.classList.contains("light-theme");
        themeBtn.textContent = isLight ? "🌙 Темна тема" : "☀️ Світла тема";
        console.log("Тему змінено на:", isLight ? "світлу" : "темну");
    });
}

// 3. Вибір тарифу квитка
const ticketCards = document.querySelectorAll(".ticket-card");
const selectedTicketInfo = document.getElementById("selectedTicketInfo");

ticketCards.forEach((card) => {
    const btn = card.querySelector(".select-ticket-btn");
    btn.addEventListener("click", () => {
        ticketCards.forEach((c) => c.classList.remove("active-ticket"));
        card.classList.add("active-ticket");
        const ticketName = card.dataset.ticket;
        const ticketPrice = card.dataset.price;
        selectedTicketInfo.textContent = `Ви обрали тариф "${ticketName}" — ${ticketPrice} грн.`;
    });
});

// 4. Динамічне додавання виступу
const addBandForm = document.getElementById("addBandForm");
if (addBandForm) {
    addBandForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const timeValue = document.getElementById("bandTime").value.trim();
        const nameValue = document.getElementById("bandName").value.trim();
        const targetDayId = document.getElementById("bandDay").value;
        if (!timeValue || !nameValue) return;

        const li = document.createElement("li");
        li.innerHTML = `<span class="time">${timeValue}</span><span class="artist">${nameValue}</span><span class="stage">Новий виступ</span>`;
        document.getElementById(targetDayId).appendChild(li);
        addBandForm.reset();
    });
}
