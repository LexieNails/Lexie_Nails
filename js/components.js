
/* ======================================
   NAILS BY LEXIE
   REUSABLE HTML COMPONENTS
====================================== */

document.addEventListener("DOMContentLoaded", async () => {

  const components = [
    {
      file: "components/header.html",
      selector: "#header-placeholder"
    },
    {
      file: "components/footer.html",
      selector: "#footer-placeholder"
    }
  ];

  try {

    // LOAD ALL COMPONENTS
    await Promise.all(
      components.map(async component => {

        const placeholder = document.querySelector(
          component.selector
        );

        if (!placeholder) return;

        const response = await fetch(component.file);

        if (!response.ok) {
          throw new Error(
            `Impossible de charger ${component.file}`
          );
        }

        const html = await response.text();

        placeholder.innerHTML = html;

      })
    );

    // SET ACTIVE NAVIGATION LINK
    setActiveNavigation();

    // NOTIFY MAIN.JS
    document.dispatchEvent(
      new CustomEvent("components:loaded")
    );

  } catch (error) {

    console.error(
      "Erreur lors du chargement des composants :",
      error
    );

  }

});


/* ======================================
   ACTIVE NAVIGATION
====================================== */

function setActiveNavigation() {

  const currentPage =
    window.location.pathname.split("/").pop() || "index.html";

  document.querySelectorAll(".nav-link").forEach(link => {

    const page = link.dataset.page;

    const isActive = page === currentPage;

    link.classList.toggle("active", isActive);

    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }

  });

}
