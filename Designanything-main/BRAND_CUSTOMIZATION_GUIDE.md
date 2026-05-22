# Brand Customization Guide

How to change the logo, brand name, tagline, colors, and contact details. For **readers**: what can be customized. For **editors**: where to make changes.

---

## Quick reference

| Element | Where to edit |
|--------|----------------|
| Brand name | `components/Footer.js`, `components/Hero.js` (and any component that displays the name) |
| Tagline | `components/Hero.js` |
| Logo image | `public/images/` (e.g. `logo.svg`, `logo.png`); then update `src` in Navbar and Footer |
| Contact email, phone, location | `components/Footer.js`, `pages/contact.js` |
| Meta title / description | `pages/_app.js` (Head), or `components/Layout.js` if used |
| Colors | `tailwind.config.js`, `styles/globals.css` |
| Fonts | `pages/_app.js` (Google Fonts), `tailwind.config.js` (fontFamily) |

---

## Logo

### 1. Add or replace logo files

Place files in `public/images/` (or `public/images/icons/`), for example:

- `logo.svg` – main logo (recommended: SVG, scalable)
- `logo-white.svg` – for dark backgrounds
- `favicon.ico` or `favicon.png` – browser tab icon

Suggested sizes: main logo ~200×60 px; favicon 32×32 or 48×48.

### 2. Update components that show the logo

- **Navbar** (`components/Navbar.js`): Find the logo `<img>` or element and set `src` to your path, e.g. `/images/logo.svg`. Update `alt` to your brand name.
- **Footer** (`components/Footer.js`): Same – update `src` and `alt` for the footer logo if present.

Example:

```javascript
<img src="/images/logo.svg" alt="DesignAnything" className="h-8 w-auto" />
```

---

## Brand name and tagline

- **Brand name**: Search for "DesignAnything" (or current name) in `components/Footer.js` and `components/Hero.js`; replace with your name.
- **Tagline**: In `components/Hero.js`, find the tagline text (e.g. "Transform Ideas Into Reality") and replace it.

---

## Contact information

- **Footer**: In `components/Footer.js`, update email, phone, and address/location in the contact section.
- **Contact page**: In `pages/contact.js`, update the same details and any contact form recipient (if the form posts to an API or email service).

---

## Meta tags and SEO

In `pages/_app.js`, inside the `<Head>` component, update:

- `<title>`
- `<meta name="description" content="..." />`
- `<meta property="og:title" ... />`
- `<meta property="og:description" ... />`

If you use a shared layout or `Layout.js` for meta, update that instead where titles/descriptions are set.

---

## Colors

### Tailwind (`tailwind.config.js`)

In `theme.extend.colors`, set your palette, for example:

```javascript
colors: {
  primary: '#your-primary-hex',
  secondary: '#your-secondary-hex',
  accent: '#your-accent-hex',
  // ... other keys the site uses
}
```

### Global CSS (`styles/globals.css`)

If the site uses CSS variables for theme, update `:root` and any `.dark` overrides:

```css
:root {
  --primary: #your-primary;
  --secondary: #your-secondary;
  --accent: #your-accent;
}
```

Use the same hex values as in Tailwind if both are used so the look stays consistent.

---

## Fonts

- **Google Fonts**: In `pages/_app.js`, the app may import fonts (e.g. Inter, Playfair Display). Change the import and variable names if you want different typefaces.
- **Tailwind**: In `tailwind.config.js`, `theme.extend.fontFamily` should reference the same variables (e.g. `var(--font-inter)`). Update variable names if you change the font imports in `_app.js`.

---

## Checklist

- [ ] Logo files in `public/images/` (and favicon if needed)
- [ ] Navbar and Footer logo `src` and `alt` updated
- [ ] Brand name and tagline updated in Hero and Footer
- [ ] Contact details updated in Footer and Contact page
- [ ] Meta title and description updated in `_app.js` (or Layout)
- [ ] Colors updated in `tailwind.config.js` and `styles/globals.css` if used
- [ ] Fonts updated in `_app.js` and `tailwind.config.js` if changed

---

## Related docs

- **CONTENT_MANAGEMENT_GUIDE.md** – Overview of content and branding
- **FOLDER_STRUCTURE_GUIDE.md** – Where to put logo and image files

---

*Last updated for current component and file layout.*
