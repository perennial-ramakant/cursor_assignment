import React, { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";
import mockApi from "@/services/mockApi";

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true); // Start with true to show loading initially
  const { user, isAuthenticated, loading: authLoading } = useAuth();

  // Load cart from backend when user logs in, or from localStorage when not logged in
  useEffect(() => {
    if (authLoading) return;

    const loadCart = async () => {
      if (isAuthenticated() && user) {
        // User is logged in - load from backend
        setLoading(true);
        try {
          const response = await mockApi.getCart();
          console.log("Cart API response:", response);
          if (response.success) {
            const cartData = response.data || [];
            console.log("Cart loaded from backend:", cartData);
            console.log("Cart items count:", cartData.length);
            // Ensure cart data is properly formatted
            const formattedCart = cartData.map(item => ({
              ...item,
              quantity: parseInt(item.quantity, 10) || 1,
              price: parseFloat(item.price) || 0,
            }));
            console.log("Formatted cart:", formattedCart);
            setCart(formattedCart);
            // Clear localStorage cart when loading from backend
            localStorage.removeItem("navya-cart");
          } else {
            console.error("Failed to load cart:", response.message);
            setCart([]);
          }
        } catch (error) {
          console.error("Error loading cart from backend:", error);
          console.error("Error details:", error.response || error);
          setCart([]);
        } finally {
          setLoading(false);
        }
      } else {
        // User is not logged in - load from localStorage
        setLoading(true);
        try {
          const savedCart = localStorage.getItem("navya-cart");
          if (savedCart) {
            const parsedCart = JSON.parse(savedCart);
            if (Array.isArray(parsedCart)) {
              console.log("Cart loaded from localStorage:", parsedCart);
              setCart(parsedCart);
            } else {
              localStorage.removeItem("navya-cart");
              setCart([]);
            }
          } else {
            setCart([]);
          }
        } catch (error) {
          console.error("Error loading cart from localStorage:", error);
          localStorage.removeItem("navya-cart");
          setCart([]);
        } finally {
          setLoading(false);
        }
      }
    };

    loadCart();
  }, [isAuthenticated, user, authLoading]);

  // Save to localStorage only when user is NOT logged in
  useEffect(() => {
    if (!authLoading && !isAuthenticated()) {
      try {
        if (cart.length > 0) {
          localStorage.setItem("navya-cart", JSON.stringify(cart));
        } else {
          localStorage.removeItem("navya-cart");
        }
      } catch (error) {
        console.error("Error saving cart to localStorage:", error);
      }
    }
  }, [cart, isAuthenticated, authLoading]);

  const addToCart = async (product, selectedSize, selectedColor, quantity = 1) => {
    if (isAuthenticated() && user) {
      // Sync with backend - only send productId, backend will fetch product data
      try {
        const response = await mockApi.addToCartApi({
          productId: product.id,
          selectedSize: selectedSize,
          selectedColor: selectedColor,
          quantity: quantity,
        });

        if (response.success) {
          // Reload cart from backend to get updated state
          const cartResponse = await mockApi.getCart();
          if (cartResponse.success) {
            const updatedCart = cartResponse.data || [];
            console.log("Cart updated after adding item:", updatedCart);
            setCart(updatedCart);
            return { success: true };
          } else {
            console.error("Failed to reload cart after adding item:", cartResponse.message);
            return { success: false, message: cartResponse.message };
          }
        } else {
          console.error("Failed to add item to cart:", response.message);
          return { success: false, message: response.message };
        }
      } catch (error) {
        console.error("Error adding to cart:", error);
        return { success: false, message: error.message };
      }
    } else {
      // Not logged in - use local state
      setCart(prevCart => {
        const existingItem = prevCart.find(
          item => item.id === product.id && item.selectedSize === selectedSize && item.selectedColor === selectedColor
        );

        if (existingItem) {
          return prevCart.map(item =>
            item.id === product.id && item.selectedSize === selectedSize && item.selectedColor === selectedColor
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
        }

        return [...prevCart, { ...product, selectedSize, selectedColor, quantity }];
      });
      return { success: true };
    }
  };

  const removeFromCart = async (productId, selectedSize, selectedColor) => {
    if (isAuthenticated() && user) {
      // Find cart item by productId, size, and color
      const cartItem = cart.find(
        item => item.id === productId && item.selectedSize === selectedSize && item.selectedColor === selectedColor
      );

      if (cartItem && cartItem.cartId) {
        try {
          await mockApi.removeCartItem(cartItem.cartId);
          // Reload cart from backend
          const response = await mockApi.getCart();
          if (response.success) {
            setCart(response.data || []);
          }
        } catch (error) {
          console.error("Error removing from cart:", error);
        }
      }
    } else {
      // Not logged in - use local state
      setCart(prevCart =>
        prevCart.filter(
          item => !(item.id === productId && item.selectedSize === selectedSize && item.selectedColor === selectedColor)
        )
      );
    }
  };

  const updateQuantity = async (productId, selectedSize, selectedColor, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId, selectedSize, selectedColor);
      return;
    }

    if (isAuthenticated() && user) {
      // Find cart item
      const cartItem = cart.find(
        item => item.id === productId && item.selectedSize === selectedSize && item.selectedColor === selectedColor
      );

      if (cartItem && cartItem.cartId) {
        try {
          await mockApi.updateCartItem(cartItem.cartId, newQuantity);
          // Reload cart from backend
          const response = await mockApi.getCart();
          if (response.success) {
            setCart(response.data || []);
          }
        } catch (error) {
          console.error("Error updating cart:", error);
        }
      }
    } else {
      // Not logged in - use local state
      setCart(prevCart =>
        prevCart.map(item =>
          item.id === productId && item.selectedSize === selectedSize && item.selectedColor === selectedColor
            ? { ...item, quantity: newQuantity }
            : item
        )
      );
    }
  };

  const clearCart = async () => {
    if (isAuthenticated() && user) {
      try {
        await mockApi.clearCartApi();
        setCart([]);
      } catch (error) {
        console.error("Error clearing cart:", error);
      }
    } else {
      setCart([]);
      localStorage.removeItem("navya-cart");
    }
  };

  const removeOrderedItems = async (orderedItems) => {
    if (isAuthenticated() && user) {
      // Remove ordered items from backend
      for (const orderedItem of orderedItems) {
        const cartItem = cart.find(
          item => 
            item.id === orderedItem.productId &&
            item.selectedSize === orderedItem.size &&
            item.selectedColor === orderedItem.color
        );

        if (cartItem && cartItem.cartId) {
          try {
            await mockApi.removeCartItem(cartItem.cartId);
          } catch (error) {
            console.error("Error removing ordered item from cart:", error);
          }
        }
      }
      // Reload cart from backend
      const response = await mockApi.getCart();
      if (response.success) {
        setCart(response.data || []);
      }
    } else {
      // Not logged in - use local state
      setCart(prevCart => {
        return prevCart.filter(cartItem => {
          return !orderedItems.some(orderedItem => 
            orderedItem.productId === cartItem.id &&
            orderedItem.size === cartItem.selectedSize &&
            orderedItem.color === cartItem.selectedColor
          );
        });
      });
    }
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (parseFloat(item.price) || 0) * item.quantity, 0);
  };

  const getCartCount = () => {
    if (!cart || !Array.isArray(cart)) return 0;
    return cart.reduce((count, item) => {
      const qty = item.quantity || 0;
      return count + (typeof qty === 'number' ? qty : parseInt(qty, 10) || 0);
    }, 0);
  };

  // Function to manually refresh cart (useful after operations)
  const refreshCart = async () => {
    if (isAuthenticated() && user) {
      setLoading(true);
      try {
        const response = await mockApi.getCart();
        if (response.success) {
          setCart(response.data || []);
        }
      } catch (error) {
        console.error("Error refreshing cart:", error);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        removeOrderedItems,
        refreshCart,
        getCartTotal,
        getCartCount
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
