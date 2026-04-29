document.addEventListener("DOMContentLoaded", () => {

    const btnTop = document.getElementById("btnTop");
    const btnDown = document.getElementById("btnDown");
    const btnAlert = document.getElementById("btnAlert");

    // Mostrar u ocultar botones al hacer scroll
    window.addEventListener("scroll", () => {
        if (window.scrollY > 200) {
            btnTop.style.display = "block";
            btnDown.style.display = "block";
        } else {
            btnTop.style.display = "none";
            btnDown.style.display = "none";
        }
    });

    // Ir arriba
    btnTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    // Ir abajo
    btnDown.addEventListener("click", () => {
        window.scrollTo({
            top: document.body.scrollHeight,
            behavior: "smooth"
        });
    });

    // Mensaje
    btnAlert.addEventListener("click", () => {
        alert("🚀 Bienvenido a mi página web");
    });

});