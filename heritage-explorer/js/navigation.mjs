export function enableNavigation() {

    function toggleMenu() {
        const x = document.getElementById("main-nav");

        if (x.className === "main-nav") {
            x.className += " responsive";
            menuToggle.setAttribute("aria-expanded", "true");
        } else {
            x.className = "main-nav";
            menuToggle.setAttribute("aria-expanded", "false");
        }
    }

    const menuToggle = document.querySelector(".menu-toggle");

    menuToggle.addEventListener("click", toggleMenu);

    document.addEventListener("keydown", function(event) {
        const x = document.getElementById("main-nav");

        if (event.key === "Escape" && x.className === "main-nav responsive") {
            x.className = "main-nav";
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.focus();
        }
    });
}


/* Sources: */

/*
https://www.w3schools.com/howto/howto_js_responsive_navbar_dropdown.asp
https://www.w3schools.com/howto/tryit.asp?filename=tryhow_js_responsive_navbar_dropdown
https://www.w3schools.com/jsref/event_onkeydown.asp
https://developer.mozilla.org/en-US/docs/Web/API/Element/keydown_event
https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/focus
https://www.w3schools.com/jsref/met_html_focus.asp
https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-expanded
https://www.w3schools.com/accessibility/accessibility_role_name_value.php
https://www.w3schools.com/html/html_accessibility_aria.asp
*/