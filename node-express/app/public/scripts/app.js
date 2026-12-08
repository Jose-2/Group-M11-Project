/*
        SIGN-UP FORM
*/
try {
    let myForm = document.querySelector('#myForm');
    let myName = document.querySelector('#name');
    let myEmail = document.querySelector('#email');
    let message = document.querySelector('#message');
    let mylastName = document.querySelector('#lastName');
    let yes = document.querySelector('#yes');
    let no = document.querySelector('#no');
    if (myForm) {
        // Handle form submission
        myForm.addEventListener('submit', (e) => {

            e.preventDefault();

            const formBody = {
                name: myName.value,
                lastName: mylastName.value,
                email: myEmail.value,
                message: message.value,
                yes: yes.value,
                no: no.value
            };


            const requestHeaders = {
                "Content-Type": "application/json"
            };
            // Send the form information to the server
            fetch('/contact', {
                method: 'POST',
                headers: requestHeaders,
                body: JSON.stringify(formBody)
            })
                .then(response => {
                    //Checks whether the form submissions was successful
                    if (!response.ok) {
                        throw new Error('Form submission failed');
                    }
                    return response.json();
                })
                .then(data => {
                    //Redirects the user to an EJS file to confirm success of form
                    window.location.href = data.redirect;
                })
                .catch(error => {
                    console.error('Error submitting form:', error);
                });


        });
    }

} catch (err) {
    console.log(err.name);
}
const goalButton = document.getElementById("goalButton");

const settingsButton = document.getElementById("settingsButton");
const accessibilityPanel = document.getElementById("accessibilityPanel");

settingsButton.addEventListener("click", function () {

    accessibilityPanel.hidden = !accessibilityPanel.hidden;

    settingsButton.setAttribute(
        "aria-expanded",
        !accessibilityPanel.hidden
    );

});

/*
        ACCESSIBILITY SETTINGS
*/

// Each details particular functions within settings
let increaseText = document.getElementById("increaseText");
let decreaseText = document.getElementById("decreaseText");
let darkMode = document.getElementById("darkMode");
let highContrast = document.getElementById("highContrast");
let reset = document.getElementById("reset");
let textSize = 16;

increaseText.addEventListener("click", () => {
    changeTextSize("increase");
});

decreaseText.addEventListener("click", () => {
    changeTextSize("decrease");
});

darkMode.addEventListener("click", () => {
    changeColour("dark");
});

highContrast.addEventListener("click", () => {
    changeColour("contrast");
});

reset.addEventListener("click", () => {
    resetSettings();
});

//action is determined by which button is pressed
function changeTextSize(action) {

    if (action === "increase") {
        textSize += 2;
    }

    if (action === "decrease" && textSize > 10) {
        textSize -= 2;
    }

    document.documentElement.style.fontSize = textSize + "px";
}

function changeColour(mode) {

    if (mode === "contrast") {
        document.body.classList.add("high-contrast");
    }

    if (mode === "dark") {
        document.body.classList.add("dark-mode");
    }
}

function resetSettings() {
    textSize = 16;
    document.documentElement.style.fontSize = "16px";
    document.body.classList.remove("dark-mode", "high-contrast");
}

/*
        MOBILE NAVIGATION
*/

document.addEventListener("DOMContentLoaded", function () {
    const icon = document.getElementById("icon");
    const navList = document.querySelector("nav ul");

    if (icon && navList) {
        // Toggle the mobile navigation menu
        icon.addEventListener("click", function () {
            navList.classList.toggle("shownav");
        });
    }
});