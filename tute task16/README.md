# Student Directory

A simple web app that shows a list of students as cards and lets you search them by name. Built with HTML, CSS, and plain JavaScript.

## What it does
- Displays student cards (Name, Marks, Class, Address) in a 3-column grid.
- Lets you type the start of a name and hit **Search** to filter the cards (not case-sensitive, ignores extra spaces).
- Clear the search box and hit **Search** again to see everyone.

## Files
- `index.html` — The page structure (navbar, search bar, and empty `#cardcontainer`).
- `style.css` — All the styling (maroon/peach theme, fixed top bar, card grid).
- `index.js` — Holds the `students` array, draws the cards, and handles the search button.

## How it works
1. All student data lives in the `students` array in `index.js`.
2. `renderCards(list)` loops through whatever array you give it using `.map()` and drops the HTML into `#cardcontainer`.
3. When you click **Search**, it grabs what you typed, filters `students` using `.startsWith()`, and calls `renderCards()` again with just the matches.

## How to run it
Open `index.html` in your browser (or use Live Server in VS Code).
