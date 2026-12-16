import { loadPeople, sortPeople } from "./storage.js";
import { populatePeopleDropdown } from "./people-dropdown.mjs";
import { getCountryName } from "./data.js";

const dateOptions = {
    day: "numeric",
    month: "long",
    year: "numeric"
};

function formatBirthDate(person) {
    if (!person || !person.birthYear || !person.birthMonth || !person.birthDay) {
        return "Unknown";
    }

    const birthDate = new Date(
        person.birthYear,
        person.birthMonth - 1,
        person.birthDay
    );

    return birthDate.toLocaleDateString("en-GB", dateOptions);
}

function formatDate(person, dateValue) {
    if (!person || !dateValue) {
        return "Unknown";
    }

    const date = new Date(`${dateValue}T00:00:00`);

    return date.toLocaleDateString("en-GB", dateOptions);
}

const birthPlace = document.querySelector(".person-one li:nth-child(2)");

if (birthPlace) {
    birthPlace.textContent = `Birthplace: ${formatPlace(
        person1,
        person1.birthCity,
        person1.birthState,
        person1.birthCountry
    )}`;
}

function fullName(person) {
    if (!person) {
        return "Unknown";
    }

    return `${person.firstName} ${person.lastName}`;
}

export function initPedigree() {
    const personSelect = document.querySelector("#person-choice");

    if (!personSelect) {
        return;
    }

    const people = loadPeople().slice().sort(sortPeople);

    function getPerson(id) {
        return people.find(function (person) {
            return person.id === id;
        });
    }

    populatePeopleDropdown(personSelect, people);

    personSelect.addEventListener("change", function () {
        const selectedPerson = people.find(function (person) {
            return person.id === personSelect.value;
        });

        if (!selectedPerson) {
            return;
        }

        displayPedigree(selectedPerson, getPerson);
    });

    const dateElement = document.querySelector("#todaysDate");

    if (dateElement) {
        dateElement.textContent = `Printed: ${new Date().toLocaleDateString()}`;
    }
}

function displayPedigree(selectedPerson, getPerson) {
    const person1 = selectedPerson;

    const spouse = person1.spouseIds && person1.spouseIds.length > 0
        ? getPerson(person1.spouseIds[0])
        : null;

    const person2 = getPerson(person1.fatherId);
    const person3 = getPerson(person1.motherId);

    const person4 = person2 ? getPerson(person2.fatherId) : null;
    const person5 = person2 ? getPerson(person2.motherId) : null;

    const person6 = person3 ? getPerson(person3.fatherId) : null;
    const person7 = person3 ? getPerson(person3.motherId) : null;

    const person8 = person4 ? getPerson(person4.fatherId) : null;
    const person9 = person4 ? getPerson(person4.motherId) : null;

    const person10 = person5 ? getPerson(person5.fatherId) : null;
    const person11 = person5 ? getPerson(person5.motherId) : null;

    const person12 = person6 ? getPerson(person6.fatherId) : null;
    const person13 = person6 ? getPerson(person6.motherId) : null;

    const person14 = person7 ? getPerson(person7.fatherId) : null;
    const person15 = person7 ? getPerson(person7.motherId) : null;

    const personName = document.querySelector(".person-one p:first-child");

    if (personName) {
        personName.textContent = `1 ${fullName(person1)}`;
    }

    const birthDate = document.querySelector(".person-one li:nth-child(1)");

    if (birthDate) {
        birthDate.textContent = `Birth: ${formatBirthDate(person1)}`;
    }

    const birthPlace = document.querySelector(".person-one li:nth-child(2)");

    formatPlace(
        person1,
        person1.birthCity,
        person1.birthState,
        person1.birthCountry
    )

    const marriageDate = document.querySelector(".person-one li:nth-child(3)");

    if (marriageDate) {
        marriageDate.textContent = `Marriage: ${formatDate(person1, person1.marriageDate)}`;
    }
    const marriagePlace = document.querySelector(".person-one li:nth-child(4)");

    if (marriagePlace) {
        marriagePlace.textContent = `Marriage place: ${formatPlace(
            person1,
            person1.marriageCity,
            person1.marriageState,
            person1.marriageCountry
        )}`;
    }
    const deathDate = document.querySelector(".person-one li:nth-child(5)");

    if (deathDate) {
        deathDate.textContent = `Death: ${formatDate(person1, person1.deathDate)}`;
    }
    const deathPlace = document.querySelector(".person-one li:nth-child(6)");

    if (deathPlace) {
        deathPlace.textContent = `Death place: ${formatPlace(
            person1,
            person1.deathCity,
            person1.deathState,
            person1.deathCountry
        )}`;
    }
    const fatherName = document.querySelector(".person-two p:first-child");

    if (fatherName) {
        fatherName.textContent = `2 ${fullName(person2)}`;
    }
    const fatherBirthDate = document.querySelector(".person-two li:nth-child(1)");

    if (fatherBirthDate) {
        fatherBirthDate.textContent = `Birth: ${formatBirthDate(person2)}`;
    }
    const fatherBirthPlace = document.querySelector(".person-two li:nth-child(2)");

    if (fatherBirthPlace) {
        fatherBirthPlace.textContent = `Birthplace: ${formatPlace(
            person2,
            person2 ? person2.birthCity : "",
            person2 ? person2.birthState : "",
            person2 ? person2.birthCountry : ""
        )}`;
    }
}

/* Sources: */

/*
https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/slice
https://www.w3schools.com/jsref/jsref_slice_array.asp
https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/slice
https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Conditional_operator
https://www.w3schools.com/js/js_if_ternary.asp
https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date
https://www.w3schools.com/js/js_dates.asp
https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/Date
*/