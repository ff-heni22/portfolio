(() => {
    "use strict";
    const group = document.querySelector(".project-filters");
    const cards = [...document.querySelectorAll("[data-category]")];
    const status = document.querySelector("#filter-status");
    const grid = document.querySelector("#liste-projets");

    // Without JavaScript, all projects remain visible and the filters remain hidden.
    if (group && status && grid && cards.length) {
        group.hidden = false;
        const buttons = [...group.querySelectorAll("[data-filter]")];
        buttons.forEach(button => {
            button.addEventListener("click", () => {
                const category = button.dataset.filter;
                grid.dataset.filter = category;
                buttons.forEach(item => {
                    item.setAttribute("aria-pressed", String(item === button));
                });
                let visible = 0;
                cards.forEach(card => {
                    const matches = category === "all" || card.dataset.category === category;
                    card.hidden = !matches;
                    if (matches) visible++;
                });
                status.textContent = visible + (visible === 1 ? " projet affiché" : " projets affichés");
            });
        });
    }
    const year = document.querySelector("#annee");
    if (year) year.textContent = String(new Date().getFullYear());
})();
