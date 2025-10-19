# Profile Card

A simple, accessible profile card built with HTML, CSS, and JavaScript. This small project demonstrates a responsive profile card with an avatar, name, bio, social links, and dynamically updated timestamp.

## Files

- `index.html` — Main HTML file containing the profile card markup and test-friendly `data-testid` attributes.
- `style.css` — Styles for layout and responsive design.
- `script.js` — JavaScript to populate the timestamp and any small interactivity.
- `Images/IMG-20240119-WA0041~2.jpg` — Example profile image used in the card.

## Features

- Accessible semantic markup (article, header, nav, sections).
- `data-testid` attributes included for easy testing.
- Live timestamp updated in an ARIA-friendly `time-badge` container.
- External links open in a new tab with `rel="noopener noreferrer"` for security.

## Usage

1. Open `index.html` in your browser. No build step or server required for basic usage.

2. (Optional) To serve locally with a simple HTTP server (recommended for testing relative paths):

```bash
# Python 3
python3 -m http.server 8000
# then open http://localhost:8000 in your browser
```

## Accessibility notes

- The card uses semantic elements and ARIA attributes (`aria-label`, `aria-live`, `aria-atomic`) to improve screen reader experience.
- Links include descriptive `aria-label`s and safe `target="_blank"` behavior.
- The timestamp container includes a visually hidden label for context.

## Testing hooks

- Elements include `data-testid` attributes such as `test-profile-card`, `test-user-avatar`, `test-user-name`, `test-user-time`, and social link ids to simplify DOM queries in tests.

## Author

Hassan Adetola Olaitan

---
