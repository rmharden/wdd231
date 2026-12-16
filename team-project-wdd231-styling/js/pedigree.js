import { loadPeople, sortPeople } from "./storage.js";
import { populatePeopleDropdown } from "./people-dropdown.mjs";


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

        /*displayPedigree(selectedPerson, getPerson);*/
        console.log(selectedPerson);
    });

    const dateElement = document.querySelector("#todaysDate");

    if (dateElement) {
        dateElement.textContent = `Printed: ${new Date().toLocaleDateString()}`;
    }
}

/*import { getCountryName } from "./data.js";*/

/*const dateOptions = {
    day: "numeric",
    month: "long",
    year: "numeric"
};


function formatBirthDate(person) {
    if (!person || !person.birthYear) {
        return "Unknown";
    }

    if (!person.birthMonth) {
        return person.birthYear;
    }

    const birthDate = new Date(
        person.birthYear,
        person.birthMonth - 1,
        person.birthDay || 1
    );

    if (!person.birthDay) {
        return birthDate.toLocaleDateString("en-GB", {
            month: "long",
            year: "numeric"
        });
    }

    return birthDate.toLocaleDateString("en-GB", dateOptions);
}

function formatDate(dateValue) {
    if (!dateValue) {
        return "Unknown";
    }

    const date = new Date(`${dateValue}T00:00:00`);

    return date.toLocaleDateString("en-GB", dateOptions);
}

function fullName(person) {
    if (!person) {
        return "Unknown";
    }

    let name = "";

    if (person.firstName) {
        name = person.firstName;
    }

    if (person.lastName) {
        if (name) {
            name += " ";
        }

        name += person.lastName;
    }

    if (!name) {
        return "Unknown";
    }

    return name;
}

function formatPlace(city, state, countryValue) {
    let place = "";

    if (city) {
        place = city;
    }

    if (state) {
        if (place) {
            place += ", ";
        }

        place += state;
    }

    if (countryValue) {
        const country = getCountryName(countryValue);

        if (country && country !== "Unknown") {
            if (place) {
                place += ", ";
            }

            place += country;
        }
    }

    if (!place) {
        return "Unknown";
    }

    return place;
}*/

/*function displayPedigree(selectedPerson, getPerson) {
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

}*/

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