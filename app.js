// API Hunter - Sprint 3
// Search GitHub repositories using the GitHub API.
// I have used simple JavaScript only, no library.

// All the data of the page is stored in this object.
const state = {
  repositories: [],
  language: "All",
  sortBy: "best",
  loading: false
};

// Page elements
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const languageFilter = document.getElementById("languageFilter");
const sortFilter = document.getElementById("sortFilter");
const resultsGrid = document.getElementById("resultsGrid");
const errorMessage = document.getElementById("errorMessage");
const resultCount = document.getElementById("resultCount");
const repoModal = document.getElementById("repoModal");
const modalContent = document.getElementById("modalContent");
const closeModalBtn = document.getElementById("closeModalBtn");

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.classList.remove("hidden");
}

function hideError() {
  errorMessage.textContent = "";
  errorMessage.classList.add("hidden");
}

function showLoading() {
  state.loading = true;
  resultsGrid.textContent = "";
  const spinner = document.createElement("div");
  spinner.className = "spinner";
  resultsGrid.appendChild(spinner);
}

function hideLoading() {
  state.loading = false;
}

// Phase 1 - Core API call
async function fetchRepositoryData(query) {
  const url = "https://api.github.com/search/repositories?q=" + encodeURIComponent(query);
  const response = await fetch(url);

  if (response.status === 403) {
    throw new Error("RATE_LIMIT");
  }
  if (!response.ok) {
    throw new Error("FETCH_FAILED");
  }

  const data = await response.json();
  state.repositories = data.items || [];
  return state.repositories;
}

// Filtering and sorting work on the results already fetched,
// so changing them does not call the API again.
function getVisibleRepositories() {
  let visible = [];
  for (let i = 0; i < state.repositories.length; i++) {
    const repo = state.repositories[i];
    if (state.language === "All" || repo.language === state.language) {
      visible.push(repo);
    }
  }

  if (state.sortBy === "stars") {
    visible.sort(function (a, b) { return b.stargazers_count - a.stargazers_count; });
  } else if (state.sortBy === "forks") {
    visible.sort(function (a, b) { return b.forks_count - a.forks_count; });
  } else if (state.sortBy === "updated") {
    visible.sort(function (a, b) { return new Date(b.updated_at) - new Date(a.updated_at); });
  }
  // "best" keeps the order the API returned, which is best match first.

  return visible;
}

function buildRepoCard(repo) {
  const card = document.createElement("article");
  card.className = "repo-card";
  card.dataset.id = repo.id;

  const head = document.createElement("div");
  head.className = "repo-head";
  const avatar = document.createElement("img");
  avatar.className = "avatar";
  avatar.src = repo.owner.avatar_url;
  avatar.alt = repo.owner.login + " avatar";
  const name = document.createElement("h3");
  name.className = "repo-name";
  name.textContent = repo.name;
  head.appendChild(avatar);
  head.appendChild(name);

  const desc = document.createElement("p");
  desc.className = "repo-desc";
  desc.textContent = repo.description ? repo.description : "No description provided.";

  const stats = document.createElement("div");
  stats.className = "repo-stats";
  const parts = [
    "Stars: " + repo.stargazers_count.toLocaleString("en-IN"),
    "Forks: " + repo.forks_count.toLocaleString("en-IN"),
    "Language: " + (repo.language ? repo.language : "Not specified")
  ];
  for (let i = 0; i < parts.length; i++) {
    const span = document.createElement("span");
    span.textContent = parts[i];
    stats.appendChild(span);
  }

  card.appendChild(head);
  card.appendChild(desc);
  card.appendChild(stats);
  return card;
}

function displayRepositories() {
  const visible = getVisibleRepositories();
  resultsGrid.textContent = "";

  if (visible.length === 0) {
    resultCount.textContent = "";
    showError("No repositories found. Try a different search term.");
    return;
  }

  hideError();
  if (visible.length === 1) {
    resultCount.textContent = "Showing 1 repository";
  } else {
    resultCount.textContent = "Showing " + visible.length + " repositories";
  }
  for (let i = 0; i < visible.length; i++) {
    resultsGrid.appendChild(buildRepoCard(visible[i]));
  }
}

async function handleSearch() {
  const query = searchInput.value.trim();
  if (query === "") {
    showError("Please enter a search term.");
    return;
  }

  hideError();
  resultCount.textContent = "";
  showLoading();

  try {
    await fetchRepositoryData(query);
    hideLoading();
    if (state.repositories.length === 0) {
      resultsGrid.textContent = "";
      resultCount.textContent = "";
      showError("No repositories found. Try a different search term.");
      return;
    }
    displayRepositories();
  } catch (error) {
    hideLoading();
    resultsGrid.textContent = "";
    resultCount.textContent = "";
    if (error.message === "RATE_LIMIT") {
      showError("API rate limit exceeded. Please wait a minute and try again.");
    } else {
      showError("Failed to fetch data. Please check your connection.");
    }
  }
}

// Phase 2 - Modal
function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}

function openModal(repo) {
  modalContent.textContent = "";

  const head = document.createElement("div");
  head.className = "modal-head";
  const avatar = document.createElement("img");
  avatar.className = "avatar";
  avatar.src = repo.owner.avatar_url;
  avatar.alt = repo.owner.login + " avatar";
  const titleBox = document.createElement("div");
  const name = document.createElement("h3");
  name.className = "modal-name";
  name.textContent = repo.full_name;
  const owner = document.createElement("p");
  owner.className = "modal-owner";
  owner.textContent = "Owner: " + repo.owner.login;
  titleBox.appendChild(name);
  titleBox.appendChild(owner);
  head.appendChild(avatar);
  head.appendChild(titleBox);

  const desc = document.createElement("p");
  desc.className = "modal-desc";
  desc.textContent = repo.description ? repo.description : "No description provided.";

  const stats = document.createElement("div");
  stats.className = "modal-stats";
  const rows = [
    "Stars: " + repo.stargazers_count.toLocaleString("en-IN"),
    "Forks: " + repo.forks_count.toLocaleString("en-IN"),
    "Watchers: " + repo.watchers_count.toLocaleString("en-IN"),
    "Open Issues: " + repo.open_issues_count.toLocaleString("en-IN"),
    "Primary Language: " + (repo.language ? repo.language : "Not specified"),
    "Created Date: " + formatDate(repo.created_at)
  ];
  for (let i = 0; i < rows.length; i++) {
    const span = document.createElement("span");
    span.textContent = rows[i];
    stats.appendChild(span);
  }

  const link = document.createElement("a");
  link.className = "github-link";
  link.href = repo.html_url;
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = "View on GitHub";

  modalContent.appendChild(head);
  modalContent.appendChild(desc);
  modalContent.appendChild(stats);
  modalContent.appendChild(link);
  repoModal.classList.remove("hidden");
}

function closeModal() {
  repoModal.classList.add("hidden");
}

// Events
searchForm.addEventListener("submit", function (event) {
  event.preventDefault();
  handleSearch();
});

languageFilter.addEventListener("change", function () {
  state.language = languageFilter.value;
  if (state.repositories.length > 0) {
    displayRepositories();
  }
});

sortFilter.addEventListener("change", function () {
  state.sortBy = sortFilter.value;
  if (state.repositories.length > 0) {
    displayRepositories();
  }
});

// One listener on the grid handles clicks for every card (event delegation).
resultsGrid.addEventListener("click", function (event) {
  const card = event.target.closest(".repo-card");
  if (!card) {
    return;
  }
  const id = Number(card.dataset.id);
  for (let i = 0; i < state.repositories.length; i++) {
    if (state.repositories[i].id === id) {
      openModal(state.repositories[i]);
      return;
    }
  }
});

closeModalBtn.addEventListener("click", closeModal);

repoModal.addEventListener("click", function (event) {
  if (event.target === repoModal) {
    closeModal();
  }
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeModal();
  }
});
