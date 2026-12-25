const modusButton = document.querySelector(".modus");



if (localStorage.getItem("modus")==="dark"){
    document.body.classList.add ("darkmode");
    modusButton.textContent = "Day Run";
}
modusButton.addEventListener("click", function() {
    document.body.classList.toggle("darkmode");
    if (document.body.classList.contains("darkmode")) {
        modusButton.textContent = "Day Run";
        localStorage.setItem("modus", "dark");
    } else {
        modusButton.textContent = "Night Run";
        localStorage.setItem("modus", "light");

    }
});