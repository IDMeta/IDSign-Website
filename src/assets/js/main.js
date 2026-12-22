// Loaded with `defer`, so the DOM is ready. Each block no-ops when its markup
// is not on the page.

// Mobile menu
(() => {
  const button = document.querySelector(".ids-burger");
  const menu = document.getElementById("ids-menu");
  if (!button || !menu) return;

  const setOpen = (open) => {
    menu.classList.toggle("open", open);
    button.setAttribute("aria-expanded", String(open));
    button.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    button.querySelector(".b-open").style.display = open ? "none" : "";
    button.querySelector(".b-close").style.display = open ? "" : "none";
  };

  button.addEventListener("click", () => setOpen(!menu.classList.contains("open")));
  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) setOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) setOpen(false);
  });
})();

// "Ordinary vs IDsign" comparison slider
(() => {
  const range = document.getElementById("compare");
  const clip = document.querySelector("[data-clip]");
  const handle = document.querySelector("[data-handle]");
  if (!range || !clip || !handle) return;

  const update = () => {
    const value = Number(range.value);
    clip.style.clipPath = `inset(0 ${value}% 0 0)`;
    handle.style.left = `${100 - value}%`;
  };

  range.addEventListener("input", update);
  update();
})();

// Monthly / annual price toggle
(() => {
  const buttons = document.querySelectorAll("[data-bill]");
  if (!buttons.length) return;

  const setAnnual = (annual) => {
    buttons.forEach((button) => {
      const active = (button.dataset.bill === "a") === annual;
      button.style.background = active ? "#0A192F" : "transparent";
      button.style.color = active ? "#FFFFFF" : "#0A192F";
      button.setAttribute("aria-pressed", String(active));
    });
    document.querySelectorAll("[data-m]").forEach((price) => {
      price.textContent = annual ? price.dataset.a : price.dataset.m;
    });
    document.querySelectorAll(".bill").forEach((label) => {
      label.textContent = annual ? "billed annually" : "billed monthly";
    });
  };

  buttons.forEach((button) => {
    button.addEventListener("click", () => setAnnual(button.dataset.bill === "a"));
  });
  setAnnual(false);
})();

// Country picker
document.querySelectorAll(".ids-region").forEach((select) => {
  select.addEventListener("change", () => {
    window.location.href = select.value;
  });
});
