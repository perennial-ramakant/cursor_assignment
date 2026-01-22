import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, Phone, Mail, User, CreditCard } from "lucide-react";
import AppLayout from "@/components/layouts/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import mockApi from "@/services/mockApi";
import { toast } from "sonner";
import { getFirstImage } from "@/lib/imageUtils";

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { cart, getCartTotal, removeOrderedItems } = useCart();
  const { user, isAuthenticated, loading: authLoading } = useAuth();
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);

  // Require login for checkout - wait for auth to load first
  React.useEffect(() => {
    // Wait for auth context to finish loading
    if (authLoading) {
      return;
    }

    // Check authentication after loading
    if (!isAuthenticated()) {
      toast.error("Please login to continue checkout");
      navigate("/login");
      return;
    }
    
    // Check cart after auth is confirmed - wait a bit for cart to load
    // Give cart time to load from backend
    const checkCart = setTimeout(() => {
      if (cart.length === 0) {
        toast.error("Your cart is empty");
        navigate("/cart");
        return;
      }
      // All checks passed, show the page
      setPageLoading(false);
    }, 500);

    return () => clearTimeout(checkCart);
  }, [authLoading, isAuthenticated, navigate, cart.length]);

  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    address: "",
    city: "",
    pincode: ""
  });

  // Update form data when user changes
  React.useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        name: user.name || prev.name,
        email: user.email || prev.email,
        phone: user.phone || prev.phone,
      }));
    }
  }, [user]);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const validateForm = () => {
    if (!formData.name || !formData.email || !formData.phone || !formData.address || !formData.city || !formData.pincode) {
      toast.error("Please fill all fields");
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      toast.error("Please enter a valid email");
      return false;
    }
    if (!/^\d{10}$/.test(formData.phone.replace(/[^\d]/g, ""))) {
      toast.error("Please enter a valid 10-digit phone number");
      return false;
    }
    if (!/^\d{6}$/.test(formData.pincode)) {
      toast.error("Please enter a valid 6-digit pincode");
      return false;
    }
    return true;
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      toast.error("Your cart is empty");
      return;
    }

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      const orderData = {
        ...formData,
        userId: user?.id || null,
        customerName: formData.name,
        items: cart.map(item => ({
          productId: item.id,
          name: item.name,
          quantity: item.quantity,
          price: item.price,
          size: item.selectedSize,
          color: item.selectedColor,
          images: item.images || []
        })),
        total: getCartTotal()
      };

      const response = await mockApi.createOrder(orderData);
      
      if (response.success) {
        toast.success("Order placed successfully!");
        // Remove only the ordered items from cart, not all items
        removeOrderedItems(orderData.items);
        navigate("/");
      } else {
        toast.error(response.message || "Failed to place order");
      }
    } catch (error) {
      console.error("Order error:", error);
      toast.error("An error occurred while placing your order");
    } finally {
      setLoading(false);
    }
  };

  // Show loading state while checking auth and cart
  if (pageLoading || authLoading) {
    return (
      <AppLayout>
        <div className="min-h-screen bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
            <p className="mt-4 text-gray-600">Loading checkout...</p>
          </div>
        </div>
      </AppLayout>
    );
  }

  if (cart.length === 0) {
    return (
      <AppLayout>
        <div className="min-h-screen bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center" data-testid="empty-cart-checkout">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
            <Button onClick={() => navigate("/shop")} data-testid="go-to-shop">
              Go to Shop
            </Button>
          </div>
        </div>
      </AppLayout>
    );
  }

  const subtotal = getCartTotal();
  const shipping = 0;
  const total = subtotal + shipping;

  return (
    <AppLayout>
      <div className="min-h-screen bg-white">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-8" data-testid="checkout-title">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handlePlaceOrder} className="space-y-6" data-testid="checkout-form">
              {/* Contact Information */}
              <div className="bg-white border border-gray-200 rounded-2xl p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                  <User className="mr-2 h-5 w-5 text-amber-600" />
                  Contact Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="John Doe"
                      className="mt-2 h-12 rounded-xl"
                      data-testid="input-name"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="john@example.com"
                      className="mt-2 h-12 rounded-xl"
                      data-testid="input-email"
                      required
                    />
                  </div>
                  <div className="md:col-span-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+91 9876543210"
                      className="mt-2 h-12 rounded-xl"
                      data-testid="input-phone"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Shipping Address */}
              <div className="bg-white border border-gray-200 rounded-2xl p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                  <MapPin className="mr-2 h-5 w-5 text-amber-600" />
                  Shipping Address
                </h2>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="address">Address *</Label>
                    <Input
                      id="address"
                      name="address"
                      type="text"
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder="Street address, apartment, suite, etc."
                      className="mt-2 h-12 rounded-xl"
                      data-testid="input-address"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="city">City *</Label>
                      <Input
                        id="city"
                        name="city"
                        type="text"
                        value={formData.city}
                        onChange={handleInputChange}
                        placeholder="Bangalore"
                        className="mt-2 h-12 rounded-xl"
                        data-testid="input-city"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="pincode">Pincode *</Label>
                      <Input
                        id="pincode"
                        name="pincode"
                        type="text"
                        value={formData.pincode}
                        onChange={handleInputChange}
                        placeholder="560001"
                        className="mt-2 h-12 rounded-xl"
                        data-testid="input-pincode"
                        required
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-white border border-gray-200 rounded-2xl p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                  <CreditCard className="mr-2 h-5 w-5 text-amber-600" />
                  Payment Method
                </h2>
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                  <p className="text-amber-800 font-medium">Cash on Delivery</p>
                  <p className="text-sm text-amber-700 mt-1">Pay when you receive your order</p>
                </div>
              </div>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-gray-50 rounded-none p-6 sticky top-24 border border-gray-200" data-testid="order-summary-checkout">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Order Summary</h2>

              {/* Order Items */}
              <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                {cart.map((item) => (
                  <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} className="flex gap-3">
                    <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                      <img 
                        src={getFirstImage(item)} 
                        alt={item.name} 
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/400x600?text=No+Image';
                        }}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm text-gray-900 truncate">{item.name}</p>
                      <p className="text-xs text-gray-500">
                        {item.selectedSize} | {item.selectedColor}
                      </p>
                      <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-medium text-sm text-gray-900">₹{(item.price * item.quantity).toLocaleString()}</p>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-300 pt-4 space-y-3 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-medium" data-testid="checkout-subtotal">₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className="font-medium text-green-600" data-testid="checkout-shipping">Free</span>
                </div>
                <div className="border-t border-gray-300 pt-3">
                  <div className="flex justify-between text-lg font-bold text-gray-900">
                    <span>Total</span>
                    <span data-testid="checkout-total">₹{total.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <Button
                size="lg"
                className="w-full bg-black hover:bg-gray-800 text-white h-14 text-lg rounded-none transition-all"
                onClick={handlePlaceOrder}
                disabled={loading}
                data-testid="place-order-button"
              >
                {loading ? "Placing Order..." : "Place Order"}
              </Button>
            </div>
          </div>
        </div>
      </div>
      </div>
    </AppLayout>
  );
};

export default CheckoutPage;
