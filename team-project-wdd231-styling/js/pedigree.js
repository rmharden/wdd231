import { loadPeople } from "./people-storage.mjs";
import { populatePeopleDropdown } from "./people-dropdown.mjs";

export function initPedigree() {
    const personSelect = document.querySelector("#person-choice");

    if (!personSelect) {
        return;
    }

    const people = loadPeople();

    populatePeopleDropdown(personSelect, people);

    personSelect.addEventListener("change", function () {
        const selectedPerson = people.find(function (person) {
            return person.id === personSelect.value;
        });

        if (!selectedPerson) {
            return;
        }

        console.log(selectedPerson);
    });

    const dateElement = document.querySelector("#todaysDate");

    if (dateElement) {
        dateElement.textContent = `Printed: ${new Date().toLocaleDateString()}`;
    }
}