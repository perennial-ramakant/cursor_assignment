import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

const MobileNavbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState("");

  // Get search query from URL if present
  React.useEffect(() => {
    const params = new URLSearchParams(location.search);
    const urlSearch = params.get("search") || "";
    setSearchQuery(urlSearch);
  }, [location.search]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate("/shop");
    }
  };

  const handleInputChange = (e) => {
    setSearchQuery(e.target.value);
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm safe-area-top">
      <div className="flex items-center h-14 px-4">
        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex-1 flex items-center">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={handleInputChange}
              className="pl-10 h-10 w-full rounded-lg border-gray-200 text-sm"
              onFocus={() => {
                // Navigate to shop page when user focuses on search
                if (location.pathname !== "/shop") {
                  navigate("/shop");
                }
              }}
            />
          </div>
        </form>
      </div>
    </nav>
  );
};

export default MobileNavbar;

