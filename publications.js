(() => {
  const section = document.querySelector("#publications");
  const switcher = section.querySelector(".publication-switch");
  const tabs = [...switcher.querySelectorAll('[role="tab"]')];
  const topics = section.querySelector("#publications-topic");
  const years = section.querySelector("#publications-year");
  const papers = [...section.querySelectorAll(".publication")];
  const groups = [...topics.querySelectorAll("[data-topic-group]")].map(
    (element) => ({ element, papers: [...element.children] }),
  );
  const chronological = [...papers].sort(
    (a, b) => Number(a.dataset.yearOrder) - Number(b.dataset.yearOrder),
  );

  function selectView(tab) {
    const byTopic = tab.id === "view-topic";
    const scrollPosition = window.scrollY;

    if (byTopic) {
      groups.forEach((group) => group.element.append(...group.papers));
    } else {
      years.append(...chronological);
    }

    topics.hidden = !byTopic;
    years.hidden = byTopic;
    tabs.forEach((item) => {
      item.setAttribute("aria-selected", String(item === tab));
      item.tabIndex = item === tab ? 0 : -1;
    });
    window.scrollTo({ top: scrollPosition, behavior: "instant" });
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => selectView(tab));
    tab.addEventListener("keydown", (event) => {
      let next;
      if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
      if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = tabs.length - 1;
      if (next === undefined) return;

      event.preventDefault();
      selectView(tabs[next]);
      tabs[next].focus();
    });
  });

  // Keep existing publication fragment links usable, including p-MoD.
  function revealLinkedPaper() {
    const paper = papers.find((item) => `#${item.id}` === location.hash);
    if (!paper) return;
    if (paper.closest("[hidden]")) selectView(tabs[1]);
    paper.scrollIntoView();
  }

  switcher.hidden = false;
  window.addEventListener("hashchange", revealLinkedPaper);
  if (location.hash.startsWith("#publication-")) revealLinkedPaper();
})();
