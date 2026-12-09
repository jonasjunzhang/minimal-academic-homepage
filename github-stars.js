(() => {
  const cacheDuration = 60 * 60 * 1000;
  const requestTimeout = 3500;
  const compactNumber = new Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 1,
  });
  const exactNumber = new Intl.NumberFormat("en");
  const repositories = new Map();

  document.querySelectorAll('.paper-links a[href^="https://github.com/"]').forEach((link) => {
    if (link.textContent.trim() !== "Code") return;
    const path = new URL(link.href).pathname.split("/").filter(Boolean);
    if (path.length !== 2) return;
    const repository = path.join("/").replace(/\.git$/, "");
    const key = repository.toLowerCase();
    if (!repositories.has(key)) repositories.set(key, { repository, links: [] });
    repositories.get(key).links.push(link);
  });

  function showStars(links, count) {
    links.forEach((link) => {
      let badge = link.querySelector(".github-stars");
      if (!badge) {
        badge = document.createElement("span");
        badge.className = "github-stars";
        badge.setAttribute("aria-hidden", "true");

        const star = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        star.setAttribute("viewBox", "0 0 24 24");
        const outline = document.createElementNS("http://www.w3.org/2000/svg", "path");
        outline.setAttribute("d", "m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9Z");
        star.append(outline);
        badge.append(star, document.createElement("span"));
        link.append(badge);
      }

      badge.lastElementChild.textContent = compactNumber.format(count).toLowerCase();
      const project = link.closest(".publication").querySelector(".paper-name").textContent;
      link.setAttribute("aria-label", `${project}: Code on GitHub, ${exactNumber.format(count)} stars`);
      badge.title = `${exactNumber.format(count)} GitHub stars`;
    });
  }

  function readCache(key) {
    try {
      const cached = JSON.parse(localStorage.getItem(key));
      if (
        cached && Number.isSafeInteger(cached.count) && cached.count >= 0 &&
        Number.isFinite(cached.updatedAt) && cached.updatedAt > 0 &&
        cached.updatedAt <= Date.now()
      ) return cached;
    } catch {
      // Storage may be disabled or contain invalid data; Code links still work.
    }
    return null;
  }

  const pending = [];
  repositories.forEach(({ repository, links }, key) => {
    const cacheKey = `github-stars:v1:${key}`;
    const cached = readCache(cacheKey);
    if (cached) showStars(links, cached.count);
    if (!cached || Date.now() - cached.updatedAt >= cacheDuration) {
      pending.push({ repository, links, cacheKey });
    }
  });

  async function updateStars({ repository, links, cacheKey }) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), requestTimeout);
    try {
      const response = await fetch(`https://api.github.com/repos/${repository}`, {
        headers: { Accept: "application/vnd.github+json" },
        credentials: "omit",
        referrerPolicy: "no-referrer",
        signal: controller.signal,
      });
      if (!response.ok) return;
      const { stargazers_count: count } = await response.json();
      if (!Number.isSafeInteger(count) || count < 0) return;
      showStars(links, count);
      try {
        localStorage.setItem(cacheKey, JSON.stringify({ count, updatedAt: Date.now() }));
      } catch {
        // A storage failure must not discard a successfully fetched count.
      }
    } catch {
      // Keep the cached count, or the plain Code link on a first visit.
    } finally {
      clearTimeout(timeout);
    }
  }

  // Start after page assets finish loading and limit concurrent API requests.
  async function refreshStars() {
    let next = 0;
    async function worker() {
      while (next < pending.length) await updateStars(pending[next++]);
    }
    await Promise.all([worker(), worker()]);
  }

  if (pending.length) {
    if (document.readyState === "complete") refreshStars();
    else window.addEventListener("load", refreshStars, { once: true });
  }
})();
