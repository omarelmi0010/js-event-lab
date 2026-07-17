const hoverBtn = document.getElementById("hoverBtn");
const hoverMessage = document.getElementById("hoverMessage");

hoverBtn.addEventListener("mouseover", function() {
    hoverMessage.textContent = "Mouse is over the button";
});

hoverBtn.addEventListener("mouseout", function() {
    hoverMessage.textContent = "Mouse left the button";
});
const keyInput = document.getElementById("keyInput");
const keyMessage = document.getElementById("keyMessage");

keyInput.addEventListener("keyup", function(event) {
    keyMessage.textContent = "Last key pressed: " + event.key;
});
const myForm = document.getElementById("myForm");
const formMessage = document.getElementById("formMessage");

myForm.addEventListener("submit", function(event) {
    event.preventDefault();
    formMessage.textContent = "Form submitted successfully";
});
const focusInput = document.getElementById("focusInput");
const focusMessage = document.getElementById("focusMessage");

focusInput.addEventListener("focus", function() {
    focusMessage.textContent = "Input is focused";
});

focusInput.addEventListener("blur", function() {
    focusMessage.textContent = "Input lost focus";
});
const buttonContainer = document.getElementById("buttonContainer");
const delegationMessage = document.getElementById("delegationMessage");

buttonContainer.addEventListener("click", function(event) {
    if (event.target.tagName === "BUTTON") {
        delegationMessage.textContent = "You clicked: " + event.target.dataset.label;
    }
});