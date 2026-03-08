/**
 * Portfolio - smooth scroll, mobile menu, progress bars, form
 */

(function () {
  "use strict";

  // ----- Smooth scroll for anchor links -----
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      var targetId = this.getAttribute("href");
      if (targetId === "#") return;

      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });

        var navLinks = document.querySelector(".nav-links");
        var navToggle = document.getElementById("navToggle");
        if (navLinks && navLinks.classList.contains("is-open")) {
          navLinks.classList.remove("is-open");
          if (navToggle) navToggle.classList.remove("is-open");
        }
      }
    });
  });

  // ----- Mobile menu toggle -----
  var navToggle = document.getElementById("navToggle");
  var navLinks = document.querySelector(".nav-links");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      navLinks.classList.toggle("is-open");
      navToggle.classList.toggle("is-open");
      navToggle.setAttribute(
        "aria-expanded",
        navLinks.classList.contains("is-open")
      );
    });
  }

  // ----- Footer year -----
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ----- Stat numbers: optional count-up (simple) -----
  function animateStats() {
    var statNumbers = document.querySelectorAll(".stat-number");
    statNumbers.forEach(function (el) {
      var target = parseInt(el.getAttribute("data-target"), 10) || 0;
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 50 && !el.classList.contains("counted")) {
        el.classList.add("counted");
        el.textContent = target;
      }
    });
  }

  window.addEventListener("scroll", animateStats);
  window.addEventListener("load", animateStats);

  // ----- Contact form (Formspree - emails go to your inbox) -----
  var contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var btn = document.getElementById("submitBtn");
      var statusEl = document.getElementById("formStatus");
      var action = contactForm.getAttribute("action");

      if (action.indexOf("YOUR_FORM_ID") !== -1) {
        if (statusEl) {
          statusEl.textContent = "Replace YOUR_FORM_ID in the form action (index.html) with your Formspree form ID.";
          statusEl.style.color = "#f59e0b";
        }
        return;
      }

      if (btn) {
        btn.disabled = true;
        btn.textContent = "Sending...";
      }
      if (statusEl) statusEl.textContent = "";

      var formData = new FormData(contactForm);
      fetch(action, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      })
        .then(function (response) {
          return response.json();
        })
        .then(function (data) {
          if (statusEl) {
            statusEl.style.color = "#22d3ee";
            statusEl.textContent = "Message sent! I'll get back to you soon.";
          }
          if (btn) {
            btn.textContent = "Send";
            btn.disabled = false;
          }
          contactForm.reset();
        })
        .catch(function () {
          if (statusEl) {
            statusEl.style.color = "#ef4444";
            statusEl.textContent = "Something went wrong. Please try again or email me directly.";
          }
          if (btn) {
            btn.textContent = "Send";
            btn.disabled = false;
          }
        });
    });
  }
})();
