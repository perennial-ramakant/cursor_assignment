import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Home, ShoppingBag, ShoppingCart, User, MoreHorizontal } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";

const BottomNavigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { getCartCount } = useCart();
  const { isAuthenticated } = useAuth();
  const cartCount = getCartCount();

  const navItems = [
    {
      path: "/",
      icon: Home,
      label: "Home",
      testId: "bottom-nav-home",
    },
    {
      path: "/shop",
      icon: ShoppingBag,
      label: "Shop",
      testId: "bottom-nav-shop",
    },
    {
      path: "/cart",
      icon: ShoppingCart,
      label: "Cart",
      testId: "bottom-nav-cart",
      badge: cartCount > 0 ? cartCount : null,
    },
    {
      path: isAuthenticated() ? "/profile" : "/login",
      icon: User,
      label: isAuthenticated() ? "Profile" : "Login",
      testId: "bottom-nav-profile",
    },
    {
      path: "/more",
      icon: MoreHorizontal,
      label: "More",
      testId: "bottom-nav-more",
    },
  ];

  const isActive = (path) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 safe-area-bottom">
      <div className="flex items-center justify-around h-16 px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={cn(
                "flex flex-col items-center justify-center flex-1 h-full min-h-[44px] transition-colors relative",
                active
                  ? "text-black"
                  : "text-gray-500 hover:text-gray-700"
              )}
              data-testid={item.testId}
            >
              <div className="relative">
                <Icon className={cn("h-6 w-6", active && "scale-110")} />
                {item.badge && item.badge > 0 && (
                  <span className="absolute -top-2 -right-2 bg-black text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium min-w-[20px]">
                    {item.badge > 99 ? "99+" : item.badge}
                  </span>
                )}
              </div>
              <span className={cn(
                "text-xs mt-1",
                active ? "font-semibold" : "font-normal"
              )}>
                {item.label}
              </span>
              {active && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-black rounded-b-full" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNavigation;

