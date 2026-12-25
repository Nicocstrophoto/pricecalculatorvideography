# Quote Studio for Videographers

Build a video production estimate with adjustable scope, rates, deadlines, and expenses. All 13 starting projects use fictional data.

## Try it

Open `index.html` in a modern browser. The calculator runs with plain HTML, CSS, and JavaScript. The fonts and graphics are included.

1. Choose a project type, then select a sample project.
2. Open **Rate settings** to enter your business name, hourly target, and fees in USD.
3. Change the shoot schedule, edits, versions, revision rounds, or turnaround. Add expenses and review the automatic time estimate.
4. Enter a client budget to compare options. Use **View math** to see how the total is calculated.
5. Choose **Preview quote** to edit the client-facing scope and terms, copy the text, or print to PDF.

## How pricing works

The calculator compares estimated labor at your target rate with the scope-adjusted package minimum. It uses the higher amount, adds expenses and fees, and rounds up according to your settings. The deposit is part of the quoted total. All prices are estimates before tax.

## Privacy

The calculator stores drafts, settings, and saved quotes in the current browser. They do not sync between browsers or devices. Anyone using the same browser profile may be able to see saved quotes. The calculator has no analytics, external font requests, or backend for client data.

## Project files

- `index.html` contains the calculator layout.
- `model.js` defines the sample projects and pricing calculations.
- `studio.js` handles inputs, local storage, the budget comparison, and quote previews.
- `studio.css` contains responsive and print styles.
- `fonts/` contains the bundled fonts and their licenses.
