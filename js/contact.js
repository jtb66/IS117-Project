/* DEVELOPER: Jamon Bailey, IS117-001, Fall 2026 */

const form = document.getElementById("contact-form");
const feedback = document.getElementById("form-feedback");

form.addEventListener("submit", function (event) {
    event.preventDefault();
    feedback.textContent = "Demo complete. No message was sent.";
});
