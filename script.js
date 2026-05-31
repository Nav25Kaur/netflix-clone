function toggleFAQ(button) {
    button.parentElement.classList.toggle("active");
}

const buttons = document.querySelectorAll(".getStarted");
const emails = document.querySelectorAll(".email");

buttons.forEach((button, index) => {
    button.addEventListener("click", () => {
        emails[index].focus();
    });
});