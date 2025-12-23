const cards = document.querySelectorAll(".card");

/* Scroll animation using IntersectionObserver */
const observer = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            } else {
                entry.target.classList.remove("show");
            }
        });
    },
    { threshold: 0.6 }
);

cards.forEach(card => observer.observe(card));

/* Heart click animation */
document.querySelectorAll(".heart").forEach(heart => {
    heart.addEventListener("click", () => {
        heart.textContent = "💖";
        setTimeout(() => heart.textContent = "❤️", 500);
    });
});

/* CARD CLICK → MODAL VIEW */
cards.forEach(card => {
    card.addEventListener("click", (e) => {
        if(e.target.classList.contains("heart")) return;

        const img = card.querySelector("img");
        const modal = document.getElementById("modal");
        const modalImg = document.getElementById("modalImg");

        modal.style.display = "flex";
        modalImg.src = img.src;
    });
});

/* CLOSE MODAL */
function closeModal() {
    const modal = document.getElementById("modal");
    modal.style.display = "none";
}
