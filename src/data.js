// data.js - AUTO KADE BUSINESS DATA with Google Sheets Integration
// 🎯 EASY TO UPDATE: Use Google Sheets OR edit below as fallback

// 🎯 CONFIGURATION - UPDATE THIS WITH YOUR SHEET ID
const GOOGLE_SHEET_ID =
  "https://docs.google.com/spreadsheets/d/1l3z38995qBmeoutQYP9MA3Bqyab7RB6ABlXxWI932IQ/edit?usp=sharing"; // ← REPLACE WITH YOUR ACTUAL SHEET ID
const SHEET_URL = `https://docs.google.com/spreadsheets/d/${GOOGLE_SHEET_ID}/gviz/tq?tqx=out:json`;

// Business Info (static - doesn't change often)
export const businessInfo = {
  name: "AutoKade",
  phone: "+94 70 205 7522",
  email: "autokade@gmail.com",
  address: "Kadugannawa, Sri Lanka",
  whatsapp: "+94702057522",
  description:
    "Your trusted source for premium car accessories in Sri Lanka. Based near Kadugannawa, we import genuine CARSUN products with islandwide delivery and local support.",
};

export const categories = [
  "All",
  "Tire Inflators",
  "Vacuum Cleaners",
  "Cleaning Kits",
  "Interior Accessories",
  "Car Lights",
  "Car Care Products",
  "Safety Equipment",
];

// 🎯 FALLBACK PRODUCTS (Used if Google Sheets fails)
export const fallbackProducts = [
  {
    id: 1,
    name: "CARSUN Portable Tire Inflator C307",
    category: "Tire Inflators",
    price: "Rs. 6,200",
    originalPrice: "Rs. 7,500",
    images: [
      "https://images.unsplash.com/photo-1627735846777-31c6ec8bbe75?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1580274437635-d4f2174d4e1a?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600&h=400&fit=crop",
    ],
    description:
      "High-pressure portable tire inflator with digital display and auto-shutoff feature. Perfect for emergency tire inflation.",
    features: [
      "Digital Pressure Gauge",
      "Auto Shut-off",
      "LED Light",
      "Portable Design",
      "12V Car Adapter",
    ],
    inStock: true,
  },
  {
    id: 2,
    name: "CARSUN Handheld Vacuum Cleaner C202",
    category: "Vacuum Cleaners",
    price: "Rs. 7,800",
    originalPrice: "Rs. 9,000",
    images: [
      "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1558618047-2c8c76ca7d13?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1558618047-1c8c76ca7d13?w=600&h=400&fit=crop",
    ],
    description:
      "Powerful handheld vacuum cleaner with HEPA filter and multiple attachments. Perfect for car interior cleaning.",
    features: [
      "HEPA Filter",
      "Washable Container",
      "Multiple Attachments",
      "Cordless",
      "1-Year Warranty",
    ],
    inStock: true,
  },
  {
    id: 3,
    name: "CARSUN Car Cleaning Kit 5-in-1",
    category: "Cleaning Kits",
    price: "Rs. 5,500",
    originalPrice: "Rs. 6,800",
    images: [
      "https://images.unsplash.com/photo-1600881331148-219636a7b1c9?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1558618047-2c8c76ca7d13?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1558618047-1c8c76ca7d13?w=600&h=400&fit=crop",
    ],
    description:
      "Complete car cleaning kit with 5 essential tools for interior and exterior cleaning.",
    features: [
      "Microfiber Cloths",
      "Brush Set",
      "Cleaning Solutions",
      "Sponge Set",
      "Storage Bag",
    ],
    inStock: true,
  },
  {
    id: 4,
    name: "CARSUN Car LED Ambient Lights",
    category: "Car Lights",
    price: "Rs. 4,900",
    originalPrice: "Rs. 5,500",
    images: [
      "https://images.unsplash.com/photo-1547869851-99f3a5d67d4f?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1558618047-2c8c76ca7d13?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1558618047-1c8c76ca7d13?w=600&h=400&fit=crop",
    ],
    description:
      "RGB LED ambient lighting system with remote control and mobile app control.",
    features: [
      "RGB Colors",
      "Remote Control",
      "Mobile App",
      "Easy Installation",
      "16 Color Options",
    ],
    inStock: false,
  },
  {
    id: 5,
    name: "CARSUN Seat Organizer C110",
    category: "Interior Accessories",
    price: "Rs. 3,700",
    originalPrice: "Rs. 4,200",
    images: [
      "https://images.unsplash.com/photo-1600881331148-219636a7b1c9?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1558618047-2c8c76ca7d13?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1558618047-1c8c76ca7d13?w=600&h=400&fit=crop",
    ],
    description:
      "Multi-pocket seat organizer for storing essentials while traveling. Universal fit for all cars.",
    features: [
      "Multiple Pockets",
      "Durable Material",
      "Universal Fit",
      "Easy Installation",
      "Water Resistant",
    ],
    inStock: true,
  },
  {
    id: 6,
    name: "CARSUN Car Air Purifier A200",
    category: "Car Care Products",
    price: "Rs. 8,500",
    originalPrice: "Rs. 9,900",
    images: [
      "https://images.unsplash.com/photo-1581093458791-375db5938b37?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1558618047-2c8c76ca7d13?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1558618047-1c8c76ca7d13?w=600&h=400&fit=crop",
    ],
    description:
      "Advanced car air purifier with HEPA and carbon filter. Removes dust, pollen, and odors.",
    features: [
      "HEPA Filter",
      "Carbon Filter",
      "Ionizer",
      "USB Powered",
      "Quiet Operation",
    ],
    inStock: true,
  },
];

// 🎯 GOOGLE SHEETS INTEGRATION FUNCTION
export const fetchProductsFromSheet = async () => {
  try {
    console.log("📥 Fetching products from Google Sheets...");

    const response = await fetch(SHEET_URL);
    if (!response.ok) {
      throw new Error("Failed to fetch from Google Sheets");
    }

    const data = await response.text();
    const json = JSON.parse(data.substr(47).slice(0, -2));

    const products = json.table.rows.map((row, index) => {
      // Handle each column according to Google Sheets structure
      const id = row.c[0]?.v || index + 1;
      const name = row.c[1]?.v || `Product ${id}`;
      const category = row.c[2]?.v || "Uncategorized";
      const price = row.c[3]?.v || "Rs. 0";
      const originalPrice = row.c[4]?.v || ""; // Original Price column

      // Handle multiple images (columns 5, 6, 7)
      const images = [row.c[5]?.v, row.c[6]?.v, row.c[7]?.v].filter(
        (img) => img && img.trim() !== ""
      );

      const description = row.c[8]?.v || "No description available";
      const features = row.c[9]?.v
        ? row.c[9].v.split(",").map((f) => f.trim())
        : [];
      const inStock = row.c[10]?.v !== false && row.c[10]?.v !== "FALSE";

      return {
        id: parseInt(id),
        name,
        category,
        price,
        originalPrice: originalPrice || null,
        images:
          images.length > 0
            ? images
            : [
                "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600&h=400&fit=crop",
              ],
        description,
        features,
        inStock,
      };
    });

    console.log(
      `✅ Successfully loaded ${products.length} products from Google Sheets`
    );
    return products;
  } catch (error) {
    console.error("❌ Error loading products from Google Sheets:", error);
    console.log("🔄 Using fallback products instead");
    return fallbackProducts;
  }
};

// 🎯 MAIN PRODUCTS EXPORT (Will be dynamically loaded)
export let products = fallbackProducts;

// 🎯 FUNCTION TO LOAD PRODUCTS (Call this in your App.js)
export const loadProducts = async () => {
  try {
    const sheetProducts = await fetchProductsFromSheet();
    if (sheetProducts.length > 0) {
      products = sheetProducts;
      console.log("🔄 Products updated from Google Sheets");
    }
    return products;
  } catch (error) {
    console.error("Error loading products:", error);
    return fallbackProducts;
  }
};

// 🎯 BLOG POSTS (Static content)
export const blogPosts = [
  {
    id: 1,
    title: "5 Essential Car Accessories for 2024",
    excerpt:
      "Discover the must-have car accessories that will enhance your driving experience and keep your vehicle in top condition.",
    image:
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=250&fit=crop",
    date: "2024-01-15",
    author: "AutoKade Team",
  },
  {
    id: 2,
    title: "How to Maintain Your Car Interior",
    excerpt:
      "Learn the best practices for keeping your car interior clean, fresh, and well-maintained for longer lifespan.",
    image:
      "https://images.unsplash.com/photo-1600881331445-10acca7f1e3e?w=400&h=250&fit=crop",
    date: "2024-01-10",
    author: "AutoKade Team",
  },
  {
    id: 3,
    title: "Benefits of Using Quality Tire Inflators",
    excerpt:
      "Understand why investing in a good tire inflator can save you time, money, and ensure your safety on the road.",
    image:
      "https://images.unsplash.com/photo-1627735846777-31c6ec8bbe75?w=400&h=250&fit=crop",
    date: "2024-01-05",
    author: "AutoKade Team",
  },
];

// 🎯 FAQS (Static content)
export const faqs = [
  {
    question: "Do you offer islandwide delivery?",
    answer:
      "Yes, we offer islandwide delivery across Sri Lanka with free delivery in Kandy area. Delivery charges may apply for other areas.",
  },
  {
    question: "What is your warranty policy?",
    answer:
      "All products come with 6 months warranty from the date of purchase. Warranty covers manufacturing defects.",
  },
  {
    question: "How can I track my order?",
    answer:
      "You can track your order using the order tracking system on our website once your order is shipped. We'll provide a tracking number.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept Cash on Delivery and Bank Transfer. After placing your order, we'll contact you via WhatsApp to confirm payment details.",
  },
  {
    question: "How long does delivery take?",
    answer:
      "Delivery usually takes 1-3 days in Kandy area and 3-7 days for other areas in Sri Lanka.",
  },
  {
    question: "Can I return a product if I'm not satisfied?",
    answer:
      "Yes, we offer 7-day return policy for unused products in original packaging. Contact us via WhatsApp to initiate returns.",
  },
];

// 🎯 UTILITY FUNCTIONS
export const getProductsByCategory = (category) => {
  if (category === "All") return products;
  return products.filter((product) => product.category === category);
};

export const getFeaturedProducts = () => {
  return products.filter((product) => product.inStock).slice(0, 3);
};

export const searchProducts = (query) => {
  const lowercaseQuery = query.toLowerCase();
  return products.filter(
    (product) =>
      product.name.toLowerCase().includes(lowercaseQuery) ||
      product.category.toLowerCase().includes(lowercaseQuery) ||
      product.description.toLowerCase().includes(lowercaseQuery) ||
      product.features.some((feature) =>
        feature.toLowerCase().includes(lowercaseQuery)
      )
  );
};
