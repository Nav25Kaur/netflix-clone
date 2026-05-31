const getHelp = document.querySelector(".get-help");
const helpContent = document.querySelector(".help-content");

getHelp.addEventListener("click", () => {
    helpContent.classList.toggle("show");

    if (helpContent.classList.contains("show")) {
        getHelp.innerHTML = "Get Help ▲";
    }
    else {
        getHelp.innerHTML = "Get Help ▼";
    }
});