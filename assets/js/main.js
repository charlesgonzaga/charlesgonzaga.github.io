document.addEventListener("DOMContentLoaded", () => {
    document.documentElement.classList.add("js");

    const menuToggle = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".main-nav");

    menuToggle?.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("is-open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navigation?.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navigation.classList.remove("is-open");
            menuToggle?.setAttribute("aria-expanded", "false");
        });
    });

    const navigationLinks = Array.from(navigation?.querySelectorAll('a[href^="#"]') ?? []);
    const navigationSections = navigationLinks
        .map((link) => ({
            link,
            section: document.querySelector(link.getAttribute("href"))
        }))
        .filter((item) => item.section);

    function updateActiveNavigation() {
        const header = document.querySelector(".topbar");
        const activationOffset = (header?.getBoundingClientRect().height ?? 0) + 24;
        let activeLink = null;

        navigationSections.forEach(({ link, section }) => {
            if (section.getBoundingClientRect().top <= activationOffset) {
                activeLink = link;
            }
        });

        const isAtPageBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
        if (isAtPageBottom) {
            activeLink = navigationLinks[navigationLinks.length - 1] ?? null;
        }

        navigationLinks.forEach((link) => {
            if (link === activeLink) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    }

    let navigationFrame = 0;
    function scheduleNavigationUpdate() {
        if (navigationFrame) {
            return;
        }

        navigationFrame = window.requestAnimationFrame(() => {
            navigationFrame = 0;
            updateActiveNavigation();
        });
    }

    window.addEventListener("scroll", scheduleNavigationUpdate, { passive: true });
    window.addEventListener("resize", scheduleNavigationUpdate);
    updateActiveNavigation();

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries, revealObserver) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: "0px 0px -40px"
        });

        revealElements.forEach((element) => observer.observe(element));
    } else {
        revealElements.forEach((element) => element.classList.add("is-visible"));
    }
});
