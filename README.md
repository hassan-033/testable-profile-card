# Frontend Wizards - Stage 1: Multi-Page Portfolio

A fully responsive, accessible multi-page web application built with semantic HTML, modern CSS, and vanilla JavaScript. This project extends the Stage 0 Profile Card with two additional pages: Contact Us and About Me.

## 🌟 Live Demo

[Add your deployed URL here]

## 📋 Features

### Stage 0 Features (Home Page)
- ✅ Semantic HTML with proper document structure
- ✅ Accessible profile card with all required `data-testid` attributes
- ✅ Real-time timestamp display (updates every second)
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Keyboard navigation support
- ✅ WCAG AA color contrast compliance

### Stage 1 New Features

#### Contact Us Page
- ✅ Complete form with validation
- ✅ All required fields with proper labels and ARIA attributes
- ✅ Real-time and submit validation
- ✅ Accessible error messages linked to inputs
- ✅ Success message display after valid submission
- ✅ Keyboard accessible throughout
- ✅ Email format validation (name@example.com)
- ✅ Message minimum length validation (10 characters)

#### About Me Page
- ✅ Five required sections with semantic structure
- ✅ Personal bio and reflections
- ✅ Program goals
- ✅ Areas of low confidence (honest self-assessment)
- ✅ Note to future self
- ✅ Extra thoughts and perspectives
- ✅ Proper heading hierarchy

## 🗂️ Project Structure

```
project-root/
│
├── index.html          # Home page (Profile Card - Stage 0)
├── contact.html        # Contact Us page with form validation
├── about.html          # About Me page with reflections
├── styles.css          # Global styles for all pages
├── script.js           # JavaScript for home page (timestamp)
├── contact.js          # Form validation logic
└── README.md           # This file
```

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- A text editor (VS Code, Sublime Text, etc.)
- Git (for version control)

### Local Development

1. **Clone the repository**
   ```bash
   git clone [your-repo-url]
   cd [your-repo-name]
   ```

2. **Open in browser**
   - Simply open `index.html` in your web browser
   - Or use a local server like Live Server (VS Code extension)

3. **Navigate between pages**
   - Use the navigation menu at the top
   - Home → About → Contact

## 📱 Responsive Breakpoints

- **Mobile**: < 768px (stacked layout, optimized touch targets)
- **Tablet**: 768px - 1024px (balanced two-column layouts)
- **Desktop**: > 1024px (full side-by-side layouts, larger elements)

## ♿ Accessibility Features

### Semantic HTML
- `<nav>`, `<main>`, `<article>`, `<section>`, `<header>`, `<footer>`
- Proper heading hierarchy (h1, h2, h3)
- `<figure>` and `<figcaption>` for images
- Descriptive `alt` attributes

### ARIA Support
- `aria-label` for navigation and sections
- `aria-describedby` linking inputs to error messages
- `aria-required` for required form fields
- `aria-invalid` for validation states
- `aria-live` for dynamic content updates
- `aria-current="page"` for active navigation

### Keyboard Navigation
- All interactive elements are keyboard accessible
- Visible focus indicators (yellow outline)
- Logical tab order
- Skip to main content support

## 🧪 Testing Data-TestIDs

### Home Page (Stage 0)
- `test-profile-card` - Root article container
- `test-user-name` - User name heading
- `test-user-bio` - Biography paragraph
- `test-user-time` - Current timestamp
- `test-user-avatar` - Profile image
- `test-user-social-links` - Social links container
- `test-user-social-github` - GitHub link
- `test-user-social-twitter` - Twitter link
- `test-user-social-linkedin` - LinkedIn link
- `test-user-hobbies` - Hobbies section
- `test-user-dislikes` - Dislikes section

### Contact Page
- `test-contact-name` - Full name input
- `test-contact-email` - Email input
- `test-contact-subject` - Subject input
- `test-contact-message` - Message textarea
- `test-contact-submit` - Submit button
- `test-contact-error-name` - Name error message
- `test-contact-error-email` - Email error message
- `test-contact-error-subject` - Subject error message
- `test-contact-error-message` - Message error message
- `test-contact-success` - Success message

### About Page
- `test-about-page` - Main container
- `test-about-bio` - Biography section
- `test-about-goals` - Goals section
- `test-about-confidence` - Low confidence areas section
- `test-about-future-note` - Note to future self section
- `test-about-extra` - Extra thoughts section

## 🎨 Design Features

- Modern gradient background
- Glassmorphism effects on navigation
- Smooth hover animations
- Professional card shadows
- Responsive typography
- Color-coded sections with visual indicators

## 🔍 Form Validation Rules

### Contact Form
1. **Full Name**
   - Required field
   - Must not be empty
   
2. **Email**
   - Required field
   - Must match format: `name@example.com`
   - Validated with regex pattern
   
3. **Subject**
   - Required field
   - Must not be empty
   
4. **Message**
   - Required field
   - Minimum 10 characters
   - Character count feedback in error message

### Validation Behavior
- **Real-time validation**: Triggers on blur (when user leaves field)
- **Live feedback**: Updates as user types after initial error
- **Submit validation**: All fields validated before submission
- **Success state**: Form resets, success message displays
- **Focus management**: Auto-focuses first invalid field on submit

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📦 Deployment

### Option 1: Netlify (Recommended)
1. Create account at [netlify.com](https://netlify.com)
2. Drag and drop your project folder
3. Site will be live in seconds
4. Custom domain available

### Option 2: GitHub Pages
1. Create repository on GitHub
2. Push all files to `main` branch
3. Go to Settings → Pages
4. Select `main` branch as source
5. Site will be available at `https://[username].github.io/[repo-name]`

### Option 3: Vercel
1. Create account at [vercel.com](https://vercel.com)
2. Import Git repository
3. Deploy with one click
4. Automatic deployments on push

## 📝 Stage 1 Acceptance Criteria Checklist

### Contact Us Page
- [x] All required fields exist with correct data-testids
- [x] Full name field with validation
- [x] Email field with format validation
- [x] Subject field with validation
- [x] Message field with min-length validation (10 chars)
- [x] Submit button with proper testid
- [x] Error messages for each field with correct testids
- [x] Success message with correct testid
- [x] All inputs have labels with `for` attribute
- [x] Error messages tied to inputs with `aria-describedby`
- [x] Entire form is keyboard accessible
- [x] Validation prevents invalid submissions

### About Me Page
- [x] Main element with `data-testid="test-about-page"`
- [x] Bio section with `data-testid="test-about-bio"`
- [x] Goals section with `data-testid="test-about-goals"`
- [x] Confidence section with `data-testid="test-about-confidence"`
- [x] Future note section with `data-testid="test-about-future-note"`
- [x] Extra section with `data-testid="test-about-extra"`
- [x] Semantic HTML structure (main, section)
- [x] Proper heading hierarchy

### General Requirements
- [x] Semantic HTML throughout all pages
- [x] Accessible (labels, alt text, ARIA)
- [x] Fully responsive (mobile, tablet, desktop)
- [x] Keyboard navigable
- [x] Clean, modular, readable code
- [x] Consistent styling across pages
- [x] Working navigation between pages

## 🛠️ Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with Flexbox and Grid
- **JavaScript (ES6+)**: Form validation and interactivity
- **No frameworks**: Pure vanilla JS for better understanding

## 📚 Learning Resources

- [MDN HTML Semantics](https://developer.mozilla.org/en-US/docs/Web/HTML/Element)
- [MDN Form Validation](https://developer.mozilla.org/en-US/docs/Learn/Forms/Form_validation)
- [W3C ARIA Practices](https://www.w3.org/WAI/ARIA/apg/)
- [CSS Grid Guide](https://css-tricks.com/snippets/css/complete-guide-grid/)
- [Flexbox Guide](https://css-tricks.com/snippets/css/a-guide-to-flexbox/)

## 🐛 Known Issues / Future Improvements

- [ ] Add form submission to actual backend API
- [ ] Add client-side form data persistence
- [ ] Implement dark mode toggle
- [ ] Add animated page transitions
- [ ] Include more interactive elements
- [ ] Add unit tests for validation logic

## 👤 Author

**Sarah Johnson**
- GitHub: [@sarahjohnson](https://github.com/sarahjohnson)
- Twitter: [@sarahjohnson](https://twitter.com/sarahjohnson)
- LinkedIn: [sarahjohnson](https://linkedin.com/in/sarahjohnson)

## 📄 License

This project is part of the Frontend Wizards program and is for educational purposes.

## 🙏 Acknowledgments

- Frontend Wizards program instructors
- MDN Web Docs for excellent documentation
- W3C for accessibility guidelines

## 📞 Support

If you have questions about this project:
1. Check the FAQ section below
2. Review the study materials linked in the task description
3. Reach out via the contact form on the deployed site

---

## ❓ FAQ

### Q: How do I test the form validation?
**A:** Try submitting the form without filling fields, use invalid email formats, or enter less than 10 characters in the message field.

### Q: Where is the timestamp data coming from?
**A:** The timestamp uses JavaScript's `Date.now()` method, which returns milliseconds since January 1, 1970 (Unix epoch).

### Q: Can I customize the content?
**A:** Absolutely! Replace the placeholder content in each HTML file with your own information.

### Q: How do I verify all data-testids are correct?
**A:** Open browser DevTools, inspect elements, and verify the `data-testid` attributes match the requirements exactly.

### Q: Is the form actually sending data anywhere?
**A:** No, this is a frontend-only demo. The form validation works, but data isn't sent to a server. In production, you'd integrate with a backend API.

---

## 🎯 Submission Checklist

Before submitting, ensure:

- [ ] All three pages work correctly (index, about, contact)
- [ ] Navigation works between all pages
- [ ] Form validation works as expected
- [ ] All data-testids are present and correct
- [ ] Site is deployed and accessible via URL
- [ ] GitHub repository is public
- [ ] README.md is complete and helpful
- [ ] Code is clean and well-commented
- [ ] Tested on mobile, tablet, and desktop
- [ ] Tested with keyboard navigation
- [ ] All links work (including social links)

---

**Built with ❤️ for Frontend Wizards Stage 1**