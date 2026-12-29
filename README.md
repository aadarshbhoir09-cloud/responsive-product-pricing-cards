# Responsive Product Pricing Cards — InternCircle Project 03

A modern, responsive, and accessible SaaS pricing page built with **HTML5**, **CSS3**, and **Vanilla JavaScript** (no frameworks). Features a warm cream background with espresso and terracotta accents, frosted glassmorphism cards, pill-shaped controls, animated ambient gradients, and a working interactive plan selection flow.

## Features

- **Three Pricing Plans**: `Starter`, `Pro` (highlighted with a *Most Popular* badge, gradient border ring, and slightly larger desktop card), and `Team`.
- **Dynamic Monthly / Yearly Billing Toggle**:
  - Monthly: `₹499`, `₹999`, `₹1999`
  - Yearly: `₹4790`, `₹9590`, `₹19190` (20% savings displayed)
  - Smooth animated thumb, price transition, and live screen-reader announcements (`aria-live="polite"`).
- **Five Features per Plan** with clean checkmark badges and a side-by-side comparison table.
- **Smooth Hover Animations**: `translateY(-6px)`, elevated shadows, and crisp transitions.
- **Fully Functional Interactive Controls**:
  - Navigation bar with smooth scrolling and responsive mobile menu.
  - Plan CTA buttons opening a glassmorphic checkout preview modal with billing mini-toggle and form validation.
  - Expandable FAQ accordion.
  - Toast notifications and back-to-top button.
- **Responsive Design**:
  - **Desktop (`1280px`)**: Three cards side by side in one row with Pro elevated.
  - **Tablet (`768px`)**: Responsive 2-column grid with Pro highlighted first across the top.
  - **Mobile (`360px`)**: Single-column stack with the **Pro (Popular) card appearing first**.
- **Accessibility**:
  - Semantic HTML and real `<button>` elements.
  - `aria-pressed` on billing toggle and plan CTA buttons, `aria-expanded` on mobile menu and FAQ items.
  - Visible keyboard focus rings (`:focus-visible`) and ArrowLeft/ArrowRight toggle navigation.
  - High color contrast and full `prefers-reduced-motion` support.

## File Structure

```text
Responsive Product Pricing Cards/
├── index.html   # Semantic HTML5 markup & accessible structure
├── style.css    # Dark navy/purple glassmorphism styles, animations & responsive grid
├── script.js    # Dynamic pricing switch, modal validation, FAQ & mobile menu logic
└── README.md    # Project overview and usage guide
```

## How to Run Locally

1. Open the folder in your editor or terminal.
2. Start any lightweight static server (for example, using Python):
   ```bash
   python -m http.server 8000
   ```
   Or simply open `index.html` directly in your browser.
3. Visit `http://localhost:8000` to test monthly/yearly switching, modal checkout preview, FAQ, and responsiveness across `360px`, `768px`, and `1280px`.
