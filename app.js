"use strict";

const cities = { ...catalog, ...additionalCities };
const destinations = { ...publishedCountries, ...regions, ...cities };
const originalBooks = Object.entries(destinations).flatMap(([place, destination]) =>
  destination.books.map(([title, author, topic, region, summary, url, color, savedId], index) =>
    ({ id: savedId ?? `${place}-${index}`, place, title, author, topic, region, summary, url, color, language: "en", languages: ["en"], alsoFor: [] }))
);
const editionColors = { Culture: "green", History: "rust", Fiction: "gold", Poetry: "gold" };
const books = [...originalBooks, ...multilingualEditions.map(
  ([place, id, language, title, author, topic, region, summary, url, alsoFor = [], secondLanguage]) =>
    ({ id, place, title, author, topic, region, summary, url, language,
      languages: secondLanguage ? [language, secondLanguage] : [language], alsoFor, color: editionColors[topic] })
)];

// Keep the original storage key so existing reading lists carry over.
const storageKey = "booked-away-reading-list";
function readSavedBooks() {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) || "[]");
    return new Set(Array.isArray(stored) ? stored.filter(id => books.some(book => book.id === id)) : []);
  } catch {
    return new Set();
  }
}

const saved = readSavedBooks();
let currentPlace = "jaipur";
let currentFilter = "All";
let currentLanguage = "all";
let directoryType = "state";
const pageSize = 12;
let visibleBooks = pageSize;
const find = selector => document.querySelector(selector);
const results = find("#books");
const input = find("#destination-input");
const heading = find("#result-title");
const filters = find("#filters");
const languageSelect = find("#book-language");
const shelf = find("#shelf");

function booksFor(place) {
  if (!place) return [];
  const country = publishedCountries[place];
  const region = regions[place];
  return books.filter(book =>
    book.place === place || book.alsoFor.includes(place) ||
    (country && destinations[book.place].country === country.name) ||
    (region && cities[book.place]?.state === region.name && cities[book.place].country === region.country)
  );
}

function updateLibrarySearch(destination) {
  const link = find("#library-link");
  find("#library-search").hidden = !destination;
  if (!destination) return;
  const name = destination.city ?? destination.name;
  const language = editionLanguages[currentLanguage];
  const query = `"${name}"${language ? ` language:${language.catalogCode}` : ""}`;
  link.href = `https://openlibrary.org/search?q=${encodeURIComponent(query)}`;
  link.textContent = language
    ? `Search Open Library for more ${language.label} editions ↗`
    : "Search Open Library for more editions ↗";
}

function hasRegionalLanguage(book) {
  return book.languages.some(language => language !== "en" && language !== "hi");
}

function bookLanguageLabel(book) {
  return book.languages.map(language => editionLanguages[language].label).join(" / ");
}

function editionSummary(availableBooks) {
  if (!availableBooks.length) return "";
  const english = availableBooks.filter(book => book.languages.includes("en")).length;
  const hindi = availableBooks.filter(book => book.languages.includes("hi")).length;
  const regional = availableBooks.filter(hasRegionalLanguage).length;
  const bilingual = availableBooks.some(book => book.languages.length > 1);
  const breakdown = [
    english && `${english} English`,
    hindi && `${hindi} Hindi`,
    regional && `${regional} regional-language`
  ].filter(Boolean).join(" · ");
  if (bilingual) return `${breakdown} editions, including bilingual books`;
  return breakdown + (availableBooks.length === 1 ? " edition" : " editions");
}

function renderRelatedPlaces(place) {
  const region = regions[place];
  const city = cities[place];
  const related = region
    ? cityEntries.filter(([, entry]) => entry.state === region.name && entry.city !== region.name)
    : regionEntries.filter(([, entry]) => entry.name === city?.state && entry.name !== city.city);
  const group = find("#related-places");
  group.hidden = related.length === 0;
  group.innerHTML = related.map(([key, entry]) =>
    `<button type="button" data-place="${key}">${entry.city ?? entry.name} <span aria-hidden="true">↗</span></button>`
  ).join("");
}

function bookSource(book) {
  const url = new URL(book.url);
  if (url.protocol !== "https:" || url.username || url.password ||
      /\.pdf\b|\/downloads?\b/i.test(url.href)) {
    return new URL("https://openlibrary.org/search?q=" + encodeURIComponent(book.title + " " + book.author));
  }
  return url;
}

function sourceLink(book) {
  const url = bookSource(book);
  const host = url.hostname.replace(/^www\./, "");
  const label = host === "openlibrary.org" ? "Search Open Library" : host;
  return '<a href="' + url.href.replaceAll("&", "&amp;") +
    '" target="_blank" rel="noopener noreferrer" class="source-link">' + label + ' ↗</a>';
}

function bookCard(book) {
  return `<article class="book-card">
    <div class="book-art backdrop-${book.color}" aria-hidden="true">
      <div class="cover cover-${book.color}">
        <span class="cover-title" lang="${book.language}">${book.title}</span>
        <span class="cover-decoration"></span>
        <span class="cover-author">${book.author}</span>
      </div>
    </div>
    <div class="book-copy">
      <div class="book-meta"><span>${book.topic}</span><span>${book.region}</span></div>
      <h3 lang="${book.language}">${book.title}</h3>
      <p class="author">${book.author}</p>
      <p class="book-language">${bookLanguageLabel(book)}</p>
      <p class="summary">${book.summary}</p>
      <div class="book-actions">
        ${sourceLink(book)}
        <button type="button" class="save" data-save="${book.id}" aria-pressed="${saved.has(book.id)}" aria-label="${saved.has(book.id) ? "Remove" : "Save"} ${book.title} ${saved.has(book.id) ? "from" : "to"} your reading list"><span aria-hidden="true">${saved.has(book.id) ? "✓" : "+"}</span></button>
      </div>
    </div>
  </article>`;
}

function renderResults() {
  find("#saved-count").textContent = saved.size;
  const destination = destinations[currentPlace];
  const placeBooks = booksFor(currentPlace);
  const matches = placeBooks.filter(book => {
    const matchesLanguage = currentLanguage === "all" || book.languages.includes(currentLanguage) ||
      (currentLanguage === "regional" && hasRegionalLanguage(book));
    return matchesLanguage && (currentFilter === "All" || book.topic === currentFilter);
  });
  updateLibrarySearch(destination);
  find("#edition-summary").textContent = editionSummary(placeBooks);
  renderRelatedPlaces(currentPlace);
  const hasMore = matches.length > visibleBooks;
  find("#more-results").hidden = !hasMore;
  find("#result-count").textContent = `Showing ${Math.min(matches.length, visibleBooks)} of ${matches.length} books`;
  filters.hidden = !destination;
  filters.querySelectorAll("button").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.filter === currentFilter)));
  if (!destination) {
    heading.textContent = "This destination is outside the collection";
    find("#result-description").textContent = "Try an Indian state or union territory, browse the directory, or search for India to see all books.";
    results.innerHTML = '<p class="empty"><a href="#destinations">Browse available destinations ↓</a></p>';
    find("#result-status").textContent = "No destination match.";
    return;
  }
  const name = destination.city ?? destination.name;
  heading.textContent = destination.city ? `Read your way to ${name}` : `Books for exploring ${name}`;
  find("#result-description").textContent = destination.intro ?? (destination.city
    ? `Reading for a trip to ${name}, ${destination.state}.`
    : `Books about ${name} and places within it.`);
  results.innerHTML = matches.length
    ? matches.slice(0, visibleBooks).map(bookCard).join("")
    : '<p class="empty">This shelf has no books with the selected language and topic. <button type="button" data-reset-filters>Clear filters</button></p>';
  find("#result-status").textContent = `${matches.length} ${matches.length === 1 ? "edition" : "editions"} for ${name}.${hasMore ? ` Showing the first ${visibleBooks}.` : ""}`;
}

function renderShelf() {
  const items = books.filter(book => saved.has(book.id));
  find("#shelf-items").innerHTML = items.length
    ? `<ul class="saved-books">${items.map(book => `<li><div><strong lang="${book.language}">${book.title}</strong><p>${book.author} · ${book.region} · ${bookLanguageLabel(book)}</p>${sourceLink(book)}</div><button type="button" data-save="${book.id}" aria-label="Remove ${book.title} from your reading list">Remove</button></li>`).join("")}</ul>`
    : '<p class="empty-shelf">Save a book with the + button and it will appear here.</p>';
}

function selectPlace(place, label) {
  currentPlace = place;
  currentFilter = "All";
  visibleBooks = pageSize;
  input.value = label;
  renderResults();
  heading.focus({preventScroll: true});
  find("#recommendations").scrollIntoView({block: "start"});
}

function normalize(value) {
  return value.toLowerCase().normalize("NFD").replace(/([a-z])[\u0300-\u036f]+/g, "$1")
    .normalize("NFC").replaceAll("&", " and ").replace(/[^\p{L}\p{M}\s]/gu, " ").replace(/\s+/g, " ").trim();
}

const countries = Object.entries(publishedCountries);
const countryNames = new Set(countries.map(([, country]) => country.name));
const regionEntries = Object.entries(regions).filter(([, place]) => countryNames.has(place.country));
const cityEntries = Object.entries(cities).filter(([, place]) => countryNames.has(place.country));
const aliases = new Map(countries.map(([key, country]) => [normalize(country.name), key]));
for (const [key, place] of [...regionEntries, ...cityEntries]) {
  const hindiName = hindiDestinations[key];
  for (const name of [place.city ?? place.name, ...(place.aliases ?? []), ...(hindiName ? [hindiName] : [])]) {
    const qualified = [name, `${name} ${place.country}`];
    if (place.state) qualified.push(`${name} ${place.state}`, `${name} ${place.state} ${place.country}`);
    for (const label of qualified) {
      aliases.set(normalize(label), key);
    }
  }
}
aliases.set("भारत", "india");

const suggestions = new Set([...countryNames, ...regionEntries.map(([, place]) => place.name), ...cityEntries.map(([, place]) => place.city)]);
find("#supported-places").innerHTML = [...suggestions].map(place => `<option value="${place}"></option>`).join("");

function renderDirectory() {
  const entries = directoryType === "city" ? cityEntries : regionEntries.filter(([, region]) => region.type === directoryType);
  const sorted = [...entries].sort(([, left], [, right]) => (left.city ?? left.name).localeCompare(right.city ?? right.name));
  find("#place-grid").innerHTML = sorted.map(([key, place]) => {
    const count = booksFor(key).length;
    const bookCount = `${count} ${count === 1 ? "edition" : "editions"}`;
    return `<button type="button" class="destination-link" data-place="${key}">
      <span><strong>${place.city ?? place.name}</strong><small>${place.state ? `${place.state} · ` : ""}${bookCount}</small></span>
      <span aria-hidden="true">↗</span>
    </button>`;
  }).join("");
  find("#directory-filters").querySelectorAll("button").forEach(button =>
    button.setAttribute("aria-pressed", String(button.dataset.directory === directoryType))
  );
}

const indiaBooks = booksFor("india");
const indiaLanguages = new Set(indiaBooks.flatMap(book => book.languages));
find("#directory-coverage").textContent = `${indiaBooks.length} editions in ${indiaLanguages.size} languages across 28 states, 8 union territories, and ${cityEntries.length} cities and towns.`;

const regionalOptions = [...indiaLanguages].filter(code => code !== "en" && code !== "hi")
  .sort((left, right) => editionLanguages[left].label.localeCompare(editionLanguages[right].label))
  .map(code => `<option value="${code}">${editionLanguages[code].label}</option>`).join("");
languageSelect.innerHTML = '<option value="all">All languages</option><option value="en">English</option><option value="hi">Hindi · हिन्दी</option><option value="regional">All regional languages</option>' +
  `<optgroup label="Regional editions">${regionalOptions}</optgroup>`;
languageSelect.addEventListener("change", () => {
  currentLanguage = languageSelect.value;
  visibleBooks = pageSize;
  renderResults();
});

find("#more-books").addEventListener("click", () => {
  const previousLimit = visibleBooks;
  visibleBooks += pageSize;
  renderResults();
  results.children[previousLimit]?.querySelector("a").focus();
});

find("#destination-form").addEventListener("submit", event => {
  event.preventDefault();
  const query = input.value.trim();
  selectPlace(aliases.get(normalize(query)) ?? null, query);
});

find("#open-shelf").addEventListener("click", () => {
  renderShelf();
  shelf.showModal();
});

document.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  const { place, filter, save, directory } = button.dataset;
  if (place) selectPlace(place, destinations[place].city ?? destinations[place].name);
  if (directory) {
    directoryType = directory;
    renderDirectory();
  }
  if (filter) {
    currentFilter = filter;
    visibleBooks = pageSize;
    renderResults();
    filters.querySelector(`[data-filter="${filter}"]`).focus({preventScroll: true});
  }
  if (Object.hasOwn(button.dataset, "resetFilters")) {
    currentFilter = "All";
    currentLanguage = "all";
    languageSelect.value = currentLanguage;
    visibleBooks = pageSize;
    renderResults();
    languageSelect.focus({preventScroll: true});
  }
  if (save) {
    if (saved.has(save)) saved.delete(save);
    else saved.add(save);
    try {
      localStorage.setItem(storageKey, JSON.stringify([...saved]));
    } catch {
      // The reading list remains available for this session if storage is disabled.
    }
    renderResults();
    if (shelf.open) {
      renderShelf();
      (find("#shelf-items [data-save]") || find(".close-button")).focus();
    } else {
      find(`#books [data-save="${save}"]`)?.focus({preventScroll: true});
    }
    const book = books.find(item => item.id === save);
    find("#result-status").textContent = saved.has(save) ? `Saved ${book.title}.` : `Removed ${book.title}.`;
  }
});

renderDirectory();
renderResults();
