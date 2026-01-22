import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Trash2, Plus, Minus, ShoppingBag } from "lucide-react";
import AppLayout from "@/components/layouts/AppLayout";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { getFirstImage } from "@/lib/imageUtils";

const CartPage = () => {
  const navigate = useNavigate();
  const { cart, updateQuantity, removeFromCart, getCartTotal, loading: cartLoading } = useCart();

  // Debug logging
  React.useEffect(() => {
    console.log("CartPage - Cart state:", cart);
    console.log("CartPage - Cart length:", cart?.length);
    console.log("CartPage - Loading:", cartLoading);
  }, [cart, cartLoading]);

  const shipping = 0; // Free shipping
  const subtotal = getCartTotal();
  const total = subtotal + shipping;

  if (cartLoading) {
    return (
      <AppLayout>
        <div className="min-h-screen bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
            <p className="mt-4 text-gray-600">Loading cart...</p>
          </div>
        </div>
      </AppLayout>
    );
  }

  if (cart.length === 0) {
    return (
      <AppLayout>
        <div className="min-h-screen bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20" data-testid="empty-cart">
            <div className="text-center">
              <ShoppingBag className="h-24 w-24 text-gray-300 mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
              <p className="text-gray-600 mb-8">Add some items to get started</p>
              <Button
                size="lg"
                className="bg-black hover:bg-gray-800 text-white px-8 rounded-none"
                onClick={() => navigate("/shop")}
                data-testid="continue-shopping-empty"
              >
                Continue Shopping
              </Button>
            </div>
          </div>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="min-h-screen bg-white">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-8" data-testid="cart-title">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4" data-testid="cart-items">
            {cart.map((item) => (
              <div
                key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
                className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-md transition-shadow"
                data-testid={`cart-item-${item.id}`}
              >
                <div className="flex gap-6">
                  {/* Product Image */}
                  <div
                    className="w-32 h-32 rounded-xl overflow-hidden flex-shrink-0 cursor-pointer"
                    onClick={() => navigate(`/product/${item.id}`)}
                  >
                    <img
                      src={getFirstImage(item)}
                      alt={item.name}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/400x600?text=No+Image';
                      }}
                    />
                  </div>

                  {/* Product Details */}
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3
                          className="font-semibold text-lg text-gray-900 hover:text-amber-600 cursor-pointer transition-colors"
                          onClick={() => navigate(`/product/${item.id}`)}
                          data-testid={`cart-item-name-${item.id}`}
                        >
                          {item.name}
                        </h3>
                        <p className="text-sm text-gray-500">{item.category}</p>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id, item.selectedSize, item.selectedColor)}
                        className="text-red-500 hover:text-red-700 transition-colors p-2"
                        data-testid={`remove-item-${item.id}`}
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>

                    <div className="space-y-2 mb-4">
                      <p className="text-sm">
                        <span className="text-gray-500">Size:</span>
                        <span className="ml-2 font-medium" data-testid={`item-size-${item.id}`}>{item.selectedSize}</span>
                      </p>
                      <p className="text-sm">
                        <span className="text-gray-500">Color:</span>
                        <span className="ml-2 font-medium" data-testid={`item-color-${item.id}`}>{item.selectedColor}</span>
                      </p>
                    </div>

                    <div className="flex justify-between items-center">
                      {/* Quantity Controls */}
                      <div className="flex items-center space-x-3">
                        <button
                          onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity - 1)}
                          className="p-2 border-2 border-gray-200 rounded-lg hover:border-gray-300 transition-colors"
                          data-testid={`decrease-quantity-${item.id}`}
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="text-lg font-medium w-8 text-center" data-testid={`item-quantity-${item.id}`}>
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity + 1)}
                          className="p-2 border-2 border-gray-200 rounded-lg hover:border-gray-300 transition-colors"
                          data-testid={`increase-quantity-${item.id}`}
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>

                      {/* Price */}
                      <p className="text-xl font-bold text-gray-900" data-testid={`item-total-${item.id}`}>
                        ₹{(item.price * item.quantity).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-gray-50 rounded-none p-6 sticky top-24 border border-gray-200" data-testid="order-summary">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-medium" data-testid="subtotal">₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className="font-medium text-green-600" data-testid="shipping">Free</span>
                </div>
                <div className="border-t border-gray-300 pt-4">
                  <div className="flex justify-between text-lg font-bold text-gray-900">
                    <span>Total</span>
                    <span data-testid="total">₹{total.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <Button
                size="lg"
                className="w-full bg-black hover:bg-gray-800 text-white h-14 text-lg rounded-none transition-all mb-4"
                onClick={() => navigate("/checkout")}
                data-testid="proceed-to-checkout"
              >
                Proceed to Checkout
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="w-full border-2 border-gray-300 hover:bg-gray-100 h-12 rounded-xl"
                onClick={() => navigate("/shop")}
                data-testid="continue-shopping"
              >
                Continue Shopping
              </Button>
            </div>
          </div>
        </div>
      </div>
      </div>
    </AppLayout>
  );
};

export default CartPage;
