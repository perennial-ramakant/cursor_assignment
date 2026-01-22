import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { ShoppingBag, ArrowLeft } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";

const MobileHeader = ({ title, showBack, onBack }) => {
  const { getCartCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const cartCount = getCartCount();

  // Determine if we should show back button based on navigation history
  // Show back if we have history (not direct navigation) or if explicitly set
  const shouldShowBack = React.useMemo(() => {
    if (showBack !== undefined) return showBack;
    // Check if we can go back (has navigation history)
    // For detail pages (product, profile, etc.), show back if not on root
    const isDetailPage = location.pathname.includes("/product/") || 
                        location.pathname === "/profile" ||
                        location.pathname === "/checkout";
    return isDetailPage && window.history.length > 1;
  }, [showBack, location.pathname]);

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigate(-1);
    }
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm safe-area-top">
      <div className="flex items-center justify-between h-14 px-4">
        {/* Left side - Back button or Logo */}
        <div className="flex items-center flex-1">
          {shouldShowBack ? (
            <Button
              variant="ghost"
              size="icon"
              onClick={handleBack}
              className="h-10 w-10 -ml-2"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
          ) : (
            <Link to="/" className="flex items-center">
              <div className="text-xl font-bold text-black">
                Navya Clothingo
              </div>
            </Link>
          )}
          {title && (
            <h1 className="text-lg font-semibold ml-3 truncate">{title}</h1>
          )}
        </div>

        {/* Right side - Cart */}
        <Button
          variant="ghost"
          size="icon"
          className="relative h-10 w-10"
          onClick={() => navigate("/cart")}
        >
          <ShoppingBag className="h-5 w-5" />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-black text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
              {cartCount}
            </span>
          )}
        </Button>
      </div>
    </header>
  );
};

export default MobileHeader;

