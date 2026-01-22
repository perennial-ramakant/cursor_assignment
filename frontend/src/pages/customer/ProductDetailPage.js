import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ShoppingBag, Heart, Truck, RefreshCcw, Shield, Star } from "lucide-react";
import AppLayout from "@/components/layouts/AppLayout";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import mockApi from "@/services/mockApi";
import { toast } from "sonner";
import { getProductImages } from "@/lib/imageUtils";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  useEffect(() => {
    loadProduct();
  }, [id]);

  const loadProduct = async () => {
    setLoading(true);
    try {
      const response = await mockApi.getProductById(id);
      if (response.success) {
        setProduct(response.data);
        setSelectedSize(response.data.sizes[0] || "");
        setSelectedColor(response.data.colors[0] || "");
        setSelectedImageIndex(0); // Reset to first image when product changes

        // Load related products
        const relatedRes = await mockApi.getProducts({ category: response.data.category });
        if (relatedRes.success) {
          setRelatedProducts(relatedRes.data.filter(p => p.id !== response.data.id).slice(0, 4));
        }
      }
    } catch (error) {
      console.error("Error loading product:", error);
      toast.error("Failed to load product");
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error("Please select a size");
      return;
    }
    if (!selectedColor) {
      toast.error("Please select a color");
      return;
    }

    addToCart(product, selectedSize, selectedColor, quantity);
    toast.success("Added to cart successfully!");
  };

  const handleBuyNow = async () => {
    if (!selectedSize) {
      toast.error("Please select a size");
      return;
    }
    if (!selectedColor) {
      toast.error("Please select a color");
      return;
    }

    // Wait for item to be added to cart
    await addToCart(product, selectedSize, selectedColor, quantity);
    toast.success("Added to cart! Redirecting to checkout...");
    // Small delay to ensure cart state is updated
    setTimeout(() => {
      navigate("/checkout");
    }, 800);
  };

  if (loading) {
    return (
      <AppLayout>
        <div className="min-h-screen bg-white">
          <div className="flex items-center justify-center h-96" data-testid="loading-indicator">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
          </div>
        </div>
      </AppLayout>
    );
  }

  if (!product) {
    return (
      <AppLayout>
        <div className="min-h-screen bg-white">
          <div className="text-center py-20" data-testid="product-not-found">
            <p className="text-xl text-gray-600">Product not found</p>
            <Button onClick={() => navigate("/shop")} className="mt-4">
              Back to Shop
            </Button>
          </div>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="min-h-screen bg-white">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4" data-testid="product-images">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-lg">
              <img
                src={getProductImages(product)[selectedImageIndex] || 'https://via.placeholder.com/400x600?text=No+Image'}
                alt={product.name}
                className="w-full h-full object-cover transition-opacity duration-300"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/400x600?text=No+Image';
                }}
              />
            </div>
            {getProductImages(product).length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {getProductImages(product).map((image, idx) => (
                  <div 
                    key={idx} 
                    className={`aspect-square rounded-xl overflow-hidden shadow cursor-pointer transition-all duration-300 ${
                      selectedImageIndex === idx 
                        ? 'ring-2 ring-amber-600 ring-offset-2 opacity-100' 
                        : 'hover:opacity-75 opacity-60'
                    }`}
                    onClick={() => setSelectedImageIndex(idx)}
                  >
                    <img 
                      src={image} 
                      alt={`${product.name} ${idx + 1}`} 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/400x600?text=No+Image';
                      }}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="space-y-6" data-testid="product-details">
            <div>
              <p className="text-sm text-gray-500 mb-2">{product.category} / {product.subcategory}</p>
              <h1 className="text-4xl font-bold text-gray-900 mb-4" data-testid="product-name">{product.name}</h1>
              <div className="flex items-center space-x-2 mb-4">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-sm text-gray-600">(4.5) 128 reviews</span>
              </div>
              <p className="text-4xl font-bold text-gray-900 mb-6" data-testid="product-price">
                ₹{product.price.toLocaleString()}
              </p>
            </div>

            <div className="border-t border-b border-gray-200 py-6 space-y-6">
              {/* Size Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-3">Select Size</label>
                <div className="flex flex-wrap gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-6 py-3 rounded-xl border-2 font-medium transition-all ${
                        selectedSize === size
                          ? "border-amber-600 bg-amber-50 text-amber-600"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      data-testid={`size-${size}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-3">Select Color</label>
                <div className="flex flex-wrap gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-6 py-3 rounded-xl border-2 font-medium transition-all ${
                        selectedColor === color
                          ? "border-amber-600 bg-amber-50 text-amber-600"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      data-testid={`color-${color.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-3">Quantity</label>
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 border-2 border-gray-200 rounded-xl hover:border-gray-300 font-medium"
                    data-testid="decrease-quantity"
                  >
                    -
                  </button>
                  <span className="text-xl font-medium w-12 text-center" data-testid="quantity-display">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 border-2 border-gray-200 rounded-xl hover:border-gray-300 font-medium"
                    data-testid="increase-quantity"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-4">
              <Button
                size="lg"
                className="w-full bg-black hover:bg-gray-800 text-white h-14 text-lg rounded-none transition-all"
                onClick={handleAddToCart}
                disabled={!product.inStock}
                data-testid="add-to-cart-button"
              >
                <ShoppingBag className="mr-2 h-5 w-5" />
                {product.inStock ? "Add to Cart" : "Out of Stock"}
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="w-full border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white h-14 text-lg rounded-xl transition-all"
                onClick={handleBuyNow}
                disabled={!product.inStock}
                data-testid="buy-now-button"
              >
                Buy Now
              </Button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 pt-6">
              <div className="text-center">
                <div className="bg-amber-100 rounded-full p-3 inline-block mb-2">
                  <Truck className="h-6 w-6 text-amber-600" />
                </div>
                <p className="text-xs text-gray-600">Free Shipping</p>
              </div>
              <div className="text-center">
                <div className="bg-rose-100 rounded-full p-3 inline-block mb-2">
                  <RefreshCcw className="h-6 w-6 text-rose-600" />
                </div>
                <p className="text-xs text-gray-600">Easy Returns</p>
              </div>
              <div className="text-center">
                <div className="bg-purple-100 rounded-full p-3 inline-block mb-2">
                  <Shield className="h-6 w-6 text-purple-600" />
                </div>
                <p className="text-xs text-gray-600">Secure Payment</p>
              </div>
            </div>

            {/* Description */}
            <div className="pt-6 border-t border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Product Description</h3>
              <p className="text-gray-600 leading-relaxed">{product.description}</p>
              <div className="mt-4 space-y-2">
                <p className="text-sm"><span className="font-medium">Material:</span> {product.material}</p>
                <p className="text-sm"><span className="font-medium">Category:</span> {product.category}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-20" data-testid="related-products">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relProduct) => (
                <div
                  key={relProduct.id}
                  className="group cursor-pointer"
                  onClick={() => navigate(`/product/${relProduct.id}`)}
                >
                  <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
                    <img
                      src={getProductImages(relProduct)[0] || 'https://via.placeholder.com/400x600?text=No+Image'}
                      alt={relProduct.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/400x600?text=No+Image';
                      }}
                    />
                  </div>
                  <div className="mt-4 space-y-1">
                    <h3 className="font-semibold text-base text-gray-900 group-hover:text-amber-600 transition-colors">
                      {relProduct.name}
                    </h3>
                    <p className="text-lg font-bold text-gray-900">₹{relProduct.price.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      </div>
    </AppLayout>
  );
};

export default ProductDetailPage;
