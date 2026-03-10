# Wenzhou Sanitary Flow Static Website

Static multi-page B2B demo website for sanitary stainless steel valves and fittings.

This project is designed for GitHub Pages and keeps the stack lightweight:
- Plain HTML
- Shared CSS
- Small shared JavaScript file for header, footer, mobile nav, and demo form success states

## Site Structure

```text
D:\b2b
й└йд index.html
й└йд products\index.html
й└йд products\sanitary-butterfly-valve.html
й└йд products\sanitary-ball-valve.html
й└йд products\tri-clamp-fittings.html
й└йд applications.html
й└йд about.html
й└йд contact.html
й└йд assets\css\styles.css
й└йд assets\js\site.js
й╕йд assets\images\placeholders\*.svg
```

## What Each File Does

- `index.html`: Homepage and main brand/entry page
- `products/index.html`: Product overview hub
- `products/sanitary-butterfly-valve.html`: Product detail page
- `products/sanitary-ball-valve.html`: Product detail page
- `products/tri-clamp-fittings.html`: Product detail page
- `applications.html`: Industry/application page
- `about.html`: Supplier credibility page
- `contact.html`: Contact / RFQ page and main conversion endpoint
- `assets/css/styles.css`: Shared visual system, layout, spacing, buttons, grids, forms, responsive rules
- `assets/js/site.js`: Shared header/footer injection, nav links, mobile nav, demo RFQ form success behavior
- `assets/images/placeholders/`: Placeholder SVG visuals to replace later with real business images

## Where To Edit Content

Edit page-specific copy directly in these files:
- `index.html`
- `products/index.html`
- `products/sanitary-butterfly-valve.html`
- `products/sanitary-ball-valve.html`
- `products/tri-clamp-fittings.html`
- `applications.html`
- `about.html`
- `contact.html`

Edit shared site-wide items in:
- `assets/js/site.js`

The main shared values in `assets/js/site.js` are:
- Company name
- Tagline
- Email
- WhatsApp
- Location
- Shared header navigation
- Shared footer contact block

Edit shared styling in:
- `assets/css/styles.css`

## Where To Replace Placeholder Images

Current placeholder images live in:
- `assets/images/placeholders/hero-industrial.svg`
- `assets/images/placeholders/products-overview.svg`
- `assets/images/placeholders/butterfly-valve.svg`
- `assets/images/placeholders/ball-valve.svg`
- `assets/images/placeholders/tri-clamp-fittings.svg`
- `assets/images/placeholders/check-valve.svg`
- `assets/images/placeholders/sight-glass.svg`
- `assets/images/placeholders/applications.svg`
- `assets/images/placeholders/about-facility.svg`

To replace them:
1. Put the real image in the same folder or another folder under `assets/images/`
2. Update the matching `<img src="...">` path in the page HTML
3. Update the `alt` text to describe the real image

## Where To Replace Placeholder Contact Details

Primary shared contact details are in:
- `assets/js/site.js`

Replace these values there:
- `email`
- `whatsapp`
- `location`

Additional hardcoded placeholder contact details also appear in:
- `contact.html`
- `applications.html`
- `about.html`

Search these terms to update all remaining placeholder contact content:
- `info@example.com`
- `+86-000-0000-0000`
- `Placeholder`

## Where TODO Notes Exist

Current TODO notes are in:
- `index.html`
- `products/index.html`
- `products/sanitary-butterfly-valve.html`
- `products/sanitary-ball-valve.html`
- `products/tri-clamp-fittings.html`
- `applications.html`
- `about.html`
- `contact.html`
- `assets/js/site.js`

What the TODO notes currently cover:
- Replace placeholder hero/product/application/company images
- Replace placeholder specifications and product values
- Add real company profile and supplier details
- Replace placeholder contact details and business hours
- Connect the RFQ form to a real backend or form service
- Add real legal/business footer details
- Add dedicated detail pages later for check valve and sight glass if needed

## RFQ Form Behavior

The RFQ form currently works as a front-end demo only.

Behavior today:
- Prevents default submit
- Shows a success state on `contact.html`
- Shows inline success messages on smaller product inquiry forms

This logic is in:
- `assets/js/site.js`

Before public use, connect forms to a real service such as:
- Formspree
- Netlify Forms
- Basin
- Custom backend endpoint

## GitHub Pages Deployment

This project is already suitable for static hosting.

### Option 1: Deploy from repository root
1. Push the project to a GitHub repository
2. Open the repository on GitHub
3. Go to `Settings` -> `Pages`
4. Under `Build and deployment`, choose `Deploy from a branch`
5. Select your branch, usually `main`
6. Select folder `/ (root)`
7. Save

### Option 2: Deploy with a custom domain later
1. Configure GitHub Pages first
2. Add your domain in GitHub Pages settings
3. Add the correct DNS records with your domain provider
4. Add a `CNAME` file later if needed

## Final Checks Before Public Use

Replace these with real business information before publishing:
- Real company name details if different from demo brand
- Real email, WhatsApp, and location
- Real business hours
- Real product images
- Real factory/workshop/company images
- Real product specifications
- Real inquiry workflow / response process
- Real legal/footer details
- Real product documentation references
- Real company background and team/facility information

Only add certifications, compliance claims, or export claims if they are real and verifiable.

## Notes For Handoff

- The shared header and footer are generated by `assets/js/site.js`, so update shared nav/footer content there first.
- The three main product detail pages share the same layout pattern and can be reused for future product pages.
- `check valve` and `sight glass` currently live on the product overview page only and intentionally route inquiries to the RFQ page.
- QA screenshot PNG files in the project root are review artifacts only and should not be treated as site assets.
