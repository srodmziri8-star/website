const loginForm = document.getElementById("loginForm");
const loginPage = document.getElementById("loginPage");
const mainPage = document.getElementById("mainPage");
const logoutBtn = document.getElementById("logout");

loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // hide login
    loginPage.classList.add("hide");

    // show main page
    setTimeout(() => {
        mainPage.classList.add("show");
    }, 500);
});

logoutBtn.addEventListener("click", () => {
    mainPage.classList.remove("show");

    setTimeout(() => {
        loginPage.classList.remove("hide");
    }, 400);
});


loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // hide login
    loginBox.style.opacity = "0";
    loginBox.style.transform = "scale(0.85)";
    loginBox.style.pointerEvents = "none";

    // show main page
    setTimeout(() => {
        mainPage.classList.add("show");
    }, 600);
});

logout.addEventListener("click", () => {
    mainPage.classList.remove("show");

    setTimeout(() => {
        loginBox.style.opacity = "1";
        loginBox.style.transform = "scale(1)";
        loginBox.style.pointerEvents = "auto";
    }, 600);
});



loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    loginBox.style.opacity = "0";
    loginBox.style.pointerEvents = "none";

    setTimeout(() => {
        mainPage.classList.add("show");
    }, 400);
});