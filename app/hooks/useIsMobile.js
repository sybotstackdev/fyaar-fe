"use client";

import { useEffect, useState } from "react";

export function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Function to check if screen is mobile
    const checkIsMobile = () => {
      // Check if window is available (client-side)
      if (typeof window !== "undefined") {
        // Use media query to detect mobile devices
        const mediaQuery = window.matchMedia("(max-width: 768px)");
        setIsMobile(mediaQuery.matches);
      }
    };

    // Check on mount
    checkIsMobile();

    // Add event listener for resize
    if (typeof window !== "undefined") {
      const mediaQuery = window.matchMedia("(max-width: 768px)");
      
      // Modern browsers
      if (mediaQuery.addEventListener) {
        mediaQuery.addEventListener("change", checkIsMobile);
      } else {
        // Fallback for older browsers
        mediaQuery.addListener(checkIsMobile);
      }

      // Cleanup
      return () => {
        if (mediaQuery.removeEventListener) {
          mediaQuery.removeEventListener("change", checkIsMobile);
        } else {
          mediaQuery.removeListener(checkIsMobile);
        }
      };
    }
  }, []);

  return isMobile;
}
