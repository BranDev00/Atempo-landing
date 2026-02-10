// modo oscuro
const toggleBtn = document.getElementById("theme-toggle");
const body = document.body;

toggleBtn.addEventListener("click", () => {
    body.classList.toggle("dark");
    toggleBtn.textContent = body.classList.contains("dark") ? "☀️" : "🌙";
});

// letrero
const modal = document.getElementById("modal");
const closeModal = document.getElementById("close-modal");
const openModalButtons = document.querySelectorAll(".open-modal");

// abrir letrero
openModalButtons.forEach(button => {
    button.addEventListener("click", () => {
        modal.classList.remove("hidden");
    });
});

// cerrar con botón
closeModal.addEventListener("click", () => {
    modal.classList.add("hidden");
});

// cerrar al hacer click fuera
modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.classList.add("hidden");
    }
});
