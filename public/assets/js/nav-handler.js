document.addEventListener("DOMContentLoaded", () => {
  const currentPath = window.location.pathname;
  let currentPage = currentPath.split("/").pop();
  
  // If we're at root or a directory, default to index.html
  if (!currentPage || currentPage === "") {
    currentPage = "index.html";
  }

  const navLinks = document.querySelectorAll(".nav-links a, .mobile-nav-links a");

  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (!href || href === "#") return;

    // Get the filename from the href
    const linkPage = href.split("/").pop();

    if (currentPage === linkPage) {
      link.classList.add("active");
      
      // If it's a dropdown item, also highlight the parent dropdown trigger
      const dropdown = link.closest(".nav-dropdown");
      if (dropdown) {
        const trigger = dropdown.closest(".has-dropdown")?.querySelector("a");
        if (trigger) trigger.classList.add("active");
      }
    }
  });
});
