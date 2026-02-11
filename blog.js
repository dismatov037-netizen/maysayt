const BLOG_POSTS = [
  {
    id: "focus-design",
    title: "Дизайн, который не отвлекает от сути",
    tags: ["ui", "css"],
    category: "css",
    readingTime: "6 мин",
    excerpt:
      "Как выстроить иерархию, расставить акценты и убрать лишний визуальный шум в интерфейсе.",
  },
  {
    id: "modern-css",
    title: "Современный CSS без тяжёлых фреймворков",
    tags: ["css", "layout"],
    category: "css",
    readingTime: "8 мин",
    excerpt:
      "Container‑queries, fluid‑типографика, гриды и кастомные свойства как основа современных интерфейсов.",
  },
  {
    id: "vanilla-js",
    title: "Почему чистый JavaScript всё ещё силён",
    tags: ["javascript", "architecture"],
    category: "js",
    readingTime: "7 мин",
    excerpt:
      "Где ванильный JS побеждает фреймворки и как писать код, который легко поддерживать.",
  },
  {
    id: "html-semantics",
    title: "Семантический HTML как фундамент фронтенда",
    tags: ["html", "accessibility"],
    category: "html",
    readingTime: "5 мин",
    excerpt:
      "Почему правильные теги важнее, чем кажется, и как семантика упрощает разработку и поддержку.",
  },
  {
    id: "junior-to-middle",
    title: "Путь от джуна к мидлу без хаоса в голове",
    tags: ["career", "growth"],
    category: "career",
    readingTime: "9 мин",
    excerpt:
      "Как планировать развитие, на что делать упор и какие проекты действительно помогают расти.",
  },
];

const FAVORITES_KEY = "id_dev_blog_favorites";
const THEME_KEY = "id_dev_blog_theme";

function loadFavorites() {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveFavorites(ids) {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(ids));
  } catch {
    // ignore
  }
}

function loadTheme() {
  try {
    const raw = localStorage.getItem(THEME_KEY);
    return raw === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // ignore
  }
}

const postsContainer = document.getElementById("blog-posts");
const searchInput = document.getElementById("blog-search-input");
const filterButtons = document.querySelectorAll(".blog-filter");
const emptyState = document.getElementById("blog-empty-state");
const themeToggle = document.getElementById("blog-theme-toggle");

let activeCategory = "all";
let favorites = loadFavorites();

function applyTheme(theme) {
  if (theme === "light") {
    document.body.classList.add("blog-light-theme");
    if (themeToggle) {
      themeToggle.textContent = "Тёмная тема";
    }
  } else {
    document.body.classList.remove("blog-light-theme");
    if (themeToggle) {
      themeToggle.textContent = "Светлая тема";
    }
  }
}

let currentTheme = loadTheme();
applyTheme(currentTheme);

function createTagPill(text) {
  const span = document.createElement("span");
  span.className = "tag-pill";
  span.textContent = text;
  return span;
}

function renderPosts() {
  if (!postsContainer) return;
  const query = (searchInput?.value || "").toLowerCase().trim();

  postsContainer.innerHTML = "";

  const filtered = BLOG_POSTS.filter((post) => {
    const matchesCategory = activeCategory === "all" || post.category === activeCategory;
    const combined = (post.title + " " + post.excerpt).toLowerCase();
    const matchesSearch = !query || combined.includes(query);
    return matchesCategory && matchesSearch;
  });

  if (emptyState) {
    emptyState.hidden = filtered.length > 0;
  }

  filtered.forEach((post) => {
    const card = document.createElement("article");
    card.className = "card blog-post-card";

    const body = document.createElement("div");
    body.className = "card-body";

    const titleRow = document.createElement("div");
    titleRow.className = "blog-card-header";

    const h3 = document.createElement("h3");
    h3.textContent = post.title;

    const favBtn = document.createElement("button");
    favBtn.type = "button";
    favBtn.className = "favorite-toggle";
    favBtn.setAttribute("aria-label", "Добавить в избранное");

    if (favorites.includes(post.id)) {
      favBtn.classList.add("is-active");
    }

    favBtn.addEventListener("click", () => {
      const index = favorites.indexOf(post.id);
      if (index === -1) {
        favorites.push(post.id);
        favBtn.classList.add("is-active");
      } else {
        favorites.splice(index, 1);
        favBtn.classList.remove("is-active");
      }
      saveFavorites(favorites);
    });

    titleRow.appendChild(h3);
    titleRow.appendChild(favBtn);

    const meta = document.createElement("p");
    meta.className = "blog-meta";
    meta.textContent = `${post.readingTime} · ${post.tags.join(" · ")}`;

    const excerpt = document.createElement("p");
    excerpt.textContent = post.excerpt;

    const tagsRow = document.createElement("div");
    tagsRow.className = "blog-tags-row";
    post.tags.forEach((tag) => {
      tagsRow.appendChild(createTagPill(tag));
    });

    body.appendChild(titleRow);
    body.appendChild(meta);
    body.appendChild(excerpt);
    body.appendChild(tagsRow);

    const footer = document.createElement("div");
    footer.className = "card-footer";

    const readBtn = document.createElement("button");
    readBtn.type = "button";
    readBtn.className = "btn btn-outline";
    readBtn.textContent = "Читать обзорно";
    readBtn.addEventListener("click", () => {
      alert(
        `${post.title}\n\nЭто демо dev‑блога. Здесь может быть полноценная статья, опубликованная на вашем сайте или в другой платформе.`
      );
    });

    footer.appendChild(readBtn);

    card.appendChild(body);
    card.appendChild(footer);
    postsContainer.appendChild(card);
  });
}

if (searchInput) {
  searchInput.addEventListener("input", () => {
    renderPosts();
  });
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeCategory = btn.getAttribute("data-filter") || "all";
    filterButtons.forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    renderPosts();
  });
});

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    currentTheme = currentTheme === "dark" ? "light" : "dark";
    saveTheme(currentTheme);
    applyTheme(currentTheme);
  });
}

renderPosts();

