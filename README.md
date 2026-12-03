# API Hunter — GitHub Repository Search

A small web app that searches public GitHub repositories using the
GitHub REST API and shows live results. You can filter the results by
language, sort them, and click any repository to see its full details
in a modal.

Built for **Sprint 3: The API Hunter** with plain HTML, CSS and
JavaScript — no frameworks and no libraries.

## What it does

- Search GitHub repositories by keyword (live data, not sample data)
- Every result card shows the repository name, owner avatar,
  description, star count, fork count and programming language
- Language filter: All, JavaScript, Python, TypeScript, Go, Rust
- Sort by: Best Match, Most Stars, Most Forks, Recently Updated
- Click a card to open a details modal: full name, owner, description,
  stars, forks, watchers, open issues, language, created date and a
  "View on GitHub" link
- Loading spinner while the API request is running
- Clear error messages for rate limits, empty results and network failures

## How to run

No build step and no server is needed.

1. Clone this repository
2. Open `index.html` in a browser

An internet connection is required because the app calls the GitHub API.

## Files

- `index.html` — header with the search form and filters, results grid,
  error area and the modal
- `style.css` — layout and styling for the cards, spinner and modal
- `app.js` — all the logic: `fetchRepositoryData()` (async/await),
  `displayRepositories()`, filtering, sorting and the modal.
  Clicks on cards are handled with one event-delegation listener on
  the results grid.

## Technologies used

- HTML
- CSS (grid layout, no framework)
- JavaScript (fetch API, async/await, DOM manipulation)
- GitHub REST API — `GET https://api.github.com/search/repositories?q={query}`

## Challenges faced

**Sorting "Recently Updated" gave the wrong order at first.**
The API returns `updated_at` as a date string, and comparing strings
does not always give the correct date order. I fixed it by converting
both values with `new Date(...)` inside the sort function and
subtracting them, so the newest repository comes first.

**GitHub rate limit (403 error).**
While testing, repeated searches hit the unauthenticated rate limit
and the API started returning 403. Instead of showing a broken page,
the app now checks the response status and shows a friendly message —
"API rate limit exceeded. Please wait a minute and try again." —
and the filters work on the already-fetched results, so changing a
filter does not call the API again and waste requests.
