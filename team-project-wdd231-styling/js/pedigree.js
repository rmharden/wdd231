import { loadPeople, sortPeople } from "./storage.js";
import { populatePeopleDropdown } from "./people-dropdown.mjs";

export function initPedigree() {
    const personSelect = document.querySelector("#person-choice");

    if (!personSelect) {
        return;
    }

    const people = loadPeople().sort(sortPeople);

    populatePeopleDropdown(personSelect, people);

    personSelect.addEventListener("change", function () {
        const selectedPerson = people.find(function (person) {
            return person.id === personSelect.value;
        });

        if (!selectedPerson) {
            return;
        }

        displayPedigree(selectedPerson, people);
    });

    const dateElement = document.querySelector("#todaysDate");

    if (dateElement) {
        dateElement.textContent = `Printed: ${new Date().toLocaleDateString()}`;
    }
}

function displayPedigree(selectedPerson, People) {
    
}