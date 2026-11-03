// Confirmación de carga del script en consola
console.log("Shop&Radio: main.js cargado correctamente.");

document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Control de la Radio Flotante
    let isPlaying = false;
    const playBtn = document.querySelector(".play-btn");

    window.togglePlay = function() {
        isPlaying = !isPlaying;
        if (playBtn) {
            if (isPlaying) {
                playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
                console.log("Radio: Reproduciendo Good Days - SZA");
            } else {
                playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
                console.log("Radio: Pausada");
            }
        }
    };

    // 2. Mostrar / Ocultar contraseña en Login
    const eyeIcon = document.querySelector(".eye-icon");
    if (eyeIcon) {
        eyeIcon.addEventListener("click", () => {
            const passwordInput = eyeIcon.previousElementSibling;
            if (passwordInput && passwordInput.type === "password") {
                passwordInput.type = "text";
                eyeIcon.classList.remove("fa-eye");
                eyeIcon.classList.add("fa-eye-slash");
            } else if (passwordInput) {
                passwordInput.type = "password";
                eyeIcon.classList.remove("fa-eye-slash");
                eyeIcon.classList.add("fa-eye");
            }
        });
    }

    // 3. Interacción con los productos de la Tienda
    const productCards = document.querySelectorAll(".card-item");
    productCards.forEach((card) => {
        card.addEventListener("click", () => {
            const title = card.querySelector("h5") ? card.querySelector("h5").textContent : "Producto";
            const price = card.querySelector(".price") ? card.querySelector(".price").textContent : "";
            alert(`Has seleccionado: ${title} (${price})`);
        });
    });

    // 4. Filtro rápido en la barra de búsqueda
    const searchInput = document.querySelector(".search-bar input");
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            const query = e.target.value.toLowerCase();
            productCards.forEach((card) => {
                const title = card.querySelector("h5").textContent.toLowerCase();
                if (title.includes(query)) {
                    card.style.display = "block";
                } else {
                    card.style.display = "none";
                }
            });
        });
    }

});