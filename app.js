// 1. Session Guard (Redirect to login page if user session is not active)
if (localStorage.getItem("isLoggedIn") !== "true") {
  window.location.replace("login.html");
}

document.addEventListener("DOMContentLoaded", () => {
  // --- PROFILE FOOTER POPOVER LOGIC BY AI ---
  const footerButton = document.getElementById("footer-button");
  const profilePopover = document.getElementById("profile-popover");
  const logoutButton = document.getElementById("popover-logout");

  if (footerButton && profilePopover) {
    // Toggle popover on footer button click
    footerButton.addEventListener("click", (e) => {
      e.stopPropagation();
      profilePopover.classList.toggle("active");
    });

    // Close popover when clicking anywhere else
    window.addEventListener("click", (e) => {
      if (!profilePopover.contains(e.target) && e.target !== footerButton) {
        profilePopover.classList.remove("active");
      }
    });
  }

  // Handle Logout Action(by AI)
  if (logoutButton) {
    logoutButton.addEventListener("click", () => {
      localStorage.removeItem("isLoggedIn");
      window.location.replace("login.html");
    });
  }

  // --- IMAGE LIGHTBOX MODAL LOGIC ---
  const lightboxModal = document.getElementById("lightbox-modal");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxClose = document.querySelector(".lightbox-close");
  const postImages = document.querySelectorAll(".posted-image-img");

  if (lightboxModal && lightboxImg) {
    // Open lightbox when clicking a post image
    postImages.forEach((img) => {
      img.addEventListener("click", (e) => {
        e.stopPropagation();
        lightboxImg.src = img.src;
        lightboxModal.classList.add("active");
        document.body.style.overflow = "hidden"; // Disable background scroll
      });
    });

    // Close function
    const closeLightbox = () => {
      lightboxModal.classList.remove("active");
      document.body.style.overflow = ""; // Re-enable scroll
      setTimeout(() => {
        lightboxImg.src = "";
      }, 300);
    };

    // Close on click of Close Button
    if (lightboxClose) {
      lightboxClose.addEventListener("click", closeLightbox);
    }

    // Close on click of Overlay (Background)
    lightboxModal.addEventListener("click", (e) => {
      if (
        e.target === lightboxModal ||
        e.target.classList.contains("lightbox-content-wrapper")
      ) {
        closeLightbox();
      }
    });

    // Close on Esc key press
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightboxModal.classList.contains("active")) {
        closeLightbox();
      }
    });
  }
});
