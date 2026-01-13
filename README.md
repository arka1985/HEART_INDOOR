# WHO HEART – Household Energy Assessment Rapid Tool

This is a web-based implementation of the WHO HEART situational assessment tool. It is designed to be a modern, rapid, and user-friendly interface for collecting household energy data.

## Features

-   **Interactive Wizard**: Breaks down the assessment into 7 manageable steps.
-   **Autosave**: Your progress is automatically saved to your browser's local storage. You can close the tab and come back later without losing data.
-   **Export Report**: Generates a formatted text file of the completed assessment for easy sharing and record-keeping.
-   **Responsive Design**: Works perfectly on desktops, tablets, and mobile phones.
-   **Private**: All data stays in your browser. No data is sent to any external server.

## Structure

```
/
├── index.html          # Main application file
├── README.md           # This file
└── assets/
    ├── css/
    │   └── style.css   # Custom styling and design system
    └── js/
        └── script.js   # Logic for wizard, storage, and export
```

## How to use

1.  Open `index.html` in any modern web browser.
2.  Fill out the information for each section.
3.  Use "Next Step" to navigate.
4.  At the end, click "Export Report" to download your data.

## deploying to GitHub Pages

1.  Upload this entire folder to a GitHub repository.
2.  Go to **Settings** > **Pages**.
3.  Under **Build and deployment**, select **Source** as `Deploy from a branch`.
4.  Select `main` (or `master`) branch and `/root` folder.
5.  Click **Save**.
6.  Your site will be live at `https://<your-username>.github.io/<repo-name>/` in a few minutes.
