# NexaTech — Digital Solutions Landing Page

A responsive, premium-style landing page for <a href="https://kevin-2810.github.io/NexaTech/">**NexaTech**</a>, a fictional digital agency. Built as a mini-project using semantic HTML, Tailwind CSS utilities, custom CSS, and vanilla JavaScript.

> **Demo honesty:** NexaTech, its partner names, project case studies, testimonials, prices, response-time statement, and statistics are illustrative assignment content. They do not represent a real company or verified results. The contact form validates locally and opens a prefilled email draft; it does not submit to a backend.

## Features

- Sticky responsive navigation with an accessible mobile menu.
- Hero section with custom CSS dashboard illustration.
- About, services, differentiators, portfolio, statistics, testimonials, pricing, FAQ, contact, and footer sections.
- Mobile-first layouts with breakpoints for phones, tablets, laptops, and wide screens.
- Scroll reveal and count-up animations, respecting reduced-motion preferences.
- Keyboard-operable FAQ accordion and mobile navigation.
- Client-side form validation with clear field-level feedback.
- Valid form opens the visitor's email application using a `mailto:` draft.
- Accessible labels, focus states, skip link, semantic landmarks, and descriptive image alternatives.

## Technologies

- HTML5
- Tailwind CSS Play CDN (utility framework)
- Custom CSS (`css/styles.css`)
- Vanilla JavaScript / ES6 (`js/script.js`)
- Google Fonts — Inter
- Lucide icons
- Unsplash image URLs for portfolio/about imagery

## Folder structure

```text
nexatech-landing-page/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── script.js
├── assets/
│   └── images/
│       └── README.md
├── screenshots/
│   └── README.md
└── README.md
```

## Run locally

### Option 1 — VS Code Live Server
1. Download or clone this repository.
2. Open the `nexatech-landing-page` folder in Visual Studio Code.
3. Install the **Live Server** extension if it is not already installed.
4. Right-click `index.html` and choose **Open with Live Server**.

### Option 2 — Python local server
Open a terminal in the project folder and run:

```bash
python -m http.server 5500
```

Then visit `http://localhost:5500` in your browser.

The page can also be opened directly as `index.html`, but a local server is recommended for consistent browser behavior.

## Responsive testing plan and evidence

The page is designed to adapt to the following target viewport widths. **These are required test cases, not claimed test results.** Run each case in Chrome DevTools (Device Toolbar) or an equivalent browser and record the actual result.

| Target | Suggested device preset / viewport | Evidence to capture |
|---|---:|---|
| Narrow mobile | 375 × 812 | Hero, open menu, service cards, form |
| Large mobile | 430 × 932 | Hero layout, project cards, FAQ |
| Tablet | 768 × 1024 | Navigation, grids, section spacing |
| Small laptop | 1024 × 768 | Hero two-column layout, project grid |
| Desktop | 1440 × 900 | Full page sections and alignment |
| Wide desktop | 1920 × 1080 | Maximum content width and side margins |

### Manual QA checklist

- [ ] No horizontal scrollbar at each target viewport.
- [ ] Mobile menu opens, closes, and supports Escape.
- [ ] Navigation links scroll to the correct sections.
- [ ] FAQ items open and close with keyboard or pointer.
- [ ] Counters animate once when visible.
- [ ] Contact fields show validation errors for invalid values.
- [ ] Valid contact form opens a prefilled email draft (does not send automatically).
- [ ] Back-to-top control appears after scrolling and returns to the top.
- [ ] All external links open their stated destinations.
- [ ] Browser console has no errors.
- [ ] Reduced-motion preference disables nonessential motion.

Save real screenshots in `screenshots/` after running the checks. Do not mark a test as passed until it has actually been run.

## Screenshots

Add your own screenshots after testing. Suggested filenames:

- `screenshots/desktop-1920.png`
- `screenshots/tablet-768.png`
- `screenshots/mobile-430.png`

No screenshots are included yet; this avoids presenting unverified browser captures as evidence.

## GitHub setup

```bash
git init
git add .
git commit -m "chore: initialize NexaTech landing page"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/nexatech-landing-page.git
git push -u origin main
```

Replace the remote URL with your own GitHub repository URL.

## Suggested 15-commit development plan

Use these as a meaningful sequence while building the project. If you commit the project in one go, do not recreate historical commits or claim that these commits already exist.

1. `chore: initialize landing page project structure`
2. `feat: add semantic page shell and navigation`
3. `feat: build responsive hero section`
4. `feat: add trusted partners and about section`
5. `feat: create services grid and feature cards`
6. `feat: add portfolio project showcase`
7. `feat: add demo statistics and counter animation`
8. `feat: create testimonial cards`
9. `feat: add illustrative pricing plans`
10. `feat: implement accessible FAQ accordion`
11. `feat: add validated contact form and mailto flow`
12. `feat: build footer and back to top control`
13. `style: refine responsive layouts and motion`
14. `a11y: improve keyboard support and reduced motion`
15. `docs: add setup guide and QA checklist`

## AI reflection note

Adapt this note to match your actual work before submitting:

1. **Suggestion accepted:** Use a mobile-first layout and semantic HTML sections. This makes the page easier to navigate with assistive technology and simpler to adapt across screen sizes.
2. **Suggestion changed/rejected:** Avoid adding a large animation library or a fake form-submission success message. The project uses small vanilla-JavaScript interactions and an honest `mailto:` workflow instead, keeping dependencies low and clearly communicating the form limitation.

## Known limitations

- This is a static frontend; there is no backend, database, CRM, analytics, authentication, or real form delivery.
- `hello@nexatech.example` uses the reserved `.example` domain and must be replaced with a real contact address for a live site.
- Tailwind Play CDN, Google Fonts, Lucide CDN, and Unsplash images require an internet connection. For production, install/build Tailwind and self-host optimized assets.
- Portfolio links lead to relevant public inspiration/documentation destinations, not deployed NexaTech demos.
- Fictional metrics, testimonials, brands, packages, and project stories are clearly marked as sample content.

## License

This project is provided for educational and portfolio use. Replace all demo content and contact details before using it commercially.
