# Prompts I Would Use to Improve This Project

These are five prompts I would give an AI assistant to take the
API Hunter further. Each prompt is written to be specific about the
current code, so the answer can be applied directly.

## 1. Adding a "Load More" button (Pagination)

> My app fetches GitHub repositories from
> `https://api.github.com/search/repositories?q={query}` and stores the
> items in a state object. Right now only the first page of results is
> shown. Explain how the GitHub Search API pagination works with the
> `page` and `per_page` parameters, and show me how to add a
> "Load More" button that fetches the next page and appends the new
> cards to the existing results grid without removing the old ones.
> The button should hide itself when there are no more results.

## 2. Adding a dark / light mode toggle

> My project uses plain CSS in a single `style.css` file with colours
> written directly in each rule. I want to add a dark/light mode
> toggle button in the header. Show me how to move my main colours
> into CSS variables on `:root`, create a `body.dark` version of those
> variables, and write the small JavaScript function that toggles the
> class and remembers the choice. Keep the existing class names and
> layout exactly as they are.

## 3. Improving error handling for edge cases

> Review the error handling in my GitHub repository search app. At the
> moment I handle three cases: a 403 rate-limit error, zero results,
> and a network failure. What edge cases am I missing? Please cover at
> least: an empty search box, a query with special characters, the API
> returning a 422 validation error, and the request taking too long.
> For each case, tell me what the user should see and where the check
> belongs in my `handleSearch()` function.

## 4. Refactoring the code to use a separate api.js file

> My whole app is in one `app.js` file. I want to move only the API
> work — building the search URL and the `fetchRepositoryData()`
> function — into a separate `api.js` file, and keep the DOM code in
> `app.js`. Explain my options without using modules or a bundler
> (the project must keep working by just opening index.html), what
> order the script tags must be in, and what can go wrong with global
> function names when a project is split like this.

## 5. Adding unit tests for the sorting function

> My sorting logic takes an array of repository objects and sorts it
> by stars, forks, or the `updated_at` date, depending on a dropdown
> value. I have never written a unit test. Suggest a simple way to
> test this logic in plain JavaScript (no framework), show me a small
> set of fake repository objects to test with, and list the exact
> cases I should check — including equal star counts and an empty
> array — with what the expected order is in each case.
