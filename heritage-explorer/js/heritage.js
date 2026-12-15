import { enableNavigation } from "./navigation.mjs";

export function initHeritage() {
    async function loadHeritageCountries() {
        const response =
            await fetch("data/evan-countries.json");
        const countries =
            await response.json();
        const container =
            document.querySelector("#countryContainer");
        if (!container) return;
        countries.forEach(country => {
        const card =
            document.createElement("div");
        card.classList.add("country-card");
        card.innerHTML = `
            <h3>${country.country}</h3>
            <p>${country.percentage}%</p>
            <a href="heritage.html?id=${country.id}">
                View Details
            </a>
        `;

        card.addEventListener("click", event => {
            event.preventDefault();

            document.querySelector("#modalCountryName").textContent =
                country.country;

            document.querySelector("#modalCountryInfo").textContent =
                country.description;

            document.querySelector("#countryModal").showModal();
        });

        container.appendChild(card);
    });
}

    const closeButton =
        document.querySelector("#closeModal");
    if (closeButton) {
        closeButton.addEventListener("click", () => {
            document.querySelector("#countryModal").close();
        });
    }
    if (document.querySelector("#countryContainer")) {
        loadHeritageCountries();
    }
    const countryModal =
        document.querySelector("#countryModal");

    if (countryModal) {
        countryModal.addEventListener("click", event => {
            if (event.target === countryModal) {
                countryModal.close();
            }
        });
    }
}
enableNavigation();
initHeritage();