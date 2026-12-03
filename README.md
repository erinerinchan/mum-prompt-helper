# Prompt Helper (for Mum)

A simple, warm, and elderly-friendly web app that helps users create better AI prompts with guided fields.

## Live Demo

- **GitHub Pages:** https://erinerinchan.github.io/mum-prompt-helper/

## What this app does

The app helps users generate **3–5 practical prompt options** from four visible fields:

1. **What do you want to create?** (required)
2. **AI role**
3. **Extra details**
4. **Result style**

It is designed for non-tech-savvy users and supports:

- English
- Traditional Chinese (繁體中文)

## Quick Walkthrough

1. Open the app.
2. Choose language at the top.
3. Fill in **What do you want to create?** (required).
4. (Optional) Fill in AI role, extra details, and result style.
5. Click **Generate Prompts**.
6. Review strategy-based prompt cards.
7. Click **Show full prompt** if needed.
8. Click **Copy** to copy a prompt and paste into ChatGPT or another AI tool.

## Prompt Strategy Types

Generated prompts can include:

- Concise Version
- Step-by-step Version
- Quality Checklist Version
- Audience-first Version
- Clarifying Questions Version

## Project Structure

```text
mum-prompt-helper/
├─ index.html
├─ style.css
└─ script.js
```

## Run Locally

This is a static app (no build tools required).

Option 1:
- Open `index.html` directly in your browser.

Option 2:
- Use a simple local server (recommended for consistent behavior).

## Notes

- UI is intentionally calm and simple for elderly users.
- All four input fields are always visible by design.
- The app uses rule-based logic in pure JavaScript (no API required).
