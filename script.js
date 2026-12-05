
/* =========================================
   WELLS & CO — JAVASCRIPT
   Navigation, animations and interactions
========================================= */

document.addEventListener("DOMContentLoaded", function () {

  // MOBILE NAVIGATION

  const menu = document.getElementById("menu");
  const links = document.getElementById("navlinks");

  if (menu && links) {

    menu.addEventListener("click", function () {

      links.classList.toggle("open");

      const isOpen = links.classList.contains("open");

      menu.innerHTML = isOpen ? "&times;" : "☰";

      menu.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );

    });

    links.querySelectorAll("a").forEach(function (link) {

      link.addEventListener("click", function () {

        links.classList.remove("open");

        menu.innerHTML = "☰";

        menu.setAttribute("aria-label", "Open navigation");

      });

    });

    document.addEventListener("click", function (event) {

      if (
        !menu.contains(event.target) &&
        !links.contains(event.target)
      ) {

        links.classList.remove("open");

        menu.innerHTML = "☰";

        menu.setAttribute("aria-label", "Open navigation");

      }

    });

  }


  // AUTOMATIC FOOTER YEAR

  const year = document.getElementById("year");

  if (year) {

    year.textContent = new Date().getFullYear();

  }


  // SCROLL REVEAL ANIMATIONS

  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(

      function (entries, observerInstance) {

        entries.forEach(function (entry) {

          if (entry.isIntersecting) {

            entry.target.classList.add("show");

            observerInstance.unobserve(entry.target);

          }

        });

      },

      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
      }

    );

    revealElements.forEach(function (element) {

      observer.observe(element);

    });

  } else {

    revealElements.forEach(function (element) {

      element.classList.add("show");

    });

  }


  // NAVIGATION ACTIVE LINK

  const sections = document.querySelectorAll("main section[id]");

  const navLinks = document.querySelectorAll(".navlinks a");

  if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(

      function (entries) {

        entries.forEach(function (entry) {

          if (entry.isIntersecting) {

            navLinks.forEach(function (link) {

              link.classList.remove("active");

              if (
                link.getAttribute("href") ===
                "#" + entry.target.id
              ) {

                link.classList.add("active");

              }

            });

          }

        });

      },

      {
        threshold: 0.35
      }

    );

    sections.forEach(function (section) {

      sectionObserver.observe(section);

    });

  }


  // PRODUCT CARD INTERACTION

  const productCards = document.querySelectorAll(".product-card");

  productCards.forEach(function (card) {

    card.addEventListener("mouseenter", function () {

      card.classList.add("card-active");

    });

    card.addEventListener("mouseleave", function () {

      card.classList.remove("card-active");

    });

  });


  // SMOOTH SCROLL FOR INTERNAL LINKS

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

      const targetId = link.getAttribute("href");

      if (targetId === "#") return;

      const target = document.querySelector(targetId);

      if (target) {

        event.preventDefault();

        target.scrollIntoView({

          behavior: "smooth",
          block: "start"

        });

      }

    });

  });


  // IMAGE LOADING EFFECT

  const images = document.querySelectorAll("img");

  images.forEach(function (image) {

    if (image.complete) {

      image.classList.add("image-loaded");

    } else {

      image.addEventListener("load", function () {

        image.classList.add("image-loaded");

      });

    }

  });


  // CONSOLE BRAND MESSAGE

  console.log(
    "%c WELLS & CO ",
    "background:#7541a8;color:white;padding:12px 20px;font-size:18px;font-weight:bold;"
  );

  console.log(
    "Time, Defined. | Luxury Wristwatch Collection"
  );

});
