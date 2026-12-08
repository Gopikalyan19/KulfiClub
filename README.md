# Kulfi Club

**Illustrated gifts, made loud.** A hand-built online shop for prints, greeting cards, homeware and stationery, designed for customers in India.

Kulfi Club is a static website: plain HTML, CSS and JavaScript, with no framework, no database and no server code. You can open it straight from your computer or upload it to any web host. Everyday content (contact details, reviews, product photos) lives in three small settings files, so most changes need no coding.

> **Status: preview store.** Browsing, the basket and the full checkout all work, but orders are saved only in the customer's own browser and are not yet sent to you. See [Known limitations](#8-known-limitations) before taking real orders.

---

## Contents

1. [At a glance](#1-at-a-glance)
2. [Quick start](#2-quick-start)
3. [Project structure](#3-project-structure)
4. [Everyday editing (no coding)](#4-everyday-editing-no-coding)
5. [Editing products, prices and delivery](#5-editing-products-prices-and-delivery)
6. [How the build works](#6-how-the-build-works)
7. [Features in detail](#7-features-in-detail)
8. [Known limitations](#8-known-limitations)
9. [Launch checklist](#9-launch-checklist)
10. [Credits and licences](#10-credits-and-licences)

---

## 1. At a glance

| | |
|---|---|
| **Pages** | Home, Shop, Product, Checkout, Our story, Contact, Help, Policies |
| **Built with** | HTML, CSS and vanilla JavaScript. Node.js is used only to regenerate pages after code changes |
| **Currency** | Indian rupees by default, with a switcher for US dollars and euros |
| **Payment options** | Cash on delivery, UPI (paid after ordering) and bank transfer (NEFT / IMPS). No payment gateway |
| **Delivery** | Standard ₹79 (free over ₹999) or Express ₹199. Cash on delivery adds ₹49 |
| **External services** | One: India Post's public PIN code lookup, used to fill in town and state |
| **Data storage** | The visitor's browser only (`localStorage`, keys prefixed `mfin-`) |

---

## 2. Quick start

**To view the site:** double-click `index.html`. Every page works offline except the PIN code lookup, which needs an internet connection.

**To publish it:** upload the whole folder to any static host, such as Netlify, Vercel, GitHub Pages, Cloudflare Pages or ordinary shared hosting. Upload these together:

- all eight `.html` files
- the entire `assets/` folder (fonts, illustrations, photos and settings)

The `_build/` folder is only needed on your own computer. It doesn't need to be uploaded.

**To change code and regenerate pages** (only needed for the changes described in [section 6](#6-how-the-build-works)):

```bash
node _build/build.js
```

This needs Node.js 18 or newer. There are no packages to install.

---

## 3. Project structure

```
Example/
|-- index.html            Home page. Also the master copy of the shared header, footer,
|                         styles, product catalogue and site-wide scripts.
|-- shop.html             Generated: the full catalogue with filters and sorting
|-- product.html          Generated: one product (product.html?id=mug)
|-- checkout.html         Generated: five-step checkout and order confirmation
|-- about.html            Generated: Our story
|-- contact.html          Generated: contact form and details
|-- help.html             Generated: FAQs, delivery, returns, order tracking
|-- policies.html         Generated: privacy, terms, cookies
|
|-- assets/
|   |-- site.js           YOUR SHOP DETAILS (edit me)
|   |-- reviews.js        REAL CUSTOMER REVIEWS (edit me)
|   |-- photos/
|   |   |-- photos.js     PRODUCT PHOTO LIST (edit me)
|   |   `-- *.jpg         your product photos
|   |-- mood/             optional lifestyle photos for the Our story page
|   |-- favicon.svg       the browser tab icon (a kulfi on a stick)
|   |-- favicon-32.png    tab icon for older browsers
|   |-- apple-touch-icon.png   icon used when the site is saved to a phone home screen
|   |-- fonts/            Young Serif, Bricolage Grotesque, Figtree (woff2)
|   `-- img/              the product and banner illustrations (SVG)
|
`-- _build/               source for the generated pages (not uploaded)
    |-- build.js          the page generator
    |-- *-main.html       the main content of each generated page
    |-- *.css / *.js      styles and scripts for each page
    `-- pages.css/js      shared by about, contact, help and policies
```

**Important:** never edit the generated pages (`shop.html`, `product.html` and so on) directly. They are rebuilt from `index.html` and `_build/`, and any direct edits are overwritten.

---

## 4. Everyday editing (no coding)

These three files are plain lists. Edit them in any text editor, save, and refresh the browser. **No rebuild is needed.**

### 4.1 Shop details: `assets/site.js`

| Setting | What it controls | If left empty |
|---|---|---|
| `email` | Footer, contact page, help messages | Hidden |
| `phone` | Footer and contact page (10-digit mobile) | Hidden |
| `whatsapp` | "WhatsApp us" links (10 digits) | Hidden |
| `hours` | When you reply to messages | Hidden |
| `upi` | Your UPI ID, shown after a UPI order | The UPI option is removed from checkout |
| `studio` | Address on the contact page and the "From" line on shipping labels | Shows the city and state only |
| `social` | Instagram, Pinterest and TikTok links | Each empty icon is hidden |
| `stockists` | Shops that sell your products | The Stockists section and links are hidden |

Nothing invented is ever shown: a blank setting simply disappears from the site.

### 4.2 Reviews: `assets/reviews.js`

Add only reviews that customers actually sent you, ideally with their permission to show their first name and city.

```js
window.REVIEWS = {
  mug: [
    { name: 'Ananya R.', city: 'Pune', stars: 5, date: '2026-11-02',
      title: 'Even better in real life', text: 'Lovely thick mug, colours are bright.' },
  ],
};
```

Star ratings, averages, the rating breakdown, the shop's rating filter, the "Top rated" sort and the average on the Our story page are all calculated from this file. Products without reviews say "No reviews yet" and invite customers to write one.

### 4.3 Product photos: `assets/photos/photos.js`

1. Put your photos in `assets/photos/`. JPG, PNG and WebP all work. Portrait photos (4:5, around 1200 x 1500 px) fit the shop cards best.
2. List the filenames next to the product's id. Every product is already listed with its name.

```js
mug: ['mug.jpg', 'mug-side.jpg', 'mug-desk.jpg'],   // Sunny waves mug
```

The first photo replaces the illustration everywhere that product appears. All listed photos appear in the product page gallery. Products without photos keep their illustration, so you can add photos one product at a time.

### 4.4 Mood photos: `assets/mood/`

The "From sketch to doormat" steps on the Our story page show a photo for each step once these files exist: `sketch.jpg`, `colour.jpg`, `print.jpg` and `pack.jpg`. A photo credit line appears automatically. Until then, the section shows text only.

---

## 5. Editing products, prices and delivery

These changes are made in code. After editing, run `node _build/build.js`.

| What | Where | Notes |
|---|---|---|
| Products, prices, options, descriptions | `index.html`, the `const P=[...]` list | `p` is the price, `was` the original price for sale items, `op` the price per option, `t` the badge (`new`, `sale`, `best`) |
| Categories on the home page | `index.html`, `const CATS=[...]` | Name, colour and illustration |
| Delivery prices and times | `_build/checkout.js`, `SHIP` | Each entry holds: id, name, timing, price, free-over amount and working days in transit |
| Cash on delivery fee | `_build/checkout.js`, `COD_FEE` | Currently ₹49 |
| Free delivery threshold | `index.html` (`thr=999`) and `_build/product.js` | Keep both in step with `SHIP` |
| Promo code | `index.html`, search for `GENZ15` | Gives 15% off |
| Product page specs and care notes | `_build/product.js`, `SPEC` | One list per category |
| Wording on the content pages | `_build/about-main.html`, `contact-main.html`, `help-main.html`, `policies-main.html` | Plain HTML |

---

## 6. How the build works

`index.html` is the master page. `_build/build.js` creates every other page from it:

1. It takes the shared header, footer, styles and scripts from `index.html`.
2. It swaps in each page's own content from `_build/<page>-main.html`.
3. It adds that page's styles and scripts (`<page>.css`, `<page>.js`).
4. It switches off home-page-only features, such as the banner carousel and countdown.

**Rebuild after editing:**

- anything in `index.html` (header, footer, styles, products, prices)
- anything in `_build/`

**No rebuild needed after editing:**

- `assets/site.js`, `assets/reviews.js` or `assets/photos/photos.js`
- image files in `assets/`

---

## 7. Features in detail

**Shopping**
- Home banner carousel, category circles, product grid with quick view, a wishlist and a slide-out basket
- Shop page with category, highlight, price and rating filters. The filters are saved in the page address, so filtered views can be shared
- Product pages with a photo gallery and hover zoom, option pricing and a sticky "Add to basket" bar on mobile
- A PIN code delivery checker on each product, showing estimated dates and cash on delivery availability

**Checkout: "Pack a parcel"**
- Five steps, one at a time: You, Address, Delivery, Gift, Pay. Each step is checked before moving on, with friendly error messages
- A shipping label that fills in live as the customer types, next to a receipt showing the order and totals
- The address step starts with the PIN code and fills in town and state. Looked-up post office names are offered as suggestions in the Area field
- An optional gift note with a choice of card colours and a live preview
- A short "sealing the parcel" animation, then a confirmation page with the order stamp, a delivery journey and payment instructions
- Order numbers look like `KC-12345`. The Help page can look up orders placed in the same browser

**Accessibility and comfort**
- Every control works with the keyboard, has a visible focus outline and a proper label
- All animation is turned off for visitors whose device asks for reduced motion
- Layouts are tested at phone, tablet and desktop widths

---

## 8. Known limitations

| Limitation | What it means | Fix |
|---|---|---|
| Orders stay in the browser | You do not receive orders placed on the site | Send each order to a Google Sheet, email or WhatsApp, or move checkout to a platform such as Shopify or Dukaan |
| Forms do not send | The contact, newsletter and review requests show a thank-you message only | Connect a form service such as Formspree or Google Forms |
| No stock tracking | Every product always shows as in stock | Add stock counts once orders reach you |
| Policies are templates | The privacy, terms and returns text is general wording | Have it reviewed for your business (GST, the Consumer Protection Act and the DPDP Act) |
| The PIN lookup depends on India Post | If their service is unavailable, only the state is filled in | Not needed: customers can still type their town |

The checkout shows a "Demo checkout" note and the footer says "Preview store" until the first limitation is fixed. Keep both until orders actually reach you.

---

## 9. Launch checklist

- [ ] Fill in `assets/site.js`: email, phone, WhatsApp, UPI ID, studio address and social links
- [ ] Add real product photos in `assets/photos/` and list them in `photos.js`
- [ ] Check every product name, price and description in `index.html`
- [ ] Set up order delivery (see [Known limitations](#8-known-limitations))
- [ ] Remove the "Demo checkout" and "Preview store" notes once orders reach you
- [ ] Have the policies reviewed
- [ ] Run `node _build/build.js`, then click through every page on a phone and a computer
- [ ] Upload all the `.html` files and the `assets/` folder to your host

---

## 10. Credits and licences

- **Fonts:** [Young Serif](https://fonts.google.com/specimen/Young+Serif), [Bricolage Grotesque](https://fonts.google.com/specimen/Bricolage+Grotesque) and [Figtree](https://fonts.google.com/specimen/Figtree), all under the SIL Open Font License.
- **Illustrations:** original SVG artwork made for this project.
- **Mood photos (optional):** from [Unsplash](https://unsplash.com), under the Unsplash License. Credit lines appear on the Our story page.
- **PIN code data:** [India Post's public PIN code API](https://api.postalpincode.in), queried from the visitor's browser.
"# KulfiClub" 
