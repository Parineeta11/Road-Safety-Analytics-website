/* Road Safety Analytics — vanilla JavaScript interactions */
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  // Highlight the current page in the shared navigation.
  document.querySelectorAll(".navlinks a").forEach((link) => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });

  // Mobile navigation menu.
  const menuButton = document.querySelector(".hamb");
  const navigation = document.querySelector(".navlinks");
  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });
    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navigation.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Dark/light theme toggle. The preference is stored only in this browser.
  const themeButton = document.querySelector(".theme");
  const savedTheme = localStorage.getItem("rsa-theme");
  if (savedTheme === "dark") document.body.classList.add("dark");
  if (themeButton) {
    themeButton.setAttribute("aria-pressed", String(document.body.classList.contains("dark")));
    themeButton.addEventListener("click", () => {
      const isDark = document.body.classList.toggle("dark");
      localStorage.setItem("rsa-theme", isDark ? "dark" : "light");
      themeButton.setAttribute("aria-pressed", String(isDark));
    });
  }

  // Live search for the sample accident table.
  const searchInput = document.querySelector("#sampleSearch");
  const sampleTable = document.querySelector("#sampleTable");
  if (searchInput && sampleTable) {
    searchInput.addEventListener("input", () => {
      const query = searchInput.value.trim().toLowerCase();
      sampleTable.querySelectorAll("tbody tr").forEach((row) => {
        row.hidden = !row.textContent.toLowerCase().includes(query);
      });
    });
  }

  // Show/hide SQL query outputs.
  document.querySelectorAll(".toggle").forEach((button) => {
    const output = button.nextElementSibling;
    if (!output) return;
    button.setAttribute("aria-expanded", String(!output.hidden));
    button.addEventListener("click", () => {
      output.hidden = !output.hidden;
      button.setAttribute("aria-expanded", String(!output.hidden));
      const label = button.querySelector("span");
      if (label) label.textContent = output.hidden ? "+" : "−";
    });
  });

  // Copy SQL statements to the clipboard.
  document.querySelectorAll(".copy").forEach((button) => {
    button.addEventListener("click", async () => {
      const sql = button.dataset.copy || "";
      const originalLabel = button.textContent;
      try {
        await navigator.clipboard.writeText(sql);
        button.textContent = "Copied!";
      } catch (error) {
        button.textContent = "Copy unavailable";
      }
      window.setTimeout(() => { button.textContent = originalLabel; }, 1400);
    });
  });

  // Accessible chart lightbox.
  if (document.querySelector(".chart")) {
    const modal = document.createElement("div");
    modal.className = "modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "Expanded EDA chart");
    modal.innerHTML = '<button type="button" aria-label="Close chart">×</button><img alt="Expanded EDA chart">';
    document.body.appendChild(modal);
    const modalImage = modal.querySelector("img");
    const closeButton = modal.querySelector("button");

    document.querySelectorAll(".chartimg").forEach((chart) => {
      chart.setAttribute("role", "button");
      chart.setAttribute("tabindex", "0");
      chart.setAttribute("aria-label", "Enlarge chart");
      const openChart = () => {
        const sourceImage = chart.querySelector("img");
        if (!sourceImage) return;
        modalImage.src = sourceImage.src;
        modalImage.alt = sourceImage.alt;
        modal.classList.add("show");
        closeButton.focus();
      };
      chart.addEventListener("click", openChart);
      chart.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openChart();
        }
      });
    });

    const closeModal = () => modal.classList.remove("show");
    closeButton.addEventListener("click", closeModal);
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeModal();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeModal();
    });
  }
});
