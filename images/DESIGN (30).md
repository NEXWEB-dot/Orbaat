---
version: alpha
name: Rawaha Perfumes
description: A premium fragrance e-commerce site specializing in signature scents and impressions, featuring a sophisticated dark-themed aesthetic with a focus on high-quality product photography.
colors:
  primary: "#986133"
  background: "#ffffff"
  text-main: "#000000"
  accent: "#6707cc"
  border: "#e1e1e1"
typography:
  family-main: "DM Sans"
  family-secondary: "Jost"
  size-base: "16px"
  size-sm: "13px"
  weight-medium: 500
  weight-semibold: 600
spacing:
  container-padding: "15px"
  item-gap: "10px"
rounded:
  default: "4px"
  pill: "50px"
components:
  product-card:
    background: "{colors.background}"
    border: "1px solid {colors.border}"
    text-align: "center"
  button-primary:
    background: "{colors.primary}"
    color: "#ffffff"
    text-transform: "uppercase"
---

## Overview
Rawaha is an elegant e-commerce platform dedicated to luxury fragrances. The visual identity is defined by a clean, high-contrast layout that balances minimalist white spaces with warm earthy tones (notably bronze/tan). The site uses a high-density product grid with sophisticated hover effects, such as image zooming and alternate view swaps, creating a tactile and premium shopping experience. The tone is professional, inviting, and focused on artisanal quality.

## Colors
The palette relies on a stark white background to allow product imagery to stand out. The primary brand color is a rich tan/bronze hex `#986133`, used for semantic price markers and key highlights. Deep blacks are used for typography and icons to ensure legibility. An accent scheme for announcement bars and specific UI states utilizes a deep violet `#6707cc`. Border colors are kept light and subtle to define sections without adding visual clutter.

## Typography
The site utilizes a dual-font system. **DM Sans** serves as the primary typeface for product titles and body copy, chosen for its modern geometric clarity. **Jost** is used for secondary elements and branding. The hierarchy is established through weight variation rather than drastic size changes, with titles using medium (500) or semibold (600) weights. Prices often feature a specific bronze color to distinguish them from descriptive text.

## Layout
The layout follows a responsive grid system. On desktop, product carousels show up to five items, scaling down to three on tablets and two on mobile devices. Standardized container widths ensure content alignment, with a baseline horizontal padding of 15px. Sections are separated by generous vertical whitespace to maintain a luxury feel. Navigation is centered around a sticky header and fly-out drawer menus for search and account access.

## Elevation & Depth
The design is largely flat, eschewing heavy drop shadows for a clean "printed" look. Depth is primarily achieved through layering and color contrast—specifically the use of modal overlays and side drawers that dim the background. Image hover effects (zoom and swap) provide a sense of interaction depth without physical elevation cues.

## Shapes
Rounded corners are applied conservatively, with a small 4px radius on product cards and buttons to soften the interface without losing its modern edge. Circular shapes are reserved for specific functional icons like pagination dots, color swatches, and small notification badges. Input fields and larger containers maintain crisp, rectangular profiles.

## Components
- **Product Card**: Features a vertical stack with an aspect-ratio-controlled image container, title, and price range. Includes a "Quick Add" or "Add to Cart" button within the card info area.
- **Announcement Bar**: A thin, high-contrast bar at the top of the viewport for scrolling promotions.
- **Drawer (Sidebar)**: Slide-out panels for Cart, Login, and Search that use a dimmed backdrop and centered content alignment.
- **Slider/Carousel**: Custom `hdt-slider` components with minimal chevron navigation and bottom dot indicators.

## Do's and Don'ts
- **Do**: Use high-resolution photography with consistent backgrounds for products.
- **Do**: Maintain the bronze `#986133` for price units and size markers.
- **Don't**: Use heavy shadows or gradients on buttons; keep them solid and flat.
- **Don't**: Overcrowd the grid; ensure the 10px item spacing is respected to prevent visual noise.

## Accessibility
The site implements semantic HTML tags including `<h1 class="hdt-hidden">` for SEO and screen readers without cluttering the visual UI. Images include `alt` text descriptions. Interactive elements like buttons and links have clearly defined `aria-label` attributes. Contrast is maintained through black text on white backgrounds, though some bronze-on-white text should be monitored for color contrast compliance. Focus states are managed through the `no-js` and `hdt-pr-img__effect-zoom` classes to ensure keyboard navigability.

## Assets
- **Image**: http://buyrawaha.com/cdn/shop/files/Rawaha-Logo.webp?v=1663071802 — Main branding logo used in header and social meta.
- **Image**: https://buyrawaha.com/100 — Metadata image width asset.
- **Image**: https://buyrawaha.com/87 — Metadata image height asset.
- **Font**: https://buyrawaha.com/cdn/fonts/dm_sans/dmsans_i1.59295eaf695d761f0e0016341f1491715251d53d.woff2 — DM Sans Italic weight 100.
- **Font**: https://buyrawaha.com/cdn/fonts/dm_sans/dmsans_n4.ec80bd4dd7e1a334c969c265873491ae56018d72.woff2 — DM Sans Regular weight 400.
- **Font**: https://buyrawaha.com/cdn/fonts/jost/jost_n1.546362ec0aa4045fdc2721192f7d2462716cc7d1.woff2 — Jost weight 100.
- **Image**: https://buyrawaha.com/cdn/shop/files/1-65.jpg?v=1757055582&width=3751 — Roman Leather Top product image.
- **Image**: https://buyrawaha.com/cdn/shop/files/367b98e5-3e1a-4909-8bc9-00ebf1b39cb0.jpg?v=1782746274&width=1080 — Mortal Skin product image.
- **Image**: https://buyrawaha.com/cdn/shop/files/Signature-50-ml-Bundle-01.jpg?v=1784630527&width=1080 — 2 Signature Perfumes Bundle.
- **Image**: https://buyrawaha.com/cdn/shop/files/Signature-50-ml-Bundle-02.jpg?v=1784630553&width=1080 — 3 Signature Perfumes Bundle.
- **Image**: https://buyrawaha.com/cdn/shop/files/WhatsAppImage2026-06-20at1.31.38PM.jpg?v=1781962174&width=1080 — Goldea Bvlgari product image.
- **Icon**: https://buyrawaha.com/cdn/shop/files/Rawaha_Square_Logo_8610d3e1-1cae-457e-ab5b-5ef4ebd1fb4e.png?crop=center&height=32&v=1776951534&width=32 — Favicon icon.
- **Icon**: https://buyrawaha.com/cdn/shop/files/Rawaha_Square_Logo_8610d3e1-1cae-457e-ab5b-5ef4ebd1fb4e.png?crop=center&height=48&v=1776951534&width=48 — Apple touch icon.
- **Asset Note**: Additional font weights for DM Sans (100-900) and Jost (100-300) are loaded to support the site's flexible typographic hierarchy. Numerous responsive image variants (165w to 940w) are utilized for product displays.

- **Font**: https://buyrawaha.com/cdn/fonts/dm_sans/dmsans_i1.e6e1158895e2b68579484cbfdf1415a41a9f18ac.woff — contexts: html inline style url()
- **Font**: https://buyrawaha.com/cdn/fonts/dm_sans/dmsans_i2.7e3da4e8d5ee5c0747cf79aa905979100ec1d222.woff2 — contexts: html inline style url()
- **Font**: https://buyrawaha.com/cdn/fonts/dm_sans/dmsans_i2.eeddf64845043b52672ee7f19bcf7938418676de.woff — contexts: html inline style url()
- **Font**: https://buyrawaha.com/cdn/fonts/dm_sans/dmsans_i3.b485aa24a097d5067a26fc4100ad5d538e05ee39.woff — contexts: html inline style url()
- **Font**: https://buyrawaha.com/cdn/fonts/dm_sans/dmsans_i3.cf32206a8995abc7c8c1c761d4057a4728acd370.woff2 — contexts: html inline style url()
- **Font**: https://buyrawaha.com/cdn/fonts/dm_sans/dmsans_i4.403fe28ee2ea63e142575c0aa47684d65f8c23a0.woff — contexts: html inline style url()
- **Font**: https://buyrawaha.com/cdn/fonts/dm_sans/dmsans_i4.b8fe05e69ee95d5a53155c346957d8cbf5081c1a.woff2 — contexts: html inline style url()
- **Font**: https://buyrawaha.com/cdn/fonts/dm_sans/dmsans_i5.8654104650c013677e3def7db9b31bfbaa34e59a.woff2 — contexts: html inline style url()
- **Font**: https://buyrawaha.com/cdn/fonts/dm_sans/dmsans_i5.a0dc844d8a75a4232f255fc600ad5a295572bed9.woff — contexts: html inline style url()
- **Font**: https://buyrawaha.com/cdn/fonts/dm_sans/dmsans_i6.9b760cc5bdd17b4de2c70249ba49bd707f27a31b.woff — contexts: html inline style url()
- **Font**: https://buyrawaha.com/cdn/fonts/dm_sans/dmsans_i6.b7d5b35c5f29523529e1bf4a3d0de71a44a277b6.woff2 — contexts: html inline style url()
- **Font**: https://buyrawaha.com/cdn/fonts/dm_sans/dmsans_i7.52b57f7d7342eb7255084623d98ab83fd96e7f9b.woff2 — contexts: html inline style url()
- **Font**: https://buyrawaha.com/cdn/fonts/dm_sans/dmsans_i7.d5e14ef18a1d4a8ce78a4187580b4eb1759c2eda.woff — contexts: html inline style url()
- **Font**: https://buyrawaha.com/cdn/fonts/dm_sans/dmsans_i8.e30277b7a5c1a35a4d69e25f86922fdbef8e1fc5.woff — contexts: html inline style url()
- **Font**: https://buyrawaha.com/cdn/fonts/dm_sans/dmsans_i8.e520c55e5c6370aea0a21d4bdb5c2b8ca13e9666.woff2 — contexts: html inline style url()
- **Font**: https://buyrawaha.com/cdn/fonts/dm_sans/dmsans_i9.5ce25a41b9929fbb5516b9c2b8411cc4455a2cfe.woff2 — contexts: html inline style url()
- **Font**: https://buyrawaha.com/cdn/fonts/dm_sans/dmsans_i9.7b336a6efe393aa0f9da87bcb24c35f5ca81b71f.woff — contexts: html inline style url()
- **Font**: https://buyrawaha.com/cdn/fonts/dm_sans/dmsans_n1.504f53511fe3603bb04cdd33e5dc389e197c8fdf.woff — contexts: html inline style url()
- **Font**: https://buyrawaha.com/cdn/fonts/dm_sans/dmsans_n1.580389dc4df7a79b9eaf149851cb60b3e1bb8dfc.woff2 — contexts: html inline style url()
- **Font**: https://buyrawaha.com/cdn/fonts/dm_sans/dmsans_n2.2a86a7afa1597cb5b1eb57ace2371d15788a817a.woff — contexts: html inline style url()
- **Font**: https://buyrawaha.com/cdn/fonts/dm_sans/dmsans_n2.62da6f76f63c8a7e03653d4230d72820e9fc419f.woff2 — contexts: html inline style url()
- **Font**: https://buyrawaha.com/cdn/fonts/dm_sans/dmsans_n3.0c324a11de656e0e3f656188ad5de9ff34f70c04.woff — contexts: html inline style url()
- **Font**: https://buyrawaha.com/cdn/fonts/dm_sans/dmsans_n3.d218434bb518134511e5205d90c23cfb8a1b261b.woff2 — contexts: html inline style url()
- **Font**: https://buyrawaha.com/cdn/fonts/dm_sans/dmsans_n4.87bdd914d8a61247b911147ae68e754d695c58a6.woff — contexts: html inline style url()
- **Font**: https://buyrawaha.com/cdn/fonts/dm_sans/dmsans_n5.8a0f1984c77eb7186ceb87c4da2173ff65eb012e.woff2 — contexts: html inline style url()
- **Font**: https://buyrawaha.com/cdn/fonts/dm_sans/dmsans_n5.9ad2e755a89e15b3d6c53259daad5fc9609888e6.woff — contexts: html inline style url()
- **Font**: https://buyrawaha.com/cdn/fonts/dm_sans/dmsans_n6.355605667bef215872257574b57fc097044f7e20.woff — contexts: html inline style url()
- **Font**: https://buyrawaha.com/cdn/fonts/dm_sans/dmsans_n6.70a2453ea926d613c6a2f89af05180d14b3a7c96.woff2 — contexts: html inline style url()
- **Font**: https://buyrawaha.com/cdn/fonts/dm_sans/dmsans_n7.97e21d81502002291ea1de8aefb79170c6946ce5.woff2 — contexts: html inline style url()
- **Font**: https://buyrawaha.com/cdn/fonts/dm_sans/dmsans_n7.af5c214f5116410ca1d53a2090665620e78e2e1b.woff — contexts: html inline style url()
- **Font**: https://buyrawaha.com/cdn/fonts/dm_sans/dmsans_n8.9f553196c0ff5b7974586d2d89b9e478d4bc5e82.woff2 — contexts: html inline style url()
- **Font**: https://buyrawaha.com/cdn/fonts/dm_sans/dmsans_n8.ad7c872105784d933f0af62ff70a7c467eb80a37.woff — contexts: html inline style url()
- **Font**: https://buyrawaha.com/cdn/fonts/dm_sans/dmsans_n9.b3041e685277b37dd1a0616e38b2ba54fad1c7be.woff2 — contexts: html inline style url()
- **Font**: https://buyrawaha.com/cdn/fonts/dm_sans/dmsans_n9.cd8de346b19f88bf8e8101604a37f395c535056b.woff — contexts: html inline style url()
- **Font**: https://buyrawaha.com/cdn/fonts/jost/jost_i1.7acf1f4df24d6c94874ab29dbc10ddec8b9782ca.woff — contexts: html inline style url()
- **Font**: https://buyrawaha.com/cdn/fonts/jost/jost_i1.7b0ff29ba95029edc5dd0df19002b72e6077fc6b.woff2 — contexts: html inline style url()
- **Font**: https://buyrawaha.com/cdn/fonts/jost/jost_i2.007e8477891007f859cef1c7d7598297ed5cbf7e.woff2 — contexts: html inline style url()
- **Font**: https://buyrawaha.com/cdn/fonts/jost/jost_i2.0a4291167079107154175e3d8634fb971f240b66.woff — contexts: html inline style url()
- **Font**: https://buyrawaha.com/cdn/fonts/jost/jost_n1.9b0529f29bfd479cc9556e047a2bf95152767216.woff — contexts: html inline style url()
- **Font**: https://buyrawaha.com/cdn/fonts/jost/jost_n2.14a8a4441af24e1b5d8eda76eb6dd1ab6bfedf1f.woff — contexts: html inline style url()
- **Font**: https://buyrawaha.com/cdn/fonts/jost/jost_n2.7cf1d5ada8e7e487a344a1a211c13526576e9c10.woff2 — contexts: html inline style url()
- **Image**: https://buyrawaha.com/cdn/shop/files/1-65.jpg?v=1757055582&amp;width=165 — contexts: img[srcset] | notes: Roman Leather Top - Impression of Tuscan Leather
- **Image**: https://buyrawaha.com/cdn/shop/files/1-65.jpg?v=1757055582&amp;width=360 — contexts: img[srcset] | notes: Roman Leather Top - Impression of Tuscan Leather
- **Image**: https://buyrawaha.com/cdn/shop/files/1-65.jpg?v=1757055582&amp;width=3751 — contexts: img[src] | notes: Roman Leather Top - Impression of Tuscan Leather
- **Image**: https://buyrawaha.com/cdn/shop/files/1-65.jpg?v=1757055582&amp;width=533 — contexts: img[srcset] | notes: Roman Leather Top - Impression of Tuscan Leather
- **Image**: https://buyrawaha.com/cdn/shop/files/1-65.jpg?v=1757055582&amp;width=668 — contexts: img[srcset] | notes: Roman Leather Top - Impression of Tuscan Leather
- **Image**: https://buyrawaha.com/cdn/shop/files/1-65.jpg?v=1757055582&amp;width=720 — contexts: img[srcset] | notes: Roman Leather Top - Impression of Tuscan Leather
- **Image**: https://buyrawaha.com/cdn/shop/files/1-65.jpg?v=1757055582&amp;width=940 — contexts: img[srcset] | notes: Roman Leather Top - Impression of Tuscan Leather
- **Image**: https://buyrawaha.com/cdn/shop/files/367b98e5-3e1a-4909-8bc9-00ebf1b39cb0.jpg?v=1782746274&amp;width=1080 — contexts: img[src] | notes: Mortal – Mortal Skin
- **Image**: https://buyrawaha.com/cdn/shop/files/367b98e5-3e1a-4909-8bc9-00ebf1b39cb0.jpg?v=1782746274&amp;width=165 — contexts: img[srcset] | notes: Mortal – Mortal Skin
- **Image**: https://buyrawaha.com/cdn/shop/files/367b98e5-3e1a-4909-8bc9-00ebf1b39cb0.jpg?v=1782746274&amp;width=360 — contexts: img[srcset] | notes: Mortal – Mortal Skin
- **Image**: https://buyrawaha.com/cdn/shop/files/367b98e5-3e1a-4909-8bc9-00ebf1b39cb0.jpg?v=1782746274&amp;width=533 — contexts: img[srcset] | notes: Mortal – Mortal Skin
- **Image**: https://buyrawaha.com/cdn/shop/files/367b98e5-3e1a-4909-8bc9-00ebf1b39cb0.jpg?v=1782746274&amp;width=668 — contexts: img[srcset] | notes: Mortal – Mortal Skin
- **Image**: https://buyrawaha.com/cdn/shop/files/367b98e5-3e1a-4909-8bc9-00ebf1b39cb0.jpg?v=1782746274&amp;width=720 — contexts: img[srcset] | notes: Mortal – Mortal Skin
- **Image**: https://buyrawaha.com/cdn/shop/files/367b98e5-3e1a-4909-8bc9-00ebf1b39cb0.jpg?v=1782746274&amp;width=940 — contexts: img[srcset] | notes: Mortal – Mortal Skin
- **Image**: https://buyrawaha.com/cdn/shop/files/Rawaha-Logo.webp?v=1663071802 — contexts: meta[og:image:secure_url]
- **Image**: https://buyrawaha.com/cdn/shop/files/Signature-50-ml-Bundle-01.jpg?v=1784630527&amp;width=1080 — contexts: img[src] | notes: 2 Signature Perfumes Bundle 50ml
- **Image**: https://buyrawaha.com/cdn/shop/files/Signature-50-ml-Bundle-01.jpg?v=1784630527&amp;width=165 — contexts: img[srcset] | notes: 2 Signature Perfumes Bundle 50ml
- **Image**: https://buyrawaha.com/cdn/shop/files/Signature-50-ml-Bundle-01.jpg?v=1784630527&amp;width=360 — contexts: img[srcset] | notes: 2 Signature Perfumes Bundle 50ml
- **Image**: https://buyrawaha.com/cdn/shop/files/Signature-50-ml-Bundle-01.jpg?v=1784630527&amp;width=533 — contexts: img[srcset] | notes: 2 Signature Perfumes Bundle 50ml
- **Image**: https://buyrawaha.com/cdn/shop/files/Signature-50-ml-Bundle-01.jpg?v=1784630527&amp;width=668 — contexts: img[srcset] | notes: 2 Signature Perfumes Bundle 50ml
- **Image**: https://buyrawaha.com/cdn/shop/files/Signature-50-ml-Bundle-01.jpg?v=1784630527&amp;width=720 — contexts: img[srcset] | notes: 2 Signature Perfumes Bundle 50ml
- **Image**: https://buyrawaha.com/cdn/shop/files/Signature-50-ml-Bundle-01.jpg?v=1784630527&amp;width=940 — contexts: img[srcset] | notes: 2 Signature Perfumes Bundle 50ml
- **Image**: https://buyrawaha.com/cdn/shop/files/Signature-50-ml-Bundle-02.jpg?v=1784630553&amp;width=1080 — contexts: img[src] | notes: 3 Signature Perfumes Bundle 50ml
- **Image**: https://buyrawaha.com/cdn/shop/files/Signature-50-ml-Bundle-02.jpg?v=1784630553&amp;width=165 — contexts: img[srcset] | notes: 3 Signature Perfumes Bundle 50ml
- **Image**: https://buyrawaha.com/cdn/shop/files/Signature-50-ml-Bundle-02.jpg?v=1784630553&amp;width=360 — contexts: img[srcset] | notes: 3 Signature Perfumes Bundle 50ml
- **Image**: https://buyrawaha.com/cdn/shop/files/Signature-50-ml-Bundle-02.jpg?v=1784630553&amp;width=533 — contexts: img[srcset] | notes: 3 Signature Perfumes Bundle 50ml
- **Image**: https://buyrawaha.com/cdn/shop/files/Signature-50-ml-Bundle-02.jpg?v=1784630553&amp;width=668 — contexts: img[srcset] | notes: 3 Signature Perfumes Bundle 50ml
- **Image**: https://buyrawaha.com/cdn/shop/files/Signature-50-ml-Bundle-02.jpg?v=1784630553&amp;width=720 — contexts: img[srcset] | notes: 3 Signature Perfumes Bundle 50ml
- **Image**: https://buyrawaha.com/cdn/shop/files/Signature-50-ml-Bundle-02.jpg?v=1784630553&amp;width=940 — contexts: img[srcset] | notes: 3 Signature Perfumes Bundle 50ml
- **Image**: https://buyrawaha.com/cdn/shop/files/WhatsAppImage2026-06-20at1.31.38PM.jpg?v=1781962174&amp;width=1080 — contexts: img[src] | notes: Goldea - Bvlgari Goldea
- **Image**: https://buyrawaha.com/cdn/shop/files/WhatsAppImage2026-06-20at1.31.38PM.jpg?v=1781962174&amp;width=165 — contexts: img[srcset] | notes: Goldea - Bvlgari Goldea
- **Image**: https://buyrawaha.com/cdn/shop/files/WhatsAppImage2026-06-20at1.31.38PM.jpg?v=1781962174&amp;width=360 — contexts: img[srcset] | notes: Goldea - Bvlgari Goldea
- **Image**: https://buyrawaha.com/cdn/shop/files/WhatsAppImage2026-06-20at1.31.38PM.jpg?v=1781962174&amp;width=533 — contexts: img[srcset] | notes: Goldea - Bvlgari Goldea
- **Image**: https://buyrawaha.com/cdn/shop/files/WhatsAppImage2026-06-20at1.31.38PM.jpg?v=1781962174&amp;width=668 — contexts: img[srcset] | notes: Goldea - Bvlgari Goldea
- **Image**: https://buyrawaha.com/cdn/shop/files/WhatsAppImage2026-06-20at1.31.38PM.jpg?v=1781962174&amp;width=720 — contexts: img[srcset] | notes: Goldea - Bvlgari Goldea
- **Image**: https://buyrawaha.com/cdn/shop/files/WhatsAppImage2026-06-20at1.31.38PM.jpg?v=1781962174&amp;width=940 — contexts: img[srcset] | notes: Goldea - Bvlgari Goldea