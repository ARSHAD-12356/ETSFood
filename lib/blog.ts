// Blog content shared by the homepage Blog section and the /blog pages.
// To publish a new article, add an entry here — its page is generated at build time.

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "quote"; text: string }

export interface BlogPost {
  slug: string
  category: string
  title: string
  excerpt: string
  readTime: string
  author: string
  image: string
  imageAlt: string
  imagePosition?: string
  // Trims the left of the photo (hides a baked-in badge the brand can't claim)
  cropLeft?: boolean
  content: BlogBlock[]
}

export const blogPosts: BlogPost[] = [
  {
    slug: "creamy-makhana-kheer",
    category: "Healthy Recipes",
    title: "Creamy Makhana Kheer for Festive Evenings",
    excerpt:
      "Roasted makhana simmered slowly in milk with cardamom and a touch of jaggery — a light, comforting dessert the whole family can enjoy.",
    readTime: "5 min read",
    author: "ETSFoods Kitchen",
    image: "/assets/images/img/makhana-bowl.png",
    imageAlt: "A glass bowl of makhana kheer garnished with fresh mint",
    cropLeft: true,
    content: [
      {
        type: "p",
        text: "Makhana kheer is one of those desserts that feels indulgent but comes together with just a handful of pantry ingredients. Lightly roasted makhana soaks up the milk as it simmers, turning soft and creamy while keeping a gentle bite.",
      },
      { type: "h2", text: "Ingredients (serves 4)" },
      {
        type: "ul",
        items: [
          "1½ cups ETSFoods makhana",
          "1 litre full-cream milk",
          "1 tsp ghee",
          "4–5 tbsp grated jaggery or sugar, to taste",
          "½ tsp crushed green cardamom",
          "A few strands of saffron (optional)",
          "1 tbsp each chopped almonds, cashews and pistachios",
        ],
      },
      { type: "h2", text: "Method" },
      {
        type: "ol",
        items: [
          "Warm the ghee in a heavy-bottomed pan and roast the makhana on low heat for 4–5 minutes, until crisp. Set aside a handful for garnish.",
          "Lightly crush the remaining makhana — leave some pieces whole for texture.",
          "Bring the milk to a boil, then lower the heat and simmer for 10 minutes, stirring so it doesn't catch at the bottom.",
          "Add the crushed makhana and simmer for another 12–15 minutes, until the kheer thickens to your liking.",
          "Stir in the cardamom, saffron and nuts. Turn off the heat, let it cool for a few minutes, then stir in the jaggery (adding it off the heat keeps the milk from splitting).",
          "Serve warm or chilled, topped with the reserved roasted makhana.",
        ],
      },
      {
        type: "quote",
        text: "Tip: roasting the makhana first is the secret — it brings out a nutty flavour and stops the kheer from tasting flat.",
      },
      { type: "h2", text: "Make it your own" },
      {
        type: "p",
        text: "Swap the dairy milk for almond or oat milk for a lighter version, or add a spoon of rose water just before serving for a festive aroma. Leftover kheer keeps well in the fridge for up to two days.",
      },
    ],
  },
  {
    slug: "makhana-smarter-everyday-snack",
    category: "Nutrition",
    title: "Why Makhana Makes a Smarter Everyday Snack",
    excerpt:
      "Naturally light, crunchy and satisfying — here is how makhana fits into a balanced snacking routine.",
    readTime: "4 min read",
    author: "ETSFoods Team",
    image: "/assets/images/img/Section.png",
    imageAlt: "A pack of ETSFoods Premium Makhana surrounded by loose makhana",
    content: [
      {
        type: "p",
        text: "Makhana — also called fox nuts or lotus seeds — has been part of Indian kitchens for generations. Popped from the seeds of the Euryale ferox plant, it is light, crunchy and naturally mild in flavour, which makes it an easy swap for heavier, fried snacks.",
      },
      { type: "h2", text: "What makes it a good snack" },
      {
        type: "ul",
        items: [
          "Light and airy: a satisfying bowl without feeling heavy.",
          "Naturally low in fat when dry-roasted or roasted in a little ghee.",
          "A plant-based source of protein and fibre.",
          "Naturally gluten-free, so it suits many diets.",
          "Endlessly versatile — sweet, savoury, or straight from the pack.",
        ],
      },
      { type: "h2", text: "Easy ways to enjoy it" },
      {
        type: "p",
        text: "Toss roasted makhana with a pinch of salt, black pepper and chaat masala for a quick tea-time snack. Add it to trail mix with nuts and seeds, stir it into curries, or turn it into kheer for dessert.",
      },
      {
        type: "quote",
        text: "Keep a jar of roasted makhana on your desk — it's the easiest way to skip the mid-afternoon chips.",
      },
      { type: "h2", text: "Keep it crunchy" },
      {
        type: "p",
        text: "Makhana absorbs moisture from the air, so store it in an airtight container once the pack is open. If it loses its crunch, a few minutes of dry roasting on low heat brings it right back.",
      },
      {
        type: "p",
        text: "As with any food, makhana works best as part of a balanced diet. If you have specific dietary needs, check with your doctor or a nutritionist.",
      },
    ],
  },
  {
    slug: "bihar-wetlands-makhana-harvest",
    category: "Farm Stories",
    title: "From Bihar’s Wetlands: How Makhana Is Harvested",
    excerpt:
      "A look at the patient, hands-on work of the farmers who gather makhana from the ponds of Bihar.",
    readTime: "6 min read",
    author: "ETSFoods Team",
    image: "/assets/our-story/story-farm-landscape.webp",
    imageAlt: "Sunrise over a lotus-covered makhana pond in Bihar",
    imagePosition: "center 60%",
    content: [
      {
        type: "p",
        text: "Most of India's makhana comes from the wetlands of north Bihar, especially the Mithila region. Here, the broad, floating leaves of the Euryale ferox plant cover ponds through the warm months, and the seeds that form beneath the water are what eventually become the makhana in your bowl.",
      },
      { type: "h2", text: "Gathering seeds from the pond bed" },
      {
        type: "p",
        text: "Once the fruits ripen, they burst and the seeds settle at the bottom of the pond. Farmers wade in and gather them by hand from the muddy bed — skilled, physically demanding work that has been passed down through families for generations.",
      },
      { type: "h2", text: "From seed to pop" },
      {
        type: "ol",
        items: [
          "The collected seeds are washed and cleaned of mud.",
          "They are sun-dried and graded by size.",
          "The seeds are roasted in batches over high heat.",
          "While still hot, each seed is struck so the hard shell cracks and the kernel pops into the familiar white makhana.",
          "The popped makhana is sorted again by size and quality before packing.",
        ],
      },
      {
        type: "quote",
        text: "Every handful of makhana carries hours of careful work — from the pond, to the fire, to the pack.",
      },
      { type: "h2", text: "Why sourcing matters to us" },
      {
        type: "p",
        text: "At ETSFoods, we work closely with farmers in Bihar so that this craft is valued fairly. Buying directly and grading carefully means you get consistent, premium makhana — and the families who grow it share in that value.",
      },
    ],
  },
]

export const blogHref = (slug: string) => `/blog/${slug}/`

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug)
}
