document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // 1. CHARGEMENT DES COMPOSANTS
    // ==========================================

    async function loadComponent(elementId, filePath) {

        const container = document.getElementById(elementId);

        if (!container) return;

        try {

            const response = await fetch(filePath);

            if (!response.ok) {
                throw new Error(`Erreur HTTP : ${response.status}`);
            }

            const html = await response.text();

            container.innerHTML = html;

        } catch (error) {

            console.error(
                `Impossible de charger ${filePath}:`,
                error
            );

        }

    }


    async function initializePage() {

        // Chargement du header et du footer
        await Promise.all([

            loadComponent(
                "header-placeholder",
                "components/header.html"
            ),

            loadComponent(
                "footer-placeholder",
                "components/footer.html"
            )

        ]);


        // Initialisation après chargement
        initializeNavigation();

        initializeHeaderScroll();

        initializeFooter();

    }


    // ==========================================
    // 2. NAVIGATION RESPONSIVE
    // ==========================================

    function initializeNavigation() {

        const menuToggle = document.getElementById("menuToggle");

        const mainNav = document.getElementById("mainNav");

        if (!menuToggle || !mainNav) return;


        function closeMenu() {

            menuToggle.classList.remove("active");

            mainNav.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute(
                "aria-label",
                "Ouvrir le menu"
            );

            document.body.classList.remove("menu-open");

        }


        menuToggle.addEventListener("click", () => {

            const isOpen = mainNav.classList.toggle("open");

            menuToggle.classList.toggle("active", isOpen);

            menuToggle.setAttribute("aria-expanded", isOpen);

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Fermer le menu" : "Ouvrir le menu"
            );

            document.body.classList.toggle("menu-open", isOpen);

        });


        // Fermeture après clic sur un lien
        mainNav.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", closeMenu);

        });


        // Fermeture avec la touche Escape
        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {
                closeMenu();
            }

        });


        // Fermer si on repasse en mode desktop
        window.addEventListener("resize", () => {

            if (window.innerWidth > 900) {
                closeMenu();
            }

        });


        // Détection automatique de la page active
        const currentPage = (
            window.location.pathname.split("/").pop() || "index.html"
        ).toLowerCase();

        mainNav.querySelectorAll(".nav-link").forEach(link => {

            const linkPage = link.getAttribute("href").toLowerCase();

            if (linkPage === currentPage) {

                link.classList.add("active");

                link.setAttribute("aria-current", "page");

            }

        });

    }


    // ==========================================
    // 3. HEADER AU SCROLL
    // ==========================================

    function initializeHeaderScroll() {

        const header = document.getElementById("siteHeader");

        if (!header) return;


        function updateHeader() {

            if (window.scrollY > 50) {

                header.classList.add("scrolled");

            } else {

                header.classList.remove("scrolled");

            }

        }


        window.addEventListener(
            "scroll",
            updateHeader,
            { passive: true }
        );

        updateHeader();

    }


    // ==========================================
    // 4. FOOTER : ANNÉE AUTOMATIQUE
    // ==========================================

    function initializeFooter() {

        const yearElement = document.getElementById("currentYear");

        if (yearElement) {

            yearElement.textContent = new Date().getFullYear();

        }

    }


    // ==========================================
    // 5. ANIMATIONS AU SCROLL
    // ==========================================

    function initializeRevealAnimations() {

        const elements = document.querySelectorAll(".reveal");

        if (!("IntersectionObserver" in window)) {

            elements.forEach(element => {
                element.classList.add("visible");
            });

            return;

        }


        const observer = new IntersectionObserver(

            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }

        );


        elements.forEach(element => {

            observer.observe(element);

        });

    }


    // ==========================================
    // INITIALISATION
    // ==========================================

    initializePage();

    initializeRevealAnimations();

});