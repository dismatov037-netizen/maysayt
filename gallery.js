const galleryCards = document.querySelectorAll(".gallery-card");
const filterButtons = document.querySelectorAll(".gallery-filter");

// 3D hover effect
galleryCards.forEach((card) => {
  const inner = card.querySelector(".gallery-card-inner");
  if (!inner) return;

  card.addEventListener("mousemove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const midX = rect.width / 2;
    const midY = rect.height / 2;

    const rotateX = ((y - midY) / midY) * -6; // tilt up/down
    const rotateY = ((x - midX) / midX) * 6; // tilt left/right

    inner.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(
      2
    )}deg) translateZ(8px)`;
  });

  card.addEventListener("mouseleave", () => {
    inner.style.transform = "rotateX(0deg) rotateY(0deg) translateZ(0)";
  });
});

// Filtering
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.getAttribute("data-filter");
    filterButtons.forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");

    galleryCards.forEach((card) => {
      const cat = card.getAttribute("data-category");
      if (filter === "all" || filter === cat) {
        card.classList.remove("is-hidden");
      } else {
        card.classList.add("is-hidden");
      }
    });
  });
});

