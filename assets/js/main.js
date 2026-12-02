// Mobile Menu Toggle
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("show");
    });
  });
}

// Project Filter (All / Web / Design)
const filterBtns = document.querySelectorAll(".filter-btn");
const workCards = document.querySelectorAll(".work-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filterValue = btn.getAttribute("data-filter");

    workCards.forEach((card) => {
      const category = card.getAttribute("data-category");
      if (filterValue === "all" || category === filterValue) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// Project Preview Modal
const modal = document.getElementById("projectModal");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalStack = document.getElementById("modalStack");
const modalDesc = document.getElementById("modalDesc");
const modalClose = document.getElementById("modalClose");

workCards.forEach((card) => {
  card.addEventListener("click", () => {
    const imgEl = card.querySelector("img");
    modalImg.src = imgEl ? imgEl.src : "";
    modalImg.alt = card.getAttribute("data-title") || "Project";
    modalTitle.textContent = card.getAttribute("data-title") || "";
    modalStack.textContent = "Tools / Stack: " + (card.getAttribute("data-stack") || "");
    modalDesc.textContent = card.getAttribute("data-desc") || "";
    modal.classList.add("open");
  });
});

if (modalClose && modal) {
  modalClose.addEventListener("click", () => {
    modal.classList.remove("open");
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("open");
    }
  });
}

// Contact Form Submission (AJAX -> PHP)
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    formStatus.textContent = "Waa la dirayaa fariinta...";
    formStatus.style.color = "#22d3ee";

    const formData = new FormData(contactForm);

    try {
      const response = await fetch(contactForm.action, {
        method: "POST",
        body: formData,
      });
      const result = await response.json();

      if (result.success) {
        formStatus.textContent = result.message;
        formStatus.style.color = "#4ade80";
        contactForm.reset();
      } else {
        formStatus.textContent = result.message || "Fariinta lama dirin.";
        formStatus.style.color = "#f43f5e";
      }
    } catch (err) {
      formStatus.textContent = "Hubi in PHP server (sida XAMPP) uu shaqaynayo.";
      formStatus.style.color = "#f43f5e";
    }
  });
}