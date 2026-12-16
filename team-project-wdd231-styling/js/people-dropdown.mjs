
export function populatePeopleDropdown(select, people) {
    if (!select) {
        return;
    }

    people.forEach(function (person) {
        const option = document.createElement("option");

        option.value = person.id;
        option.textContent = `${person.lastName}, ${person.firstName}`;

        select.appendChild(option);
    });
}
