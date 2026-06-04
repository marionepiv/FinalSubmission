
/*CONTACT*/
const form = document.getElementById("contact-form");
const confirmation = document.getElementById("confirmation");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    confirmation.textContent = "Message sent !";

    form.reset();
});