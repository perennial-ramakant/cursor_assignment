import { useState, useEffect } from "react";
import { Capacitor } from "@capacitor/core";

/**
 * Hook to detect if the app is running in Capacitor (native mobile app) or web browser
 * @returns {{ isNative: boolean, platform: 'web' | 'android' | 'ios' }}
 */
export const usePlatform = () => {
  const [platform, setPlatform] = useState(() => {
    // Check if running in Capacitor
    const isNative = Capacitor.isNativePlatform();
    const platformName = Capacitor.getPlatform();
    
    return {
      isNative,
      platform: isNative ? platformName : "web",
    };
  });

  useEffect(() => {
    // Re-check on mount to ensure accurate detection
    const isNative = Capacitor.isNativePlatform();
    const platformName = Capacitor.getPlatform();
    
    setPlatform({
      isNative,
      platform: isNative ? platformName : "web",
    });
  }, []);

  return platform;
};

