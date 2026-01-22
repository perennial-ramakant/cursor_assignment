import React, { useEffect, useState } from "react";

const Preloader = () => {
  const [loading, setLoading] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Check if preloader has been shown before (using sessionStorage)
    const hasShownPreloader = sessionStorage.getItem("preloaderShown");

    if (hasShownPreloader) {
      // If already shown in this session, don't show again
      setLoading(false);
      return;
    }

    // Show preloader for minimum 1.5 seconds for smooth experience
    const minLoadTime = setTimeout(() => {
      setFadeOut(true);
      setTimeout(() => {
        setLoading(false);
        sessionStorage.setItem("preloaderShown", "true");
      }, 500); // Fade out duration
    }, 1500);

    // Also hide when page is fully loaded (but respect minimum time)
    const handleLoad = () => {
      // Wait for minimum time even if page loads faster
      const remainingTime = 1500 - (Date.now() - startTime);
      if (remainingTime > 0) {
        clearTimeout(minLoadTime);
        setTimeout(() => {
          setFadeOut(true);
          setTimeout(() => {
            setLoading(false);
            sessionStorage.setItem("preloaderShown", "true");
          }, 500);
        }, remainingTime);
      }
    };

    const startTime = Date.now();

    if (document.readyState === "complete") {
      handleLoad();
    } else {
      window.addEventListener("load", handleLoad);
    }

    return () => {
      clearTimeout(minLoadTime);
      window.removeEventListener("load", handleLoad);
    };
  }, []);

  if (!loading) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] bg-white flex items-center justify-center transition-opacity duration-500 ${
        fadeOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center justify-center space-y-8">
        {/* Logo with premium animation */}
        <div className="relative">
          {/* Outer glow effect */}
          <div className="absolute inset-0 opacity-10" style={{
            animation: "logoPing 2s cubic-bezier(0.4, 0, 0.6, 1) infinite"
          }}>
            <img
              src="/Navya_logo.png"
              alt="Navya Clothingo"
              className="w-28 h-28"
            />
          </div>
          {/* Main logo with growing animation */}
          <img
            src="/Navya_logo.png"
            alt="Navya Clothingo"
            className="w-28 h-28 relative"
            style={{
              animation: "logoGrow 2s ease-in-out infinite"
            }}
          />
        </div>
        
        {/* Loading dots with staggered animation */}
        <div className="flex items-center space-x-2">
          <div 
            className="w-2 h-2 bg-black rounded-full animate-bounce" 
            style={{ animationDelay: "0ms", animationDuration: "1.4s" }}
          ></div>
          <div 
            className="w-2 h-2 bg-black rounded-full animate-bounce" 
            style={{ animationDelay: "200ms", animationDuration: "1.4s" }}
          ></div>
          <div 
            className="w-2 h-2 bg-black rounded-full animate-bounce" 
            style={{ animationDelay: "400ms", animationDuration: "1.4s" }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default Preloader;

