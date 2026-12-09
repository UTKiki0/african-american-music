/* Builds the timeline from data/content.js and reveals cards on scroll. */

(function () {
  const root = document.getElementById("timeline");
  if (!root) return;

  TIMELINE.forEach(function (group) {
    const marker = document.createElement("h2");
    marker.className = "decade-marker";
    marker.textContent = group.decade;
    root.appendChild(marker);

    group.events.forEach(function (ev) {
      const genre = GENRE_PAGES[ev.page];
      const card = document.createElement("article");
      card.className = "event";

      // Link to the genre page, or a "coming soon" label if it isn't built yet.
      const link = genre.built
        ? '<a href="' + genre.href + '">Explore ' + genre.label + ' →</a>'
        : '<span class="coming-soon">' + genre.label + ' page coming soon</span>';

      card.innerHTML =
        '<div class="year">' + ev.year + "</div>" +
        "<h3>" + ev.title + "</h3>" +
        "<p>" + ev.text + "</p>" +
        '<div class="links">' + link + "</div>";
      root.appendChild(card);
    });
  });

  // Fade cards in as they scroll into view.
  const cards = root.querySelectorAll(".event");
  if (!("IntersectionObserver" in window)) {
    cards.forEach(function (c) { c.classList.add("visible"); });
    return;
  }
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  cards.forEach(function (c) { observer.observe(c); });
})();
