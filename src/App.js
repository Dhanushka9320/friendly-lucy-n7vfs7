import React, { useState, useEffect, useRef } from "react";
// Import all data from data.js - UPDATED IMPORTS
import {
  businessInfo,
  categories,
  blogPosts,
  faqs,
  loadProducts,
  fallbackProducts,
} from "./data";
import {
  ShoppingCart,
  Phone,
  MapPin,
  Mail,
  Truck,
  Shield,
  Headphones,
  Filter,
  Search,
  User,
  Heart,
  Star,
  Plus,
  Minus,
  LogOut,
  Menu,
  X,
  Share2,
  MessageCircle,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Simple Button Component
const Button = ({
  children,
  className,
  variant = "default",
  onClick,
  disabled,
}) => {
  const baseStyles =
    "inline-flex items-center justify-center px-4 py-2 rounded-md font-medium text-sm transition-colors focus:outline-none disabled:opacity-50";

  const variants = {
    default: "bg-yellow-500 text-black hover:bg-yellow-600",
    outline: "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50",
    secondary: "bg-gray-600 text-white hover:bg-gray-700",
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

// Simple Card Components
const Card = ({ children, className, onClick }) => {
  return (
    <div
      className={`bg-white rounded-lg border border-gray-200 shadow-sm ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

const CardContent = ({ children, className }) => {
  return <div className={`p-4 ${className}`}>{children}</div>;
};

export default function AutoKadeWebsite() {
  // 🎯 UPDATED STATE FOR DYNAMIC PRODUCTS FROM GOOGLE SHEETS
  const [products, setProducts] = useState(fallbackProducts);
  const [loading, setLoading] = useState(true);

  const [currentPage, setCurrentPage] = useState("home");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const desktopSearchRef = useRef(null);
  const mobileSearchRef = useRef(null);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [user, setUser] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [reviews, setReviews] = useState({});
  const [blogPostsState, setBlogPostsState] = useState([]);
  const [faqsState, setFaqsState] = useState([]);
  const [orders, setOrders] = useState([]);
  const [currentOrder, setCurrentOrder] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminProducts, setAdminProducts] = useState([]);
  const [adminOrders, setAdminOrders] = useState([]);

  // 🎯 LOAD PRODUCTS FROM GOOGLE SHEETS ON COMPONENT MOUNT
  useEffect(() => {
    const initializeProducts = async () => {
      setLoading(true);
      try {
        console.log("🔄 Loading products from Google Sheets...");
        const loadedProducts = await loadProducts();
        setProducts(loadedProducts);
        setAdminProducts(loadedProducts); // Also set for admin panel
        console.log(`✅ Loaded ${loadedProducts.length} products successfully`);
      } catch (error) {
        console.error("❌ Failed to load products:", error);
        setProducts(fallbackProducts);
        setAdminProducts(fallbackProducts);
      }
      setLoading(false);
    };

    initializeProducts();
  }, []);

  // Initialize sample data
  useEffect(() => {
    // Sample reviews
    setReviews({
      1: [
        {
          id: 1,
          user: "John D.",
          rating: 5,
          comment: "Excellent product! Fast delivery.",
          date: "2024-01-15",
        },
        {
          id: 2,
          user: "Sarah M.",
          rating: 4,
          comment: "Good quality, works as expected.",
          date: "2024-01-10",
        },
      ],
      2: [
        {
          id: 1,
          user: "Mike R.",
          rating: 5,
          comment: "Very powerful vacuum cleaner!",
          date: "2024-01-12",
        },
      ],
    });

    // Sample blog posts
    setBlogPostsState(blogPosts);

    // Sample FAQs
    setFaqsState(faqs);
  }, [blogPosts, faqs]);

  // 🎯 USE DYNAMIC PRODUCTS
  const allProducts = products;
  const homeCategories = categories
    .filter((cat) => cat !== "All")
    .map((cat) => ({
      name: cat,
      img: `https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=300&h=200&fit=crop`,
    }));

  // Filter products based on category and search
  const filtered = allProducts.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Cart functions
  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => {
      const price = parseInt(item.price.replace(/[^\d]/g, ""));
      return total + price * item.quantity;
    }, 0);
  };

  // Wishlist functions
  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        return prev.filter((item) => item.id !== product.id);
      }
      return [...prev, product];
    });
  };

  // User authentication
  const handleLogin = (email, password) => {
    // Simulate login
    setUser({
      id: 1,
      name: "John Doe",
      email: email,
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    });
  };

  const handleLogout = () => {
    setUser(null);
  };

  const handleRegister = (name, email, password) => {
    // Simulate registration
    setUser({
      id: 1,
      name: name,
      email: email,
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    });
  };

  // Review functions
  const addReview = (productId, rating, comment) => {
    const newReview = {
      id: Date.now(),
      user: user?.name || "Anonymous",
      rating,
      comment,
      date: new Date().toISOString().split("T")[0],
    };

    setReviews((prev) => ({
      ...prev,
      [productId]: [...(prev[productId] || []), newReview],
    }));
  };

  // WhatsApp function
  const handleWhatsApp = (productName) => {
    const message = `Hi, I'm interested in ${productName}`;
    const phone = businessInfo.whatsapp;
    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  // Order functions
  const createOrder = (orderData) => {
    const newOrder = {
      id: Date.now(),
      ...orderData,
      status: "confirmed",
      orderDate: new Date().toISOString(),
      estimatedDelivery: new Date(
        Date.now() + 7 * 24 * 60 * 60 * 1000
      ).toISOString(),
      trackingNumber: `AK${Date.now().toString().slice(-8)}`,
      items: cart,
      total: getCartTotal(),
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setCurrentOrder(newOrder);
    return newOrder;
  };

  const getOrderStatus = (order) => {
    const statuses = {
      confirmed: {
        text: "Order Confirmed",
        color: "bg-blue-500",
        progress: 25,
      },
      processing: { text: "Processing", color: "bg-yellow-500", progress: 50 },
      shipped: { text: "Shipped", color: "bg-purple-500", progress: 75 },
      delivered: { text: "Delivered", color: "bg-green-500", progress: 100 },
      cancelled: { text: "Cancelled", color: "bg-red-500", progress: 0 },
    };
    return statuses[order.status] || statuses.confirmed;
  };

  // Admin functions
  const adminLogin = (email, password) => {
    if (email === "admin@autokade.com" && password === "admin123") {
      setIsAdmin(true);
      setUser({
        id: 0,
        name: "Admin User",
        email: email,
        role: "admin",
      });
      return true;
    }
    return false;
  };

  const updateProduct = (productId, updates) => {
    setAdminProducts((prev) =>
      prev.map((product) =>
        product.id === productId ? { ...product, ...updates } : product
      )
    );
    // Also update main products if needed
    setProducts((prev) =>
      prev.map((product) =>
        product.id === productId ? { ...product, ...updates } : product
      )
    );
  };

  const addNewProduct = (productData) => {
    const newProduct = {
      id: Date.now(),
      ...productData,
      inStock: true,
    };
    setAdminProducts((prev) => [newProduct, ...prev]);
    setProducts((prev) => [newProduct, ...prev]);
  };

  const updateOrderStatus = (orderId, newStatus) => {
    setAdminOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
  };

  // Navigation Component
  const Navigation = () => (
    <nav className="bg-white shadow-sm py-4 px-6 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-8">
          <button
            onClick={() => setCurrentPage("home")}
            className="text-2xl font-bold text-gray-900 hover:text-yellow-600 transition"
          >
            {businessInfo.name}
          </button>

          {/* Mobile menu button */}
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <div className="hidden md:flex space-x-6">
            <button
              onClick={() => setCurrentPage("home")}
              className={`font-medium ${
                currentPage === "home"
                  ? "text-yellow-600"
                  : "text-gray-600 hover:text-yellow-500"
              }`}
            >
              Home
            </button>
            <button
              onClick={() => setCurrentPage("shop")}
              className={`font-medium ${
                currentPage === "shop"
                  ? "text-yellow-600"
                  : "text-gray-600 hover:text-yellow-500"
              }`}
            >
              Shop
            </button>
            <button
              onClick={() => setCurrentPage("order-tracking")}
              className={`font-medium ${
                currentPage === "order-tracking"
                  ? "text-yellow-600"
                  : "text-gray-600 hover:text-yellow-500"
              }`}
            >
              Track Order
            </button>
            <button
              onClick={() => setCurrentPage("blog")}
              className={`font-medium ${
                currentPage === "blog"
                  ? "text-yellow-600"
                  : "text-gray-600 hover:text-yellow-500"
              }`}
            >
              Blog
            </button>
            <button
              onClick={() => setCurrentPage("gallery")}
              className={`font-medium ${
                currentPage === "gallery"
                  ? "text-yellow-600"
                  : "text-gray-600 hover:text-yellow-500"
              }`}
            >
              Gallery
            </button>
            <button
              onClick={() => setCurrentPage("faq")}
              className={`font-medium ${
                currentPage === "faq"
                  ? "text-yellow-600"
                  : "text-gray-600 hover:text-yellow-500"
              }`}
            >
              FAQ
            </button>
            {isAdmin && (
              <button
                onClick={() => setCurrentPage("admin")}
                className={`font-medium ${
                  currentPage === "admin"
                    ? "text-yellow-600"
                    : "text-gray-600 hover:text-yellow-500"
                }`}
              >
                Admin
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center space-x-4">
          {/* Search Bar */}
          <div className="relative hidden md:block">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              size={20}
            />
            <input
              ref={desktopSearchRef}
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
            />
          </div>

          {/* Wishlist */}
          <button
            onClick={() => setCurrentPage("wishlist")}
            className="relative p-2 text-gray-600 hover:text-yellow-600 transition"
          >
            <Heart size={20} />
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-yellow-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </button>

          {/* Cart Button */}
          <button
            onClick={() => setCurrentPage("cart")}
            className="relative p-2 text-gray-600 hover:text-yellow-600 transition"
          >
            <ShoppingCart size={20} />
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-yellow-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cart.reduce((total, item) => total + item.quantity, 0)}
              </span>
            )}
          </button>

          {/* User Auth */}
          {user ? (
            <div className="flex items-center space-x-2">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-8 h-8 rounded-full"
              />
              <span className="hidden md:inline text-sm font-medium">
                {user.name}
              </span>
              <button
                onClick={handleLogout}
                className="p-2 text-gray-600 hover:text-red-600"
              >
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <Button
              onClick={() => setCurrentPage("login")}
              variant="outline"
              className="hidden md:flex"
            >
              <User size={16} className="mr-1" /> Login
            </Button>
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t mt-4"
          >
            <div className="py-4 space-y-4">
              <input
                ref={mobileSearchRef}
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
              />
              <div className="flex flex-col space-y-2">
                {[
                  "home",
                  "shop",
                  "order-tracking",
                  "blog",
                  "gallery",
                  "faq",
                  "wishlist",
                  "cart",
                ].map((page) => (
                  <button
                    key={page}
                    onClick={() => {
                      setCurrentPage(page);
                      setMobileMenuOpen(false);
                    }}
                    className={`text-left px-4 py-2 rounded-md ${
                      currentPage === page
                        ? "bg-yellow-50 text-yellow-600"
                        : "text-gray-600"
                    }`}
                  >
                    {page
                      .split("-")
                      .map(
                        (word) => word.charAt(0).toUpperCase() + word.slice(1)
                      )
                      .join(" ")}
                  </button>
                ))}
                {isAdmin && (
                  <button
                    onClick={() => {
                      setCurrentPage("admin");
                      setMobileMenuOpen(false);
                    }}
                    className="text-left px-4 py-2 rounded-md text-gray-600"
                  >
                    Admin
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );

  // 🎯 LOADING COMPONENT
  if (loading && currentPage !== "home") {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500 mx-auto mb-4"></div>
          <p className="text-gray-600">
            Loading products from Google Sheets...
          </p>
          <p className="text-sm text-gray-500 mt-2">
            This may take a few seconds
          </p>
        </div>
      </div>
    );
  }

  // Home Page Component
  const HomePage = () => {
    const featured = products.filter((product) => product.inStock).slice(0, 3);

    return (
      <div className="space-y-12">
        {/* Hero Section */}
        <section className="text-center space-y-6 py-8">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-gray-900"
          >
            Premium Car Accessories for Every Journey
          </motion.h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {businessInfo.description}
          </p>
          <Button
            className="px-8 py-3 text-lg"
            onClick={() => setCurrentPage("shop")}
          >
            Shop Now
          </Button>
        </section>

        {/* Loading State for Home Page */}
        {loading && (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-yellow-500 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading featured products...</p>
          </div>
        )}

        {/* Categories */}
        <section>
          <h2 className="text-2xl font-semibold mb-8 text-center">
            Shop by Category
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {homeCategories.map((cat, index) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card
                  className="hover:shadow-lg cursor-pointer transition-shadow"
                  onClick={() => {
                    setCurrentPage("shop");
                    setSelectedCategory(cat.name);
                  }}
                >
                  <CardContent className="text-center p-4">
                    <img
                      src={cat.img}
                      alt={cat.name}
                      className="w-full h-24 object-cover rounded-lg mb-2"
                    />
                    <p className="font-semibold text-gray-800">{cat.name}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Featured Products */}
        {!loading && (
          <section>
            <h2 className="text-2xl font-semibold mb-8 text-center">
              Featured Products
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featured.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                >
                  <Card className="hover:shadow-lg transition-shadow">
                    <CardContent className="space-y-4">
                      <img
                        src={item.images[0]}
                        alt={item.name}
                        className="w-full h-48 object-cover rounded-lg cursor-pointer"
                        onClick={() => {
                          setSelectedProduct(item);
                          setCurrentPage("product-detail");
                        }}
                      />
                      <h3 className="font-semibold text-lg text-gray-800">
                        {item.name}
                      </h3>
                      <div className="flex items-center gap-2">
                        <span className="text-yellow-600 font-bold text-xl">
                          {item.price}
                        </span>
                        {item.originalPrice && (
                          <span className="text-gray-400 line-through text-sm">
                            {item.originalPrice}
                          </span>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <Button
                          className="flex-1 gap-2"
                          onClick={() => addToCart(item)}
                          disabled={!item.inStock}
                        >
                          <ShoppingCart size={18} />
                          {item.inStock ? "Add to Cart" : "Out of Stock"}
                        </Button>
                        <Button
                          variant="outline"
                          className="flex-1 gap-2"
                          onClick={() => handleWhatsApp(item.name)}
                        >
                          <Phone size={18} /> Inquire
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* About Section */}
        <section className="bg-gray-100 rounded-2xl p-8 text-center space-y-6">
          <h2 className="text-2xl font-semibold">About {businessInfo.name}</h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg">
            {businessInfo.description}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <Truck className="text-yellow-500 mx-auto" size={32} />
              <h3 className="font-semibold">Islandwide Delivery</h3>
              <p className="text-gray-600">Free delivery in Kandy area</p>
            </div>
            <div className="space-y-2">
              <Shield className="text-yellow-500 mx-auto" size={32} />
              <h3 className="font-semibold">Warranty</h3>
              <p className="text-gray-600">6 months warranty</p>
            </div>
            <div className="space-y-2">
              <Headphones className="text-yellow-500 mx-auto" size={32} />
              <h3 className="font-semibold">Support</h3>
              <p className="text-gray-600">Local customer support</p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="text-center space-y-6">
          <h2 className="text-2xl font-semibold">Contact Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center justify-center gap-3">
              <MapPin className="text-yellow-500" size={24} />
              <div className="text-left">
                <p className="font-semibold">Location</p>
                <p className="text-gray-600">{businessInfo.address}</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3">
              <Phone className="text-yellow-500" size={24} />
              <div className="text-left">
                <p className="font-semibold">WhatsApp</p>
                <p className="text-gray-600">{businessInfo.whatsapp}</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3">
              <Mail className="text-yellow-500" size={24} />
              <div className="text-left">
                <p className="font-semibold">Email</p>
                <p className="text-gray-600">{businessInfo.email}</p>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div className="flex justify-center space-x-4 mt-6">
            <button
              className="p-2 bg-gray-100 rounded-full hover:bg-yellow-500 transition"
              onClick={() => handleWhatsApp("general inquiry")}
            >
              <MessageCircle size={20} />
            </button>
            <button className="p-2 bg-gray-100 rounded-full hover:bg-yellow-500 transition">
              <Share2 size={20} />
            </button>
          </div>
        </section>
      </div>
    );
  };

  // Shop Page Component - UPDATED WITH DYNAMIC PRODUCTS
  const ShopPage = () => (
    <div className="p-4 md:p-10 space-y-10">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-2"
      >
        <h1 className="text-4xl font-bold">Shop Car Accessories</h1>
        <p className="text-gray-600">
          Discover {businessInfo.name}'s complete range of CARSUN car care and
          performance products.
        </p>
      </motion.div>

      {/* Loading State */}
      {loading && (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-yellow-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading products...</p>
        </div>
      )}

      {/* Search and Filter */}
      {!loading && (
        <>
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
            <div className="flex-1 w-full md:max-w-md">
              <div className="relative">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <Button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`${
                    selectedCategory === cat
                      ? "bg-yellow-500 text-black"
                      : "bg-gray-100 text-gray-700"
                  } hover:bg-yellow-400 transition`}
                >
                  <Filter size={16} className="mr-1" /> {cat}
                </Button>
              ))}
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {filtered.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="hover:shadow-lg transition relative">
                  <CardContent className="p-4 text-center space-y-3">
                    {/* Wishlist Button */}
                    <button
                      onClick={() => toggleWishlist(product)}
                      className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:bg-yellow-50 transition"
                    >
                      <Heart
                        size={18}
                        className={
                          wishlist.find((item) => item.id === product.id)
                            ? "fill-red-500 text-red-500"
                            : "text-gray-400"
                        }
                      />
                    </button>

                    {/* Out of Stock Badge */}
                    {!product.inStock && (
                      <div className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded text-xs font-semibold">
                        Out of Stock
                      </div>
                    )}

                    {/* Discount Badge */}
                    {product.originalPrice && (
                      <div className="absolute top-3 left-3 bg-green-500 text-white px-2 py-1 rounded text-xs font-semibold">
                        SALE
                      </div>
                    )}

                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-40 object-cover rounded-xl cursor-pointer"
                      onClick={() => {
                        setSelectedProduct(product);
                        setCurrentPage("product-detail");
                      }}
                    />
                    <h3 className="font-semibold">{product.name}</h3>

                    {/* Pricing with Original Price */}
                    <div className="flex items-center justify-center gap-2">
                      <p className="text-yellow-600 font-bold">
                        {product.price}
                      </p>
                      {product.originalPrice && (
                        <p className="text-gray-400 line-through text-sm">
                          {product.originalPrice}
                        </p>
                      )}
                    </div>

                    <div className="flex justify-center gap-2">
                      <Button
                        className="bg-yellow-500 text-black flex items-center gap-1"
                        onClick={() => addToCart(product)}
                        disabled={!product.inStock}
                      >
                        <ShoppingCart size={18} />
                        {product.inStock ? "Add to Cart" : "Out of Stock"}
                      </Button>
                      <Button
                        variant="outline"
                        className="flex items-center gap-1"
                        onClick={() => handleWhatsApp(product.name)}
                      >
                        <Phone size={18} /> WhatsApp
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">
                No products found matching your criteria.
              </p>
              <Button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All");
                }}
                className="mt-4"
              >
                Clear Filters
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );

  // Product Detail Page with Multiple Images - UPDATED
  const ProductDetailPage = () => {
    const [selectedImageIndex, setSelectedImageIndex] = useState(0);

    if (!selectedProduct) return <div>Product not found</div>;

    const productReviews = reviews[selectedProduct.id] || [];

    return (
      <div className="max-w-6xl mx-auto p-4 md:p-10">
        <button
          onClick={() => setCurrentPage("shop")}
          className="flex items-center gap-2 text-gray-600 hover:text-yellow-600 mb-6"
        >
          ← Back to Shop
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Image Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="bg-gray-100 rounded-xl p-4">
              <img
                src={selectedProduct.images[selectedImageIndex]}
                alt={selectedProduct.name}
                className="w-full h-96 object-contain rounded-lg"
              />
            </div>

            {/* Image Thumbnails */}
            {selectedProduct.images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto py-2">
                {selectedProduct.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg border-2 overflow-hidden ${
                      selectedImageIndex === index
                        ? "border-yellow-500"
                        : "border-gray-300"
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${selectedProduct.name} view ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {selectedProduct.name}
              </h1>
              <p className="text-gray-600 mt-2">{selectedProduct.category}</p>
            </div>

            {/* Pricing with Original Price */}
            <div className="flex items-center gap-4">
              <span className="text-2xl font-bold text-yellow-600">
                {selectedProduct.price}
              </span>
              {selectedProduct.originalPrice && (
                <span className="text-lg text-gray-400 line-through">
                  {selectedProduct.originalPrice}
                </span>
              )}
            </div>

            <p className="text-gray-700">{selectedProduct.description}</p>

            {/* Features */}
            <div>
              <h3 className="font-semibold mb-2">Features:</h3>
              <ul className="list-disc list-inside space-y-1 text-gray-600">
                {selectedProduct.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </div>

            {/* Stock Status */}
            <div
              className={`text-lg ${
                selectedProduct.inStock ? "text-green-600" : "text-red-600"
              }`}
            >
              {selectedProduct.inStock ? "✓ In Stock" : "✗ Out of Stock"}
            </div>

            {/* Add to Cart */}
            <div className="flex gap-4">
              <Button
                className="flex-1 bg-yellow-500 text-black"
                onClick={() => addToCart(selectedProduct)}
                disabled={!selectedProduct.inStock}
              >
                <ShoppingCart size={18} className="mr-2" />
                {selectedProduct.inStock ? "Add to Cart" : "Out of Stock"}
              </Button>
              <Button
                variant="outline"
                onClick={() => toggleWishlist(selectedProduct)}
              >
                <Heart
                  size={18}
                  className={
                    wishlist.find((item) => item.id === selectedProduct.id)
                      ? "fill-red-500 text-red-500"
                      : ""
                  }
                />
              </Button>
            </div>

            {/* Share */}
            <div className="flex items-center gap-2">
              <span className="text-gray-600">Share:</span>
              <button className="p-2 bg-gray-100 rounded hover:bg-yellow-500 transition">
                <Share2 size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>

          {/* Add Review Form */}
          {user && (
            <div className="bg-gray-50 p-6 rounded-lg mb-6">
              <h3 className="font-semibold mb-4">Add Your Review</h3>
              <div className="space-y-4">
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button key={star} className="text-yellow-400">
                      <Star size={24} />
                    </button>
                  ))}
                </div>
                <textarea
                  placeholder="Share your experience..."
                  className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                  rows="3"
                ></textarea>
                <Button>Submit Review</Button>
              </div>
            </div>
          )}

          {/* Reviews List */}
          <div className="space-y-4">
            {productReviews.map((review) => (
              <div key={review.id} className="border-b pb-4">
                <div className="flex items-center gap-4 mb-2">
                  <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                    <User size={20} className="text-gray-500" />
                  </div>
                  <div>
                    <p className="font-semibold">{review.user}</p>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={16}
                          className={
                            i < review.rating
                              ? "text-yellow-400 fill-yellow-400"
                              : "text-gray-300"
                          }
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-700">{review.comment}</p>
                <p className="text-gray-500 text-sm mt-2">{review.date}</p>
              </div>
            ))}

            {productReviews.length === 0 && (
              <p className="text-gray-500 text-center py-8">
                No reviews yet. Be the first to review!
              </p>
            )}
          </div>
        </div>
      </div>
    );
  };

  // Shopping Cart Page - UPDATED
  const CartPage = () => (
    <div className="max-w-6xl mx-auto p-4 md:p-10">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

      {cart.length === 0 ? (
        <div className="text-center py-12">
          <ShoppingCart size={64} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500 text-lg mb-4">Your cart is empty</p>
          <Button onClick={() => setCurrentPage("shop")}>
            Continue Shopping
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <Card key={item.id}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <img
                      src={item.images[0]}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold">{item.name}</h3>
                      <p className="text-yellow-600 font-bold">{item.price}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        className="p-1 rounded-full bg-gray-100 hover:bg-gray-200"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="p-1 rounded-full bg-gray-100 hover:bg-gray-200"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-full"
                    >
                      <X size={16} />
                    </button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-4">Order Summary</h3>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>Rs. {getCartTotal().toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>Rs. 0</span>
                  </div>
                  <div className="flex justify-between font-semibold text-lg">
                    <span>Total</span>
                    <span>Rs. {getCartTotal().toLocaleString()}</span>
                  </div>
                </div>
                <Button
                  className="w-full bg-yellow-500 text-black hover:bg-yellow-600"
                  onClick={() => setCurrentPage("checkout")}
                >
                  Proceed to Checkout
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );

  // Wishlist Page
  const WishlistPage = () => (
    <div className="max-w-6xl mx-auto p-4 md:p-10">
      <h1 className="text-3xl font-bold mb-8">My Wishlist</h1>

      {wishlist.length === 0 ? (
        <div className="text-center py-12">
          <Heart size={64} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500 text-lg mb-4">Your wishlist is empty</p>
          <Button onClick={() => setCurrentPage("shop")}>
            Explore Products
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {wishlist.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="hover:shadow-lg transition relative">
                <CardContent className="p-4 text-center space-y-3">
                  <button
                    onClick={() => toggleWishlist(product)}
                    className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:bg-red-50 transition"
                  >
                    <Heart size={18} className="fill-red-500 text-red-500" />
                  </button>

                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-40 object-cover rounded-xl cursor-pointer"
                    onClick={() => {
                      setSelectedProduct(product);
                      setCurrentPage("product-detail");
                    }}
                  />
                  <h3 className="font-semibold">{product.name}</h3>
                  <p className="text-yellow-600 font-bold">{product.price}</p>
                  <div className="flex justify-center gap-2">
                    <Button
                      className="bg-yellow-500 text-black flex items-center gap-1"
                      onClick={() => addToCart(product)}
                    >
                      <ShoppingCart size={18} /> Add to Cart
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );

  // Blog Page
  const BlogPage = () => (
    <div className="max-w-6xl mx-auto p-4 md:p-10">
      <h1 className="text-3xl font-bold mb-8">AutoKade Blog</h1>
      <p className="text-gray-600 mb-8">
        Car care tips, product guides, and industry insights
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {blogPostsState.map((post) => (
          <Card
            key={post.id}
            className="hover:shadow-lg transition cursor-pointer"
          >
            <CardContent className="p-0">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-48 object-cover rounded-t-lg"
              />
              <div className="p-6">
                <h3 className="font-semibold text-lg mb-2">{post.title}</h3>
                <p className="text-gray-600 mb-4">{post.excerpt}</p>
                <div className="flex justify-between items-center text-sm text-gray-500">
                  <span>{post.author}</span>
                  <span>{post.date}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  // FAQ Page
  const FAQPage = () => (
    <div className="max-w-4xl mx-auto p-4 md:p-10">
      <h1 className="text-3xl font-bold mb-8">Frequently Asked Questions</h1>

      <div className="space-y-4">
        {faqsState.map((faq, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <h3 className="font-semibold mb-2">{faq.question}</h3>
              <p className="text-gray-600">{faq.answer}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  // Gallery Page
  const GalleryPage = () => (
    <div className="max-w-6xl mx-auto p-4 md:p-10">
      <h1 className="text-3xl font-bold mb-8">Product Gallery</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {allProducts.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="overflow-hidden">
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
              />
              <CardContent className="p-4">
                <h3 className="font-semibold text-center">{product.name}</h3>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );

  // Login/Register Page
  const AuthPage = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({
      name: "",
      email: "",
      password: "",
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      if (isLogin) {
        handleLogin(formData.email, formData.password);
      } else {
        handleRegister(formData.name, formData.email, formData.password);
      }
      setCurrentPage("home");
    };

    return (
      <div className="max-w-md mx-auto p-4 md:p-10">
        <Card>
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold mb-6 text-center">
              {isLogin ? "Login" : "Create Account"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              {!isLogin && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-yellow-500 text-black hover:bg-yellow-600"
              >
                {isLogin ? "Login" : "Create Account"}
              </Button>
            </form>

            <div className="mt-4 text-center">
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-yellow-600 hover:text-yellow-700"
              >
                {isLogin
                  ? "Don't have an account? Sign up"
                  : "Already have an account? Login"}
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  // Checkout Page
  const CheckoutPage = () => {
    const [checkoutStep, setCheckoutStep] = useState("shipping");
    const [shippingData, setShippingData] = useState({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      street: "",
      city: "",
      postalCode: "",
      paymentMethod: "cash_on_delivery",
    });
    const [isProcessing, setIsProcessing] = useState(false);

    const handleSubmitOrder = async () => {
      if (!user) {
        alert("Please login to complete your order");
        setCurrentPage("login");
        return;
      }

      setIsProcessing(true);

      try {
        // Create order without payment processing
        const order = createOrder({
          shippingAddress: shippingData,
          customer: { id: user.id, name: user.name, email: user.email },
        });

        // Send WhatsApp message with order details
        sendOrderWhatsApp(order);

        setCurrentOrder(order);
        setCheckoutStep("complete");
      } catch (error) {
        alert("Failed to place order. Please try again.");
      } finally {
        setIsProcessing(false);
      }
    };

    // WhatsApp order function
    const sendOrderWhatsApp = (order) => {
      const phone = businessInfo.whatsapp;

      // Format order details for WhatsApp
      const orderDetails = `
      🛒 *NEW ORDER - AutoKade* 🛒
      
      *Order #:* ${order.trackingNumber}
      *Customer:* ${shippingData.firstName} ${shippingData.lastName}
      *Phone:* ${shippingData.phone}
      *Email:* ${shippingData.email}
      
      *Shipping Address:*
      ${shippingData.street}
      ${shippingData.city}, ${shippingData.postalCode}
      
      *Order Items:*
      ${order.items
        .map((item) => `• ${item.name} x ${item.quantity} - ${item.price}`)
        .join("\n")}
      
      *Order Total:* Rs. ${order.total.toLocaleString()}
      *Payment Method:* ${shippingData.paymentMethod.toUpperCase()}
      
      *Order Date:* ${new Date().toLocaleDateString()}
        `.trim();

      const message = encodeURIComponent(orderDetails);
      window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
    };

    if (cart.length === 0 && checkoutStep !== "complete") {
      return (
        <div className="max-w-4xl mx-auto p-4 md:p-10 text-center">
          <h1 className="text-3xl font-bold mb-4">Checkout</h1>
          <p className="text-gray-600 mb-6">Your cart is empty</p>
          <Button onClick={() => setCurrentPage("shop")}>
            Continue Shopping
          </Button>
        </div>
      );
    }

    return (
      <div className="max-w-6xl mx-auto p-4 md:p-10">
        {/* Checkout Steps */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center">
            {["shipping", "payment", "review", "complete"].map(
              (step, index) => (
                <React.Fragment key={step}>
                  <div
                    className={`flex flex-col items-center ${
                      checkoutStep === step
                        ? "text-yellow-600"
                        : checkoutStep === "complete" && step === "complete"
                        ? "text-green-600"
                        : "text-gray-400"
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                        checkoutStep === step
                          ? "bg-yellow-500 border-yellow-500 text-white"
                          : checkoutStep === "complete" &&
                            ["shipping", "payment", "review"].includes(step)
                          ? "bg-green-500 border-green-500 text-white"
                          : "border-gray-300"
                      }`}
                    >
                      {checkoutStep === "complete" && step !== "complete"
                        ? "✓"
                        : index + 1}
                    </div>
                    <span className="text-xs mt-1 capitalize">{step}</span>
                  </div>
                  {index < 3 && (
                    <div
                      className={`w-16 h-1 ${
                        index <
                        (checkoutStep === "complete"
                          ? 3
                          : [
                              "shipping",
                              "payment",
                              "review",
                              "complete",
                            ].indexOf(checkoutStep))
                          ? "bg-yellow-500"
                          : "bg-gray-300"
                      }`}
                    />
                  )}
                </React.Fragment>
              )
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            {checkoutStep === "shipping" && (
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-xl font-semibold mb-4">
                    Shipping Information
                  </h2>
                  <form className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          First Name
                        </label>
                        <input
                          type="text"
                          required
                          value={shippingData.firstName}
                          onChange={(e) =>
                            setShippingData({
                              ...shippingData,
                              firstName: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Last Name
                        </label>
                        <input
                          type="text"
                          required
                          value={shippingData.lastName}
                          onChange={(e) =>
                            setShippingData({
                              ...shippingData,
                              lastName: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Email
                        </label>
                        <input
                          type="email"
                          required
                          value={shippingData.email}
                          onChange={(e) =>
                            setShippingData({
                              ...shippingData,
                              email: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Phone
                        </label>
                        <input
                          type="tel"
                          required
                          value={shippingData.phone}
                          onChange={(e) =>
                            setShippingData({
                              ...shippingData,
                              phone: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Street Address
                      </label>
                      <input
                        type="text"
                        required
                        value={shippingData.street}
                        onChange={(e) =>
                          setShippingData({
                            ...shippingData,
                            street: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          City
                        </label>
                        <input
                          type="text"
                          required
                          value={shippingData.city}
                          onChange={(e) =>
                            setShippingData({
                              ...shippingData,
                              city: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Postal Code
                        </label>
                        <input
                          type="text"
                          required
                          value={shippingData.postalCode}
                          onChange={(e) =>
                            setShippingData({
                              ...shippingData,
                              postalCode: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                        />
                      </div>
                    </div>

                    <Button
                      onClick={() => setCheckoutStep("payment")}
                      className="w-full bg-yellow-500 text-black hover:bg-yellow-600"
                    >
                      Continue to Payment
                    </Button>
                  </form>
                </CardContent>
              </Card>
            )}

            {checkoutStep === "payment" && (
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-xl font-semibold mb-4">
                    Order Confirmation
                  </h2>
                  <p className="text-gray-600 mb-6">
                    We'll contact you via WhatsApp to confirm your order and
                    arrange payment & delivery. Choose your preferred payment
                    method:
                  </p>

                  <div className="space-y-4">
                    {[
                      {
                        value: "cash_on_delivery",
                        label: "💵 Cash on Delivery",
                        description: "Pay when you receive the items",
                      },
                      {
                        value: "bank_transfer",
                        label: "🏦 Bank Transfer",
                        description: "Transfer to our bank account",
                      },
                    ].map((method) => (
                      <label
                        key={method.value}
                        className="flex items-start space-x-3 p-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50"
                      >
                        <input
                          type="radio"
                          name="paymentMethod"
                          value={method.value}
                          checked={shippingData.paymentMethod === method.value}
                          onChange={(e) =>
                            setShippingData({
                              ...shippingData,
                              paymentMethod: e.target.value,
                            })
                          }
                          className="text-yellow-500 focus:ring-yellow-500 mt-1"
                        />
                        <div className="flex-1">
                          <span className="font-medium">{method.label}</span>
                          <p className="text-sm text-gray-600 mt-1">
                            {method.description}
                          </p>
                        </div>
                      </label>
                    ))}
                  </div>

                  <div className="mt-6 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                    <div className="flex items-start space-x-3">
                      <div className="text-yellow-600 mt-0.5">
                        <svg
                          className="w-5 h-5"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <div className="text-sm text-yellow-800">
                        <p className="font-medium">WhatsApp Confirmation</p>
                        <p>
                          After placing your order, we'll contact you on
                          WhatsApp to confirm details and arrange delivery.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4 mt-6">
                    <Button
                      variant="outline"
                      onClick={() => setCheckoutStep("shipping")}
                      className="flex-1"
                    >
                      Back
                    </Button>
                    <Button
                      onClick={() => setCheckoutStep("review")}
                      className="flex-1 bg-yellow-500 text-black hover:bg-yellow-600"
                    >
                      Continue to Review
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {checkoutStep === "review" && (
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-xl font-semibold mb-4">Order Review</h2>

                  <div className="space-y-6">
                    <div>
                      <h3 className="font-semibold mb-2">
                        Shipping Information
                      </h3>
                      <p>
                        {shippingData.firstName} {shippingData.lastName}
                      </p>
                      <p>{shippingData.street}</p>
                      <p>
                        {shippingData.city}, {shippingData.postalCode}
                      </p>
                      <p>{shippingData.phone}</p>
                      <p>{shippingData.email}</p>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-2">Payment Method</h3>
                      <p className="capitalize">{shippingData.paymentMethod}</p>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-2">Order Items</h3>
                      <div className="space-y-2">
                        {cart.map((item) => (
                          <div key={item.id} className="flex justify-between">
                            <span>
                              {item.name} x {item.quantity}
                            </span>
                            <span>
                              Rs.{" "}
                              {(
                                parseInt(item.price.replace(/[^\d]/g, "")) *
                                item.quantity
                              ).toLocaleString()}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4 mt-6">
                    <Button
                      variant="outline"
                      onClick={() => setCheckoutStep("payment")}
                      className="flex-1"
                    >
                      Back
                    </Button>
                    <Button
                      onClick={handleSubmitOrder}
                      disabled={isProcessing}
                      className="flex-1 bg-yellow-500 text-black hover:bg-yellow-600"
                    >
                      {isProcessing ? "Processing..." : "Place Order"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {checkoutStep === "complete" && currentOrder && (
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg
                      className="w-8 h-8 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M5 13l4 4L19 7"
                      ></path>
                    </svg>
                  </div>
                  <h2 className="text-2xl font-semibold mb-2">
                    Order Confirmed!
                  </h2>
                  <p className="text-gray-600 mb-4">
                    Thank you for your order. Your tracking number is:
                    <strong className="block text-lg">
                      #{currentOrder.trackingNumber}
                    </strong>
                  </p>
                  <p className="text-gray-600 mb-6">
                    We've sent a confirmation email to {shippingData.email}
                  </p>
                  <div className="flex gap-4 justify-center">
                    <Button
                      onClick={() => {
                        setCurrentPage("order-tracking");
                      }}
                    >
                      Track Order
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setCurrentPage("shop")}
                    >
                      Continue Shopping
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-4">Order Summary</h3>
                <div className="space-y-3 mb-4">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex justify-between items-center"
                    >
                      <div>
                        <p className="font-medium text-sm">{item.name}</p>
                        <p className="text-gray-600 text-sm">
                          Qty: {item.quantity}
                        </p>
                      </div>
                      <p className="text-yellow-600 font-semibold">
                        Rs.{" "}
                        {(
                          parseInt(item.price.replace(/[^\d]/g, "")) *
                          item.quantity
                        ).toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="border-t pt-4 space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>Rs. {getCartTotal().toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>Rs. 0</span>
                  </div>
                  <div className="flex justify-between font-semibold text-lg border-t pt-2">
                    <span>Total</span>
                    <span>Rs. {getCartTotal().toLocaleString()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  };

  // Order Tracking Page
  const OrderTrackingPage = () => {
    const [trackingId, setTrackingId] = useState("");
    const [searchedOrder, setSearchedOrder] = useState(null);

    const handleTrackOrder = () => {
      const order =
        orders.find((o) => o.trackingNumber === trackingId) ||
        adminOrders.find((o) => o.trackingNumber === trackingId);
      setSearchedOrder(order || null);
    };

    return (
      <div className="max-w-4xl mx-auto p-4 md:p-10">
        <h1 className="text-3xl font-bold mb-8">Track Your Order</h1>

        {/* Search Section */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex gap-4">
              <input
                type="text"
                placeholder="Enter tracking number (e.g., AK12345678)"
                value={trackingId}
                onChange={(e) => setTrackingId(e.target.value.toUpperCase())}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
              />
              <Button onClick={handleTrackOrder}>Track Order</Button>
            </div>
          </CardContent>
        </Card>

        {/* Order Status */}
        {searchedOrder ? (
          <Card>
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-lg font-semibold">
                    Order #{searchedOrder.trackingNumber}
                  </h3>
                  <p className="text-gray-600">
                    Placed on{" "}
                    {new Date(searchedOrder.orderDate).toLocaleDateString()}
                  </p>
                </div>
                <div
                  className={`px-3 py-1 rounded-full text-white ${
                    getOrderStatus(searchedOrder).color
                  }`}
                >
                  {getOrderStatus(searchedOrder).text}
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-6">
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>Confirmed</span>
                  <span>Processing</span>
                  <span>Shipped</span>
                  <span>Delivered</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`${
                      getOrderStatus(searchedOrder).color
                    } h-2 rounded-full transition-all duration-500`}
                    style={{
                      width: `${getOrderStatus(searchedOrder).progress}%`,
                    }}
                  ></div>
                </div>
              </div>

              {/* Order Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2">Shipping Address</h4>
                  <p className="text-gray-600">
                    {searchedOrder.shippingAddress?.street}
                  </p>
                  <p className="text-gray-600">
                    {searchedOrder.shippingAddress?.city},{" "}
                    {searchedOrder.shippingAddress?.postalCode}
                  </p>
                  <p className="text-gray-600">
                    {searchedOrder.shippingAddress?.phone}
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Order Summary</h4>
                  <div className="space-y-1 text-gray-600">
                    <p>Items: {searchedOrder.items?.length}</p>
                    <p>Total: Rs. {searchedOrder.total?.toLocaleString()}</p>
                    <p>
                      Estimated Delivery:{" "}
                      {new Date(
                        searchedOrder.estimatedDelivery
                      ).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>

              {/* Order Items */}
              <div className="mt-6">
                <h4 className="font-semibold mb-4">Order Items</h4>
                <div className="space-y-3">
                  {searchedOrder.items?.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg"
                    >
                      <img
                        src={item.images[0]}
                        alt={item.name}
                        className="w-12 h-12 object-cover rounded"
                      />
                      <div className="flex-1">
                        <p className="font-medium">{item.name}</p>
                        <p className="text-gray-600">Qty: {item.quantity}</p>
                      </div>
                      <p className="text-yellow-600 font-semibold">
                        {item.price}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ) : searchedOrder === null && trackingId ? (
          <div className="text-center py-8">
            <p className="text-gray-500">
              No order found with tracking number: {trackingId}
            </p>
          </div>
        ) : null}

        {/* Recent Orders (for logged-in users) */}
        {user && orders.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold mb-6">My Recent Orders</h2>
            <div className="space-y-4">
              {orders.slice(0, 3).map((order) => (
                <Card
                  key={order.id}
                  className="cursor-pointer hover:shadow-md transition"
                >
                  <CardContent className="p-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-semibold">
                          Order #{order.trackingNumber}
                        </p>
                        <p className="text-gray-600 text-sm">
                          {new Date(order.orderDate).toLocaleDateString()} • Rs.{" "}
                          {order.total.toLocaleString()}
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span
                          className={`px-3 py-1 rounded-full text-white text-sm ${
                            getOrderStatus(order).color
                          }`}
                        >
                          {getOrderStatus(order).text}
                        </span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setTrackingId(order.trackingNumber);
                            setSearchedOrder(order);
                          }}
                        >
                          View Details
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  // Admin Panel
  const AdminPanel = () => {
    const [adminTab, setAdminTab] = useState("dashboard");
    const [newProduct, setNewProduct] = useState({
      name: "",
      category: "",
      price: "",
      originalPrice: "",
      description: "",
      features: [""],
    });

    if (!isAdmin) {
      return (
        <div className="max-w-md mx-auto p-4 md:p-10">
          <Card>
            <CardContent className="p-6 text-center">
              <h2 className="text-xl font-semibold mb-4">
                Admin Access Required
              </h2>
              <p className="text-gray-600 mb-4">
                Please log in with admin credentials.
              </p>
              <Button onClick={() => setCurrentPage("login")}>
                Go to Login
              </Button>
            </CardContent>
          </Card>
        </div>
      );
    }

    return (
      <div className="max-w-7xl mx-auto p-4 md:p-10">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Admin Panel</h1>
          <div className="flex items-center gap-4">
            <span className="text-gray-600">Welcome, Admin!</span>
            <Button variant="outline" onClick={() => setIsAdmin(false)}>
              Exit Admin
            </Button>
          </div>
        </div>

        {/* Admin Tabs */}
        <div className="flex border-b mb-6">
          {["dashboard", "products", "orders", "analytics"].map((tab) => (
            <button
              key={tab}
              onClick={() => setAdminTab(tab)}
              className={`px-4 py-2 font-medium capitalize ${
                adminTab === tab
                  ? "border-b-2 border-yellow-500 text-yellow-600"
                  : "text-gray-600 hover:text-yellow-500"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Dashboard */}
        {adminTab === "dashboard" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="text-2xl font-bold text-yellow-600 mb-2">
                  Rs. 248,500
                </div>
                <div className="text-gray-600">Total Revenue</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="text-2xl font-bold text-blue-600 mb-2">42</div>
                <div className="text-gray-600">Total Orders</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="text-2xl font-bold text-green-600 mb-2">
                  {adminProducts.length}
                </div>
                <div className="text-gray-600">Products</div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Products Management */}
        {adminTab === "products" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Product Management</h2>
              <Button onClick={() => setAdminTab("add-product")}>
                Add New Product
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {adminProducts.map((product) => (
                <Card key={product.id}>
                  <CardContent className="p-4">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-40 object-cover rounded-lg mb-3"
                    />
                    <h3 className="font-semibold mb-2">{product.name}</h3>
                    <p className="text-yellow-600 font-bold mb-2">
                      {product.price}
                    </p>
                    {product.originalPrice && (
                      <p className="text-gray-400 line-through text-sm mb-2">
                        {product.originalPrice}
                      </p>
                    )}
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setNewProduct(product);
                          setAdminTab("edit-product");
                        }}
                      >
                        Edit
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          updateProduct(product.id, {
                            inStock: !product.inStock,
                          })
                        }
                      >
                        {product.inStock ? "Disable" : "Enable"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Orders Management */}
        {adminTab === "orders" && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Order Management</h2>
            {adminOrders.map((order) => (
              <Card key={order.id}>
                <CardContent className="p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold">
                        Order #{order.trackingNumber}
                      </p>
                      <p className="text-gray-600 text-sm">
                        {new Date(order.orderDate).toLocaleDateString()} • Rs.{" "}
                        {order.total.toLocaleString()}
                      </p>
                      <p className="text-sm">
                        {order.customer?.name} • {order.customer?.email}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <select
                        value={order.status}
                        onChange={(e) =>
                          updateOrderStatus(order.id, e.target.value)
                        }
                        className="px-3 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                      >
                        <option value="confirmed">Confirmed</option>
                        <option value="processing">Processing</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    );
  };

  // Render current page
  const renderCurrentPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage />;
      case "shop":
        return <ShopPage />;
      case "product-detail":
        return <ProductDetailPage />;
      case "cart":
        return <CartPage />;
      case "wishlist":
        return <WishlistPage />;
      case "blog":
        return <BlogPage />;
      case "gallery":
        return <GalleryPage />;
      case "faq":
        return <FAQPage />;
      case "login":
        return <AuthPage />;
      case "checkout":
        return <CheckoutPage />;
      case "order-tracking":
        return <OrderTrackingPage />;
      case "admin":
        return <AdminPanel />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      {renderCurrentPage()}
    </div>
  );
}
