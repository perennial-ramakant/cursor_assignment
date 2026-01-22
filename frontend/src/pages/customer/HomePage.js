import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Sparkles, TrendingUp, Heart } from "lucide-react";
import AppLayout from "@/components/layouts/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import mockApi from "@/services/mockApi";
import { toast } from "sonner";
import { getFirstImage } from "@/lib/imageUtils";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const HomePage = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [homepageSettings, setHomepageSettings] = useState({
    hero_image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&h=1000&fit=crop&q=80",
    hero_title_line1: "Where Comfort",
    hero_title_line2: "Meets Confidence",
    hero_subtitle: "Discover premium clothing that combines timeless elegance with modern style. From elegant kurtas to trendy casuals.",
    hero_badge_text: "New Collection 2026",
    statistic_number: "500+",
    statistic_label: "Premium Designs",
  });

  useEffect(() => {
    loadData();
    loadHomepageSettings();
  }, []);

  const loadHomepageSettings = async () => {
    try {
      const response = await mockApi.getHomepageSettings();
      if (response.success && response.data) {
        setHomepageSettings({
          hero_image: response.data.hero_image || homepageSettings.hero_image,
          hero_title_line1: response.data.hero_title_line1 || homepageSettings.hero_title_line1,
          hero_title_line2: response.data.hero_title_line2 || homepageSettings.hero_title_line2,
          hero_subtitle: response.data.hero_subtitle || homepageSettings.hero_subtitle,
          hero_badge_text: response.data.hero_badge_text || homepageSettings.hero_badge_text,
          statistic_number: response.data.statistic_number || homepageSettings.statistic_number,
          statistic_label: response.data.statistic_label || homepageSettings.statistic_label,
        });
      }
    } catch (error) {
      console.error("Error loading homepage settings:", error);
      // Use default values if API fails
    }
  };

  const loadData = async () => {
    try {
      console.log("Loading data from API...");
      const [categoriesRes, productsRes] = await Promise.all([
        mockApi.getCategories(),
        mockApi.getProducts({ featured: true })
      ]);

      console.log("Categories response:", categoriesRes);
      console.log("Products response:", productsRes);

      if (categoriesRes.success) {
        setCategories(categoriesRes.data || []);
      } else {
        console.error("Failed to load categories:", categoriesRes.message);
      }

      if (productsRes.success) {
        setFeaturedProducts(productsRes.data || []);
      } else {
        console.error("Failed to load products:", productsRes.message);
      }
    } catch (error) {
      console.error("Error loading data:", error);
    }
  };

  const handleNewsletterSubscribe = async (e) => {
    e.preventDefault();
    if (!email) {
      toast.error("Please enter your email");
      return;
    }

    setLoading(true);
    try {
      const response = await mockApi.subscribeNewsletter(email);
      if (response.success) {
        toast.success("Successfully subscribed to our newsletter!");
        setEmail("");
      } else {
        toast.error(response.message || "Failed to subscribe");
      }
    } catch (error) {
      toast.error("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout>
      <div className="min-h-screen bg-white">

      {/* Hero Section */}
      <section className="relative overflow-hidden" data-testid="hero-section">
        <div className="absolute inset-0 bg-gray-50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
                <Sparkles className="h-4 w-4 text-black" />
                <span className="text-sm font-medium text-gray-700">{homepageSettings.hero_badge_text}</span>
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
                <span className="text-black">
                  {homepageSettings.hero_title_line1}
                </span>
                <br />
                <span className="text-gray-900">{homepageSettings.hero_title_line2}</span>
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
                {homepageSettings.hero_subtitle}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-black hover:bg-gray-800 text-white px-8 py-6 text-lg rounded-none transition-all"
                  onClick={() => navigate("/shop")}
                  data-testid="shop-now-button"
                >
                  Shop Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white px-8 py-6 text-lg rounded-full transition-all"
                  onClick={() => navigate("/shop/Women's Wear")}
                  data-testid="explore-women-button"
                >
                  Explore Women's Collection
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src={homepageSettings.hero_image}
                  alt="Premium Fashion Collection"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&h=1000&fit=crop&q=80";
                  }}
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-6 backdrop-blur-sm bg-white/95">
                <div className="flex items-center space-x-3">
                  <div className="bg-black rounded-full p-3">
                    <TrendingUp className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{homepageSettings.statistic_number}</p>
                    <p className="text-sm text-gray-600">{homepageSettings.statistic_label}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20" data-testid="categories-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Shop By Category</h2>
            <p className="text-lg text-gray-600">Explore our curated collections</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/shop/${category.name}`}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
                data-testid={`category-${category.name.toLowerCase().replace(/[' ]/g, '-')}`}
              >
                <div className="aspect-[4/5]">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/50"></div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">{category.name}</h3>
                  <p className="text-sm text-gray-200 mb-4">{category.description}</p>
                  <div className="flex items-center text-white font-medium">
                    Explore Collection
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-white" data-testid="featured-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Featured Collection</h2>
            <p className="text-lg text-gray-600">Handpicked favorites just for you</p>
          </div>
          <Carousel className="w-full">
            <CarouselContent className="-ml-4">
              {featuredProducts.map((product) => (
                <CarouselItem key={product.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
                  <div
                    className="group cursor-pointer"
                    onClick={() => navigate(`/product/${product.id}`)}
                    data-testid={`featured-product-${product.id}`}
                  >
                    <div className="relative overflow-hidden rounded-none border border-gray-200 shadow-sm hover:shadow-md hover:border-gray-300 transition-all duration-300">
                      <div className="aspect-[3/4]">
                        <img
                          src={getFirstImage(product)}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/400x600?text=No+Image';
                          }}
                        />
                      </div>
                      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Heart className="h-5 w-5 text-rose-500" />
                      </div>
                    </div>
                    <div className="mt-4 space-y-2">
                      <h3 className="font-semibold text-lg text-gray-900 group-hover:text-black transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-sm text-gray-500">{product.category}</p>
                      <p className="text-xl font-bold text-gray-900">₹{product.price.toLocaleString()}</p>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="-left-4" />
            <CarouselNext className="-right-4" />
          </Carousel>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20" data-testid="newsletter-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-black rounded-none p-12 text-center text-white">
            <h2 className="text-4xl font-bold mb-4">Stay in Style</h2>
            <p className="text-lg mb-8 text-white/90">
              Subscribe to our newsletter for exclusive offers and latest collections
            </p>
            <form onSubmit={handleNewsletterSubscribe} className="max-w-md mx-auto flex gap-3">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-white/95 backdrop-blur-sm border-none text-gray-900 placeholder:text-gray-500 h-12 rounded-full px-6"
                data-testid="newsletter-email-input"
              />
              <Button
                type="submit"
                disabled={loading}
                className="bg-gray-900 hover:bg-gray-800 text-white px-8 rounded-full h-12 font-medium"
                data-testid="newsletter-submit-button"
              >
                {loading ? "Subscribing..." : "Subscribe"}
              </Button>
            </form>
          </div>
        </div>
      </section>
      </div>
    </AppLayout>
  );
};

export default HomePage;
