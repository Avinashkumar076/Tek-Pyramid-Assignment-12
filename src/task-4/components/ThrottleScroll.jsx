import { useState, useEffect, useRef } from "react";
import { throttle } from "../utils/helpers";

export default function ThrottleScroll() {
  const [scrollPosition, setScrollPosition] = useState(0);
  const throttledScroll = useRef(
    throttle(() => {
      setScrollPosition(window.scrollY);
      console.log("Throttled Scroll:", window.scrollY);
    }, 1000)
  ).current;

  useEffect(() => {
    window.addEventListener("scroll", throttledScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", throttledScroll);
    };
  }, [throttledScroll]);

  return (
    <div className="w-full max-w-md mx-auto p-6 bg-white rounded-2xl shadow-md border border-gray-200">

      <h2 className="text-xl font-semibold text-gray-800 mb-2">
        Part 2: Throttle Scroll
      </h2>

      <p className="text-sm text-gray-600 mb-4">
        Scroll down to see throttled updates
      </p>

      <div className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-2 rounded-md mb-4">
        Current Y Position: {scrollPosition}px
      </div>

      {/* Scroll area */}
      <div className="h-[120vh] rounded-lg border border-dashed border-gray-300 flex items-center justify-center text-gray-400 text-sm">
        Scroll inside page
      </div>
    </div>
  );
}
