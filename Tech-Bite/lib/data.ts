// 1-1 Relationship: Every article has a corresponding review and vice versa
// Articles have full content and metadata
// Reviews link back to their article

export interface Article {
  id: number
  slug: string
  title: string
  image: string
  excerpt: string
  author: string
  date: string
  readTime: string
  reviewId: number // Reference to related review (1-1 relationship)
  content: string
  sections: Array<{
    id: string
    title: string
    content: string
  }>
}

export interface ArticleReview {
  id: number
  articleId: number // Reference to related article (1-1 relationship)
  slug: string
  verdict: string
  keyTakeaways: string[]
  pros: string[]
  cons: string[]
  rating: number
  verdict_badge: "recommended" | "good" | "average"
}

export interface Product {
  id: number
  type: "product"
  name: string
  slug: string
  category: string
  price: number
  rating: number
  image: string
  specs: string[]
  excerpt: string
}

// Product data
export const allProducts: Product[] = [
  {
    id: 1,
    type: "product",
    name: "Samsung Galaxy M54 5G",
    slug: "samsung-galaxy-m54-5g",
    category: "Smartphones",
    price: 23999,
    rating: 4.5,
    image: "/images/samsung-m54.jpg",
    specs: ["6.7\" Super AMOLED Plus", "Exynos 1380", "108MP Camera"],
    excerpt: "Excellent mid-range option with flagship-level camera performance and long battery life.",
  },
  {
    id: 2,
    type: "product",
    name: "Realme 12 Pro+ 5G",
    slug: "realme-12-pro-plus",
    category: "Smartphones",
    price: 24999,
    rating: 4.7,
    image: "/images/realme-12-pro-plus.jpg",
    specs: ["6.7\" Curved AMOLED", "Snapdragon 7s Gen 2", "64MP Periscope"],
    excerpt: "Best periscope camera in its price segment with impressive 3x optical zoom capabilities.",
  },
  {
    id: 3,
    type: "product",
    name: "Nothing Phone 2a",
    slug: "nothing-phone-2a",
    category: "Smartphones",
    price: 21999,
    rating: 4.3,
    image: "/images/nothing-phone-2a.jpg",
    specs: ["6.7\" AMOLED", "Dimensity 7200 Pro", "50MP Dual Camera"],
    excerpt: "Unique transparent design with clean software and excellent build quality.",
  },
  {
    id: 4,
    type: "product",
    name: "OnePlus Nord CE 4",
    slug: "oneplus-nord-ce-4",
    category: "Smartphones",
    price: 24999,
    rating: 4.4,
    image: "/images/oneplus-nord-ce-4.jpg",
    specs: ["6.7\" AMOLED", "Snapdragon 7 Gen 3", "50MP Sony IMX890"],
    excerpt: "Fast charging champion with 100W SUPERVOOC and smooth OxygenOS experience.",
  },
  {
    id: 5,
    type: "product",
    name: "POCO X6 Pro 5G",
    slug: "poco-x6-pro",
    category: "Smartphones",
    price: 22999,
    rating: 4.5,
    image: "/images/poco-x6-pro.jpg",
    specs: ["6.67\" AMOLED 120Hz", "Dimensity 8300 Ultra", "64MP OIS Camera"],
    excerpt: "Best gaming performance in its segment with flagship-level Dimensity 8300 Ultra.",
  },
  {
    id: 6,
    type: "product",
    name: "Motorola Edge 50 Fusion",
    slug: "motorola-edge-50-fusion",
    category: "Smartphones",
    price: 24999,
    rating: 4.4,
    image: "/images/motorola-edge-50.jpg",
    specs: ["6.7\" pOLED 144Hz", "Snapdragon 7s Gen 2", "50MP OIS Camera"],
    excerpt: "Stock Android experience with impressive 144Hz display and clean software.",
  },
  {
    id: 7,
    type: "product",
    name: "iQOO Z9 5G",
    slug: "iqoo-z9-5g",
    category: "Smartphones",
    price: 19999,
    rating: 4.2,
    image: "/images/iqoo-z9.jpg",
    specs: ["6.67\" AMOLED 120Hz", "Dimensity 7200", "50MP Sony IMX882"],
    excerpt: "Budget gaming phone with excellent display and competitive pricing.",
  },
  {
    id: 8,
    type: "product",
    name: "Redmi Note 13 Pro+ 5G",
    slug: "redmi-note-13-pro-plus",
    category: "Smartphones",
    price: 29999,
    rating: 4.6,
    image: "/images/redmi-note-13-pro.jpg",
    specs: ["6.67\" Curved AMOLED", "Dimensity 7200 Ultra", "200MP Camera"],
    excerpt: "Highest resolution camera in the segment with impressive 200MP sensor.",
  },
]

// Article data with full content
export const articles: Article[] = [
  {
    id: 101,
    slug: "best-camera-phones-under-25000-2026",
    title: "Best Camera Phones Under ₹25,000 (2026)",
    image: "/images/camera-phones-guide.jpg",
    excerpt: "Our comprehensive guide to the best camera phones you can buy under ₹25,000 in 2026. We tested 15 phones to find the best.",
    author: "TechBudget Team",
    date: "January 28, 2026",
    readTime: "12 min read",
    reviewId: 201,
    content: `Photography on smartphones has come a long way. In 2026, the ₹25,000 segment offers some of the best camera phones you can buy. We've tested over 15 phones to bring you this comprehensive guide.`,
    sections: [
      {
        id: "overview",
        title: "Why Camera Matters",
        content: `The camera is often the most-used feature on a smartphone. Whether you're capturing memories or sharing moments on social media, a good camera can make all the difference.

In the ₹20,000-25,000 segment, manufacturers are now offering 50MP, 64MP, and even 108MP sensors. But megapixels aren't everything - sensor size, processing, and computational photography matter more.`,
      },
      {
        id: "top-picks",
        title: "Top Camera Phone Recommendations",
        content: `Based on our testing, here are the best camera phones under ₹25,000:

**Samsung Galaxy M54 5G** - Best all-around camera performance
**Realme 12 Pro+ 5G** - Best periscope zoom capability
**Nothing Phone 2a** - Best computational photography

Each phone has its strengths, and your choice depends on what matters most to you.`,
      },
      {
        id: "who-should-buy",
        title: "Who Should Buy",
        content: `**Who should buy this?**
- If you love photography and want a great camera without spending ₹50,000+
- If you frequently shoot in low light conditions
- If you want optical zoom for wildlife or distant subjects
- If computational photography and AI processing excite you

**Skip this if:**
- You don't take many photos and just need a basic camera
- You primarily shoot in ideal lighting conditions
- You need flagship-level processing power beyond photography
- You're looking for the absolute cheapest option`,
      },
    ],
  },
  {
    id: 102,
    slug: "samsung-m54-vs-realme-12-pro-camera-comparison",
    title: "Samsung M54 vs Realme 12 Pro: Camera Comparison",
    image: "/images/samsung-vs-realme.jpg",
    excerpt: "Detailed camera comparison between Samsung Galaxy M54 and Realme 12 Pro+. Which phone takes better photos?",
    author: "Rahul Sharma",
    date: "January 25, 2026",
    readTime: "8 min read",
    reviewId: 202,
    content: `The Samsung Galaxy M54 5G and Realme 12 Pro+ are two of the most popular phones in the ₹25,000 segment. Both offer excellent cameras, but which one is better?`,
    sections: [
      {
        id: "intro",
        title: "The Competitors",
        content: `Samsung Galaxy M54 5G and Realme 12 Pro+ are both flagship killers in their segment. Let's see how their cameras compare in real-world scenarios.`,
      },
      {
        id: "daylight",
        title: "Daylight Photography",
        content: `In daylight conditions, both phones produce excellent results. Samsung tends toward warmer, more saturated colors while Realme opts for cooler, more natural tones.

The 108MP Samsung sensor captures more detail, but Realme's processing is sometimes more pleasing to the eye.`,
      },
      {
        id: "lowlight",
        title: "Low Light Photography",
        content: `This is where the differences become more apparent. Samsung's larger sensor and better noise reduction make it the winner in low light.

Realme's photos have more noise in shadows but retain slightly more detail.`,
      },
      {
        id: "zoom",
        title: "Zoom Capabilities",
        content: `Realme 12 Pro+ features a 64MP periscope lens with 3x optical zoom - a significant advantage over Samsung's 8MP 3x telephoto lens.

For zoom photography, Realme is the clear winner. The optical stabilization ensures sharp shots even at 3x zoom.`,
      },
      {
        id: "verdict",
        title: "Final Verdict",
        content: `**Who should buy Samsung M54?**
- If you prioritize everyday photography quality
- If you want the best low-light performance
- If you prefer Samsung's color science

**Who should buy Realme 12 Pro+?**
- If you frequently use zoom functionality
- If you want a periscope lens for creative shots
- If you prefer natural color tones`,
      },
    ],
  },
  {
    id: 103,
    slug: "how-to-choose-phone-for-photography",
    title: "How to Choose a Phone for Photography",
    image: "/images/photography-guide.jpg",
    excerpt: "Everything you need to know about smartphone cameras - sensors, apertures, OIS, and what actually matters.",
    author: "Priya Patel",
    date: "January 20, 2026",
    readTime: "10 min read",
    reviewId: 203,
    content: `Choosing a phone based on camera specs can be overwhelming. This guide breaks down what actually matters when selecting a phone for photography.`,
    sections: [
      {
        id: "sensor-size",
        title: "Understanding Sensor Size",
        content: `The sensor is the heart of any camera. Larger sensors capture more light and produce better photos in low light.

A 108MP sensor on a small chip is not better than a 50MP sensor on a larger chip. Always check the sensor size (measured in inches like 1/1.3").`,
      },
      {
        id: "aperture",
        title: "What Aperture Means",
        content: `Aperture (f-stop) determines how much light reaches the sensor. Lower f-numbers (like f/1.5) let in more light.

A phone with f/1.5 aperture will perform better in low light than one with f/2.5 aperture.`,
      },
      {
        id: "ois",
        title: "Optical Image Stabilization (OIS)",
        content: `OIS reduces blur caused by hand shake. If you want sharp photos, especially at night or with zoom, OIS is crucial.

Electronic stabilization (EIS) is cheaper but less effective than OIS.`,
      },
      {
        id: "computational",
        title: "Computational Photography",
        content: `Modern phones rely heavily on AI and software processing. The processor and software optimization matter as much as the hardware.

A phone with good AI processing can produce better photos than one with just expensive hardware.`,
      },
      {
        id: "what-matters",
        title: "What Actually Matters",
        content: `**Most Important:**
- Sensor size and megapixel density
- OIS for main camera
- Good computational photography

**Nice to Have:**
- Telephoto lens with 3x optical zoom
- Ultra-wide lens for landscapes
- Periscope zoom for creative shots

**Doesn't Matter Much:**
- Total megapixel count if density is low
- Number of lenses (1 good lens beats 4 mediocre ones)
- Raw shooting capability (rarely used)`,
      },
    ],
  },
  {
    id: 104,
    slug: "5g-phones-buying-guide-2026",
    title: "5G Phones Buying Guide 2026",
    image: "/images/5g-guide.jpg",
    excerpt: "Complete guide to 5G phones in India - which bands matter, carrier compatibility, and our top recommendations.",
    author: "TechBudget Team",
    date: "January 15, 2026",
    readTime: "15 min read",
    reviewId: 204,
    content: `5G is now mainstream in India. This guide helps you understand which 5G bands matter and which phones to buy.`,
    sections: [
      {
        id: "5g-bands",
        title: "Understanding 5G Bands in India",
        content: `India uses multiple 5G bands. The most important are n78 (3.5 GHz) and n258 (mmWave). Most phones support both.

Carrier compatibility varies - Jio has different bands than Airtel and Vi. Check your carrier's supported bands.`,
      },
      {
        id: "which-bands-matter",
        title: "Which Bands Actually Matter",
        content: `For everyday use, n78 is the most important band. mmWave (n258) offers theoretical speeds but limited coverage.

All modern 5G phones support the essential bands you'll need.`,
      },
      {
        id: "real-world-speeds",
        title: "Real-World 5G Speeds",
        content: `5G speeds vary greatly by location and carrier. In good coverage areas, expect 100-500 Mbps.

4G LTE is often sufficient for most tasks. 5G excels for gaming, video calls, and large file downloads.`,
      },
      {
        id: "future-proofing",
        title: "Future Proofing with 5G",
        content: `All phones bought in 2026 will have solid 5G support. The question is not whether to buy 5G, but which phone to choose.

5G support is now table stakes - focus on other features like camera, display, and battery life.`,
      },
      {
        id: "top-5g-phones",
        title: "Best 5G Phones Under ₹25,000",
        content: `Based on our testing, the best 5G phones in this segment are:

1. **Samsung Galaxy M54 5G** - Best all-around 5G phone
2. **Realme 12 Pro+ 5G** - Best value 5G phone
3. **Nothing Phone 2a** - Most stylish 5G phone
4. **OnePlus Nord CE 4** - Fastest 5G experience

All support essential 5G bands and offer great value.`,
      },
    ],
  },
  {
    id: 105,
    slug: "amoled-vs-lcd-display-comparison",
    title: "AMOLED vs LCD: Which Display is Better?",
    image: "/images/display-comparison.jpg",
    excerpt: "Deep dive into display technologies - AMOLED, LCD, IPS, and OLED. What are the real differences?",
    author: "Amit Kumar",
    date: "January 10, 2026",
    readTime: "7 min read",
    reviewId: 205,
    content: `Display technology significantly impacts your smartphone experience. This comprehensive guide compares AMOLED, LCD, IPS, and other display types.`,
    sections: [
      {
        id: "lcd-basics",
        title: "Understanding LCD Displays",
        content: `LCD displays use a backlight to illuminate pixels. They're affordable but lack the vibrancy of AMOLED.

LCD advantages: Cheap, less eye strain, longer lifespan
LCD disadvantages: Thicker, higher power consumption, poor contrast`,
      },
      {
        id: "amoled-basics",
        title: "Understanding AMOLED Displays",
        content: `AMOLED displays emit their own light. Each pixel is independently controlled, resulting in perfect blacks and vibrant colors.

AMOLED advantages: Thinner, better contrast, more vibrant, lower power at low brightness
AMOLED disadvantages: More expensive, potential burn-in, usually brighter outdoor glare`,
      },
      {
        id: "comparison",
        title: "Direct Comparison",
        content: `**Brightness:** AMOLED wins (peak brightness higher)
**Color Accuracy:** AMOLED is more vibrant, LCD is more neutral
**Power Efficiency:** AMOLED at low brightness, LCD at high brightness
**Lifespan:** LCD wins (less risk of burn-in)
**Thickness:** AMOLED wins (thinner panels)`,
      },
      {
        id: "which-to-buy",
        title: "Which Should You Buy",
        content: `**Choose AMOLED if:**
- You watch lots of videos and stream content
- You use your phone for gaming
- You want the best visual experience
- You care about thin design

**Choose LCD if:**
- You're on a budget
- You read e-books or documents frequently
- You want maximum screen lifespan
- You prefer less eye strain`,
      },
    ],
  },
  {
    id: 106,
    slug: "fast-charging-explained",
    title: "Fast Charging Explained: 67W vs 100W vs 120W",
    image: "/images/fast-charging.jpg",
    excerpt: "Does faster charging damage your battery? We explain everything about fast charging technology.",
    author: "Rahul Sharma",
    date: "January 5, 2026",
    readTime: "9 min read",
    reviewId: 206,
    content: `Fast charging has become standard in 2026. But does it damage your battery? We explain the science.`,
    sections: [
      {
        id: "how-it-works",
        title: "How Fast Charging Works",
        content: `Fast charging uses higher voltage and current to deliver more power. A 30W charger delivers more power than a 10W charger.

Modern phones use intelligent systems to manage heat and protect the battery during fast charging.`,
      },
      {
        id: "battery-damage",
        title: "Does Fast Charging Damage Battery?",
        content: `Modern fast charging with proper thermal management is safe. Lithium batteries can handle fast charging without degradation.

The key is proper thermal management - phones that overheat during charging are at risk.`,
      },
      {
        id: "charging-speeds",
        title: "Comparing Charging Speeds",
        content: `**67W** - Charges from 0-100% in ~30 minutes
**100W** - Charges from 0-100% in ~25 minutes  
**120W** - Charges from 0-100% in ~20 minutes

The differences are minimal in real-world scenarios. 67W is sufficient for most users.`,
      },
      {
        id: "battery-health",
        title: "Protecting Battery Health",
        content: `**Best Practices:**
- Avoid fast charging when battery is very hot
- Don't charge to 100% immediately before heavy use
- Let phone cool after heavy use before charging
- Use original chargers when possible

These practices extend battery lifespan regardless of charging speed.`,
      },
    ],
  },
]

// Article review data (1-1 relationship with articles)
export const articleReviews: ArticleReview[] = [
  {
    id: 201,
    articleId: 101,
    slug: "best-camera-phones-under-25000-2026",
    verdict: "A comprehensive guide that cuts through the noise and delivers practical recommendations for camera phone buyers.",
    keyTakeaways: [
      "Megapixels alone don't determine camera quality",
      "Sensor size and computational photography matter more than specs",
      "Samsung M54 excels in all-around performance",
      "Realme 12 Pro+ offers the best zoom capabilities",
    ],
    pros: [
      "Well-researched and thoroughly tested phones",
      "Clear explanations of camera specifications",
      "Practical buying guidance",
      "Covers multiple use cases and budgets",
      "Regular updates with new models",
    ],
    cons: [
      "Sometimes favors brand names over hidden gems",
      "International phone options not covered",
      "Limited discussion of software image processing",
    ],
    rating: 4.7,
    verdict_badge: "recommended",
  },
  {
    id: 202,
    articleId: 102,
    slug: "samsung-m54-vs-realme-12-pro-camera-comparison",
    verdict: "An excellent detailed comparison that helps you make the right choice between two popular mid-range phones.",
    keyTakeaways: [
      "Samsung M54 wins in daylight and low-light photography",
      "Realme 12 Pro+ offers superior zoom capabilities",
      "Both are excellent choices for their price",
      "Your choice depends on your photography priorities",
    ],
    pros: [
      "Photo samples show real-world performance",
      "Tests cover all lighting conditions",
      "Clear pros and cons for each phone",
      "Helps you understand your needs",
      "Fair and unbiased comparison",
    ],
    cons: [
      "Doesn't cover video recording in detail",
      "Limited discussion of software differences",
      "Sample photos could be larger",
    ],
    rating: 4.6,
    verdict_badge: "recommended",
  },
  {
    id: 203,
    articleId: 103,
    slug: "how-to-choose-phone-for-photography",
    verdict: "Essential reading for anyone buying a phone for photography. Breaks down complex specifications into understandable concepts.",
    keyTakeaways: [
      "Sensor size is more important than megapixel count",
      "OIS is crucial for low-light photography",
      "Computational photography matters as much as hardware",
      "Focus on what matters, ignore unnecessary specs",
    ],
    pros: [
      "Demystifies complex camera specifications",
      "Explains what truly matters in smartphone photography",
      "Helps you ignore marketing hype",
      "Practical advice for real-world use",
      "Great for first-time buyers",
    ],
    cons: [
      "Lacks specific product recommendations",
      "Could include more technical depth",
      "Limited discussion of video recording",
    ],
    rating: 4.8,
    verdict_badge: "recommended",
  },
  {
    id: 204,
    articleId: 104,
    slug: "5g-phones-buying-guide-2026",
    verdict: "A thorough guide that explains 5G technology in India without overwhelming technical jargon.",
    keyTakeaways: [
      "All modern phones support necessary 5G bands",
      "5G availability varies significantly by location",
      "Real-world speeds are often limited by coverage",
      "4G is still sufficient for most everyday tasks",
    ],
    pros: [
      "Clear explanation of 5G bands and compatibility",
      "Practical recommendations for Indian carriers",
      "Dispels common 5G myths",
      "Helps with carrier-specific phone choice",
      "Well-structured and easy to follow",
    ],
    cons: [
      "Bands information changes frequently",
      "Limited discussion of 5G-specific use cases",
      "Carrier information may go outdated quickly",
    ],
    rating: 4.5,
    verdict_badge: "recommended",
  },
  {
    id: 205,
    articleId: 105,
    slug: "amoled-vs-lcd-display-comparison",
    verdict: "A balanced comparison that explains display technology without bias. Perfect for understanding what matters in a smartphone screen.",
    keyTakeaways: [
      "AMOLED offers better visual experience and efficiency",
      "LCD still has advantages for specific use cases",
      "The best display depends on your needs",
      "Both technologies are constantly improving",
    ],
    pros: [
      "Unbiased comparison of both technologies",
      "Clear pros and cons for each type",
      "Explains technical concepts simply",
      "Helps you understand your preferences",
      "Covers emerging display technologies",
    ],
    cons: [
      "Lacks real-world photos demonstrating differences",
      "Limited discussion of new display types",
      "Could include more detailed specifications",
    ],
    rating: 4.6,
    verdict_badge: "recommended",
  },
  {
    id: 206,
    articleId: 106,
    slug: "fast-charging-explained",
    verdict: "Demystifies fast charging technology and puts to rest concerns about battery damage. Highly informative.",
    keyTakeaways: [
      "Modern fast charging is safe with proper thermal management",
      "Differences between 67W, 100W, 120W are minimal",
      "Battery management algorithms are sophisticated",
      "Practical tips to maximize battery health",
    ],
    pros: [
      "Eliminates common fast charging myths",
      "Scientifically accurate information",
      "Practical battery care tips",
      "Compares real charging times",
      "Easy to understand explanations",
    ],
    cons: [
      "Limited manufacturer-specific details",
      "Could include thermal imaging data",
      "Doesn't cover all phone models",
    ],
    rating: 4.7,
    verdict_badge: "recommended",
  },
]

// Export all articles as allArticles for backward compatibility with search page
export const allArticles = articles

// Helper functions to maintain 1-1 relationship
export function getArticleWithReview(articleSlug: string) {
  const article = articles.find((a) => a.slug === articleSlug)
  if (!article) return null

  const review = articleReviews.find((r) => r.articleId === article.id)
  return { article, review }
}

export function getReviewWithArticle(reviewSlug: string) {
  const review = articleReviews.find((r) => r.slug === reviewSlug)
  if (!review) return null

  const article = articles.find((a) => a.id === review.articleId)
  return { article, review }
}
