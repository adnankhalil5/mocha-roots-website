# Mokha Roots Website Blueprint

## Project Overview

Mokha Roots is a Dubai-based specialty coffee concept built on their own coffee farms in the highlands of Yemen. The website will showcase their journey from farm to cup, their roasting process, and their flagship café in Dubai. It will be a single-page application (SPA) feel using Next.js, with distinct sections implemented as modular components.

## Tech Stack

- **Framework**: Next.js (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Deployment**: Vercel (Recommended)

## Assets

All main images are located directly in the `public/` folder. Gallery images are located in `public/gallery/`.

## Page Structure

Single page (`app/page.tsx`) composed of the following sections/components.

### 1. Hero Section ("From Yemen to Dubai")

- **Component**: `HeroSection`
- **Image**: `hero.jpg`
- **Visual**: Sunrise over Haraz terraces fading into the Dubai Fountain skyline.
- **Content**:
  - Heading: "From the Peaks of Yemen to the Heart of Dubai"
  - Subheading: "Mokha Roots is where heritage, craftsmanship, and culinary artistry meet. Grown on our own farms in Yemen. Roasted in Dubai. Served fresh in our all-day dining café."
  - CTA Buttons: [Visit the Café], [Shop Coffee]

### 2. The Story ("Our Roots")

- **Component**: `StorySection`
- **Image**: `ourroots.jpg`
- **Heading**: "Born from the mountains. Built for the world."
- **Body**:
  - "Mokha Roots was created to bring Yemen’s legendary coffee story back to life — from the ancient port of Mokha to today’s modern Dubai."
  - "We own our coffee farms in the highlands of eastern Haraz, Yemen — where trees grow at 2,600 meters above sea level, nurtured by pure mountain air and volcanic soil. Every bean we roast carries that origin in its soul."
  - "What began as a family passion has evolved into a Dubai-based coffee house that celebrates authenticity, flavor, and culture — bridging centuries of Yemeni coffee heritage with contemporary café dining."

### 3. Our Farms ("From Tree to Cup")

- **Component**: `FarmsSection`
- **Image**: `2600.jpg`
- **Heading**: "Grown in Yemen’s highlands. Harvested with heart."
- **Body**:
  - "At over 2,600 meters above sea level, our Jabal Bunn Estate in Haraz is one of Yemen’s highest coffee farms. Each coffee tree is handpicked, naturally dried under the sun, and processed using careful fermentation techniques that highlight floral sweetness, bright acidity, and layered depth."
  - "We partner directly with smallholder farmers who share our commitment to quality and sustainability. No brokers. No shortcuts. Just pure traceability from the mountain to your cup."
  - CTA Button: [Explore Our Farms]

### 4. The Roastery ("Crafted in Dubai")

- **Component**: `RoasterySection`
- **Image**: `roost.jpg`
- **Heading**: "Where precision meets passion."
- **Body**:
  - "In Dubai, we roast our beans in small batches to bring out their true character. Every roast profile is designed to express the terroir of each Yemeni microlot — from jasmine and stone fruit aromatics to the rich honeyed body that defines our high-altitude coffees."
  - "Our roasting philosophy balances science and art — precision curves, sensory cupping, and relentless pursuit of sweetness and clarity."
  - CTA Button: [Shop Our Beans]

### 5. Café & All-Day Dining ("Experience Mokha Roots")

- **Component**: `CafeDiningSection`
- **Image**: `cafescene.jpg`
- **Heading**: "Not just coffee. A destination."
- **Body**:
  - "Our flagship café in Downtown Dubai overlooks the Burj Khalifa and The Dubai Fountain — a space designed for connection, creativity, and culture."
  - "We serve specialty Yemeni coffee alongside an all-day dining menu inspired by both Middle Eastern tradition and global comfort food."
  - "Signature creations like our Bint Al Sahn Croissant with Sidr Honey, Harazi Sunset Pour-Over, and Qishr Revival Latte bring a new expression of Yemeni flavor to the city’s modern palate."
  - CTA Buttons: [See Menu], [Book a Table]

### 6. E-Commerce ("Shop Coffee & Merchandise")

- **Component**: `EcommerceSection`
- **Heading**: "Bring Yemen home."
- **Body**:
  - "Taste the mountains of Yemen wherever you are."
  - "Browse our curated range of roasted beans, microlots, and exclusive Mokha Roots blends — all roasted in Dubai using freshly imported green coffee from our own estate."
  - List:
    - Single-Origin Microlots: Rare, traceable lots from Haraz and Al-A’amil.
    - Espresso Blends: Crafted for balance, body, and milk pairing.
    - Merchandise: Premium accessories, brewing gear, and Mokha Roots apparel.
  - CTA Buttons: [Shop Now], [Wholesale Enquiries]

### 7. Gallery ("Moments & Places")

- **Component**: `GallerySection`
- **Images Source**: `public/gallery/` (Display all images from this folder)
- **Heading**: "Every image tells a story."
- **Body**:
  - "From the terraces of Haraz to the heart of Dubai, Mokha Roots is a journey of soil, sun, and soul. Explore our visual gallery of farms, roasting, and café life."
  - CTA Button: [Explore Gallery]

### 8. Visit Us ("Downtown Dubai")

- **Component**: `VisitUsSection`
- **Heading**: "Find Us at the Heart of the City"
- **Body**:
  - "Mokha Roots Café & Roastery"
  - "Dubai Fountain Promenade — Facing Burj Khalifa"
  - "Open Daily: 8:00 AM – 11:00 PM"
  - "Phone: +971 509336053"
  - "Email: qusai@mokharoots.ae"
- **Features**:
  - Google Map Embed
  - CTA Button: [Get Directions]

### 9. Footer

- **Component**: `Footer`
- Standard footer content (Social Links, Copyright, Quick Links).

## Directory Structure Plan

```
/
├── public/
│   ├── hero.jpg
│   ├── ourroots.jpg
│   ├── 2600.jpg
│   ├── roost.jpg
│   ├── cafescene.jpg
│   └── gallery/
│       └── [gallery_images...]
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── HeroSection.tsx
│   │   ├── StorySection.tsx
│   │   ├── FarmsSection.tsx
│   │   ├── RoasterySection.tsx
│   │   ├── CafeDiningSection.tsx
│   │   ├── EcommerceSection.tsx
│   │   ├── GallerySection.tsx
│   │   ├── VisitUsSection.tsx
│   │   └── Footer.tsx
│   └── lib/
│       └── utils.ts
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```
