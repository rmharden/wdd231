import { loadPeople } from "/people-storage.mjs";
import { loadCountries, getCountryName } from "./countries.mjs";

export async function getHeritageEstimate() {
    const people = loadPeople();

    await loadCountries();

    const countryCounts = {};

    people.forEach(function(person) {
        const countryValue = person.birthCountry?.trim() || "unknown";
        countryCounts[countryValue] = 
        countryCounts[countryValue] || 0 + 1;
    });
    
}

/* Sources: */

/*
https://www.w3schools.com/statistics/statistics_mean.php
https://www.w3schools.com/js/js_operators.asp
https://www.w3schools.com/jsref/jsref_length_array.asp
https://www.w3schools.com/js/js_arithmetic.asp
https://www.w3schools.com/jsref/prop_win_localstorage.asp
https://www.w3schools.com/js/js_arrays.asp



*/