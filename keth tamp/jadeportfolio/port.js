
const cards = document.querySelectorAll(".card");

const modal = document.getElementById("modal");
const modalImage = document.getElementById("mImg");
const modalTitle = document.getElementById("mTitle");
const modalDescription = document.getElementById("mDesc");
const closeBtn = document.getElementById("closeBtn");

// Open image modal
cards.forEach(card => {
  card.addEventListener("click", () => {

    const image = card.querySelector("img");

    modalImage.src = image ? image.src : "";
    modalImage.alt = image ? image.alt : "";

    modalTitle.textContent =
      card.dataset.title || "Portfolio Item";

    modalDescription.textContent =
      card.dataset.desc || "";

    modal.classList.add("show");
    document.body.style.overflow = "hidden";
  });
});

// Close modal button
function closeModal() {
  modal.classList.remove("show");
  document.body.style.overflow = "auto";
}

closeBtn.addEventListener("click", closeModal);

// Close when clicking outside
modal.addEventListener("click", event => {
  if (event.target === modal) {
    closeModal();
  }
});

// Close using ESC key
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeModal();
  }
});

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", event => {
    const target = document.querySelector(link.getAttribute("href"));

    if (target) {
      event.preventDefault();
      target.scrollIntoView({
        behavior: "smooth"
      });
    }
  });
});
