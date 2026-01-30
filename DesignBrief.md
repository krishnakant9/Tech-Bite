# TECH BLOG DESIGN BRIEF - GADGET FOCUS

## 1. SITE PURPOSE & NICHE

- **Primary Focus:** Budget gadget reviews (phones, laptops, earphones)
- **Target Audience:** Indian consumers, age 18-35, budget ₹15K-25K
- **Goal:** Help users make informed purchase decisions
- **NOT a blog about:** Software tutorials, AI news, developer content, coding

## 2. CONTENT TYPES (BE SPECIFIC)

✅ Product reviews (phones, laptops, earphones, smartwatches)
✅ Buying guides ("Best phones under ₹25K")
✅ Comparison articles ("iPhone vs Android")
✅ Unboxing content
✅ Tech news (ONLY about new gadget launches)

❌ Software tutorials
❌ AI/ML technical content
❌ Developer guides
❌ Coding articles

## 3. DESIGN REFERENCE SITES

Copy the design DNA from these sites:

- **Wirecutter** (wirecutter.com) - Clean product focus
- **RTINGS** (rtings.com) - Data-driven reviews
- **GSMArena** (gsmarena.com) - Mobile-focused layout
- **The Verge** (theverge.com/reviews) - Modern tech aesthetic

NOT like:

- TechCrunch (too news-heavy)
- Medium (too text-heavy)
- Dev.to (developer-focused)

## 4. VISUAL STYLE

### Color Palette

```css
Primary: #2563eb (Modern Blue)
Accent: #f97316 (Orange for CTAs)
Background: #ffffff (Clean white)
Text: #1f2937 (Dark gray, not black)
Cards: #f8fafc (Light gray background)
```

### Typography

```css
Headings: Inter, 700 weight
Body: Inter, 400 weight
Size: 16px base (mobile), 18px (desktop)
Line height: 1.7 (very readable)
```

### Layout Principles

- **Card-based design** (every product is a card)
- **Large product images** (16:9 ratio, high quality)
- **White space** (not cramped)
- **Mobile-first** (70% traffic is mobile)
- **Fast loading** (< 2 seconds)

## 5. HOMEPAGE STRUCTURE

REQUIRED sections in this order:

```
┌────────────────────────────────────────────────────────┐
│ 1. NAVIGATION BAR (sticky)                             │
│    Logo | Phones | Laptops | Earphones | Reviews      │
├────────────────────────────────────────────────────────┤
│ 2. HERO SECTION                                        │
│    Featured Review Slider (3 latest reviews)          │
│    Large image + title + short excerpt + CTA          │
├────────────────────────────────────────────────────────┤
│ 3. CATEGORY QUICK ACCESS                              │
│    [Phones] [Laptops] [Earphones] [Smartwatches]     │
├──────────────────────┬─────────────────────────────────┤
│ 4. LATEST REVIEWS    │ 5. SIDEBAR                      │
│    (3 column grid)   │    - Best Deals Today          │
│    Product cards     │    - Most Popular Reviews      │
│    with images       │    - Newsletter Signup         │
│                      │    - Price Alerts              │
├──────────────────────┴─────────────────────────────────┤
│ 6. BUYING GUIDES (horizontal scroll)                  │
│    "Best Phones Under ₹25K" "Best Laptops 2026"      │
├────────────────────────────────────────────────────────┤
│ 7. FOOTER                                              │
│    Links | Social | About | Contact                   │
└────────────────────────────────────────────────────────┘
```

## 6. ARTICLE PAGE STRUCTURE

```
┌────────────────────────────────────────────────────────┐
│ Breadcrumb: Home > Phones > Samsung Galaxy M54        │
├────────────────────────────────────────────────────────┤
│ PRODUCT HERO                                           │
│ - Large product image (left, 50%)                     │
│ - Product name, price, specs summary (right, 50%)     │
│ - "Buy on Amazon" button (prominent)                  │
├──────────────────────┬─────────────────────────────────┤
│ REVIEW CONTENT       │ STICKY SIDEBAR                  │
│                      │                                 │
│ - Table of Contents  │ - Quick Specs Card             │
│ - Pros & Cons        │ - Price Comparison Table       │
│ - Design Section     │ - Where to Buy Links           │
│ - Performance        │ - Related Products             │
│ - Camera             │ - Newsletter                   │
│ - Battery            │                                 │
│ - Verdict            │                                 │
├──────────────────────┴─────────────────────────────────┤
│ SIMILAR PRODUCTS (4 cards)                            │
│ "You might also like..."                              │
└────────────────────────────────────────────────────────┘
```

## 7. PRODUCT CARD DESIGN (Critical!)

Every product card MUST have:

```html
<div class="product-card">
  <!-- Large Image (16:9) -->
  <img src="product.jpg" alt="Product name" />

  <!-- Category Badge -->
  <span class="category-badge">Smartphones</span>

  <!-- Product Name -->
  <h3>Samsung Galaxy M54 5G</h3>

  <!-- Quick Specs -->
  <ul class="specs-quick">
    <li>Snapdragon 7 Gen 2</li>
    <li>8GB RAM</li>
    <li>₹23,999</li>
  </ul>

  <!-- Star Rating -->
  <div class="rating">⭐⭐⭐⭐½ (4.5/5)</div>

  <!-- Excerpt -->
  <p class="excerpt">Best camera in its price range...</p>

  <!-- CTA Buttons -->
  <div class="actions">
    <button>Read Review</button>
    <button>Check Price</button>
  </div>
</div>
```

## 8. COMPONENTS TO CREATE

Priority order for AI generation:

1. **Product Card Component** (most important)
2. **Navigation Header** (with categories)
3. **Product Hero Section** (for review pages)
4. **Comparison Table** (for vs articles)
5. **Specs Card** (technical details)
6. **Footer** (with links)
7. **Review Score Card** (rating visualization)
8. **Newsletter Signup Form**
9. **Search Bar** (with autocomplete)
10. **Category Filter** (for listing pages)

## 9. WHAT NOT TO INCLUDE

❌ Code syntax highlighters (not a dev blog)
❌ Terminal/CLI interfaces
❌ GitHub integration
❌ Tech stack badges
❌ API documentation layouts
❌ Developer portfolio elements
❌ Blog post layouts with long text blocks

## 10. KEY DIFFERENCES FROM SOFTWARE BLOGS

| Gadget Review Blog      | Software/Dev Blog        |
| ----------------------- | ------------------------ |
| ✅ Large product images | ❌ Small thumbnails      |
| ✅ Price tags prominent | ❌ Date stamps prominent |
| ✅ Star ratings visible | ❌ Reading time          |
| ✅ "Buy Now" buttons    | ❌ "Read More" links     |
| ✅ Specs tables         | ❌ Code blocks           |
| ✅ Comparison charts    | ❌ Long text content     |
| ✅ Video embeds         | ❌ Text-heavy            |

## 12. RESPONSIVE BREAKPOINTS

```css
/* Mobile first! */
- Base: 320px-639px (single column)
- Tablet: 640px-1023px (2 columns)
- Desktop: 1024px+ (3 columns)

Product cards:
- Mobile: Full width, stacked
- Tablet: 2 per row
- Desktop: 3 per row
```

## 13. PERFORMANCE REQUIREMENTS

Tell the AI these are MANDATORY:

- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s
- Images: WebP format, lazy loaded
- No external fonts (use system fonts)
- Minimal JavaScript
- Mobile score (Lighthouse): 90+

## 14. BRAND PERSONALITY

Communicate this to AI:

- **Tone:** Helpful friend, not tech expert
- **Voice:** Simple, clear, no jargon
- **Style:** Clean, organized, trustworthy
- **NOT:** Flashy, gimmicky, salesy

## 15. ACCESSIBILITY REQUIREMENTS

- WCAG 2.1 AA compliance
- All images have alt text
- Color contrast ratio: 4.5:1 minimum
- Keyboard navigation works
- Screen reader friendly

```

```
