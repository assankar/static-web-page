(() => {
  const tabs = document.querySelectorAll(".view-toggle [role='tab']");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
    });
  });
})();
