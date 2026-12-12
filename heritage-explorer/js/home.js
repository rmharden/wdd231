export function initHome() {
    const people = JSON.parse(localStorage.getItem("people")) || [];
    document.querySelector("#totalPeople").textContent =
        people.length;
    document.querySelector("#totalGenerations").textContent = 4;
    document.querySelector("#totalGroups").textContent = 1;
    const countries = new Set();
    people.forEach(person => {
        if (person.birthCountry) {
            countries.add(person.birthCountry);
        }
    });
    document.querySelector("#totalCountries").textContent =
        countries.size;
}
