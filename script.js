// 1. Open and close the menu on phones
const toggle = document.getElementById("menu-toggle");
const links = document.getElementById("links");

toggle.addEventListener("click", () => {
    const isOpen = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", isOpen);
});

links.addEventListener("click", () => {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", false);
});

// 2. Show only the chosen drink category
const buttons = document.querySelectorAll(".filters button");
const cards = document.querySelectorAll(".card");

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        buttons.forEach((b) => b.classList.remove("active"));
        button.classList.add("active");

        const filter = button.dataset.filter;
        cards.forEach((card) => {
            card.hidden = filter !== "all" && card.dataset.category !== filter;
        });
    });
});

// 3. Say if the cafe is open, using Philippine time (assumes open daily)
const hour = Number(
    new Intl.DateTimeFormat("en-US", {
        hour: "numeric",
        hourCycle: "h23",
        timeZone: "Asia/Manila",
    }).format(new Date())
);

document.getElementById("status").textContent =
    hour >= 16 ? "Open now · until 12 AM" : "Closed now · opens 4 PM";
