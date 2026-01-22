import React from "react";
import { useLocation } from "react-router-dom";
import MobileNavbar from "@/components/mobile/MobileNavbar";
import BottomNavigation from "@/components/mobile/BottomNavigation";

const MobileLayout = ({ children }) => {
  const location = useLocation();
  
  // Hide bottom navigation on login, signup, and checkout pages
  const hideBottomNav = 
    location.pathname === "/login" ||
    location.pathname === "/signup" ||
    location.pathname === "/checkout";

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {!hideBottomNav && <MobileNavbar />}
      <main className={`flex-1 ${!hideBottomNav ? "pb-16" : ""} safe-area-content`}>
        {children}
      </main>
      {!hideBottomNav && <BottomNavigation />}
    </div>
  );
};

export default MobileLayout;

