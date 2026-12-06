"use strict";

document.addEventListener("DOMContentLoaded", () => {
    const table = document.querySelector(".comparison-table");
    const controls = document.querySelector(".comparison-controls");
    const filter = document.querySelector("#criterion-filter");
    const search = document.querySelector("#criterion-search");
    const status = document.querySelector("#criterion-status");
    const chart = document.querySelector("#criteria-chart");
    if (!table || !controls || !filter || !search || !status || !chart) return;

    // Группируем строки по заголовкам категорий.
    const groups = [];
    for (const row of table.tBodies[0].rows) {
        if (row.classList.contains("category-row")) {
            groups.push({ id: String(groups.length), title: row.textContent.trim(), header: row, rows: [] });
        } else if (groups.length) {
            groups[groups.length - 1].rows.push(row);
        }
    }
    for (const group of groups) {
        filter.add(new Option(group.title, group.id));
        const item = document.createElement("div");
        item.className = "criteria-chart-item";
        const label = document.createElement("label");
        const meter = document.createElement("progress");
        meter.id = `criteria-group-${group.id}`;
        label.htmlFor = meter.id;
        meter.max = group.rows.length;
        const count = document.createElement("span");
        item.append(label, meter, count);
        chart.append(item);
        Object.assign(group, { label, meter, count });
    }
    const total = groups.reduce((sum, group) => sum + group.rows.length, 0);

    function updateComparison() {
        const query = search.value.trim().toLocaleLowerCase("ru");
        let visible = 0;
        for (const group of groups) {
            const selected = filter.value === "all" || filter.value === group.id;
            let count = 0;
            for (const row of group.rows) {
                const matches = selected && row.textContent.toLocaleLowerCase("ru").includes(query);
                row.hidden = !matches;
                if (matches) count++;
            }
            group.header.hidden = count === 0;
            group.label.textContent = group.title;
            group.meter.value = count;
            group.count.textContent = `${count} из ${group.rows.length}`;
            visible += count;
        }
        status.textContent = visible ? `Показано критериев: ${visible} из ${total}` : "Ничего не найдено. Измените запрос или сбросьте фильтр.";
    }
    filter.addEventListener("change", updateComparison);
    search.addEventListener("input", updateComparison);
    document.querySelector("#criterion-reset").addEventListener("click", () => {
        filter.value = "all";
        search.value = "";
        updateComparison();
    });
    updateComparison();
    controls.hidden = false;
    chart.closest("section").hidden = false;

    const topButton = document.createElement("button");
    topButton.type = "button";
    topButton.className = "comparison-top";
    topButton.textContent = "↑ Наверх";
    topButton.hidden = true;
    document.body.append(topButton);
    const updateTop = () => { topButton.hidden = window.scrollY <= 500; };
    window.addEventListener("scroll", updateTop, { passive: true });
    topButton.addEventListener("click", () => window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }));
    updateTop();
});
