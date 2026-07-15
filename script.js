(function () {
  "use strict";

  /* ---------------------------------------------
     Scroll reveal — IntersectionObserver
  --------------------------------------------- */
  var revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry, i) {
          if (entry.isIntersecting) {
            var el = entry.target;
            var delay = Math.min(i * 40, 240);
            setTimeout(function () {
              el.classList.add("in-view");
            }, delay);
            revealObserver.unobserve(el);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    // Fallback: no IntersectionObserver support
    revealEls.forEach(function (el) {
      el.classList.add("in-view");
    });
  }

  /* ---------------------------------------------
     Accordion — dúvidas / objeções
  --------------------------------------------- */
  var triggers = document.querySelectorAll(".accordion-trigger");

  triggers.forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      var item = trigger.closest(".accordion-item");
      var isOpen = item.classList.contains("open");

      // Fecha os outros itens do mesmo acordeão
      var accordion = trigger.closest(".accordion");
      accordion.querySelectorAll(".accordion-item.open").forEach(function (openItem) {
        if (openItem !== item) {
          openItem.classList.remove("open");
          openItem.querySelector(".accordion-trigger").setAttribute("aria-expanded", "false");
        }
      });

      item.classList.toggle("open", !isOpen);
      trigger.setAttribute("aria-expanded", String(!isOpen));
    });
  });

  /* ---------------------------------------------
     Botão WhatsApp flutuante — aparece após o hero
  --------------------------------------------- */
  var waFloat = document.querySelector(".wa-float");
  var hero = document.querySelector(".hero");

  if (waFloat && hero) {
    var waObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          waFloat.classList.toggle("visible", !entry.isIntersecting);
        });
      },
      { threshold: 0 }
    );
    waObserver.observe(hero);
  } else if (waFloat) {
    waFloat.classList.add("visible");
  }

  /* ---------------------------------------------
     Header — leve sombra ao rolar
  --------------------------------------------- */
  var header = document.querySelector(".site-header");
  var lastScroll = 0;

  window.addEventListener(
    "scroll",
    function () {
      var current = window.scrollY;
      if (header) {
        header.style.boxShadow =
          current > 40 ? "0 1px 0 rgba(201,163,90,0.15)" : "none";
      }
      lastScroll = current;
    },
    { passive: true }
  );
})();