"use client";

import { useEffect, useState } from "react";

export function AnalogClock() {
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRotation((prev) => (prev + 1) % 360);
    }, 50);

    return () => {
      clearInterval(timer);
    };
  }, []);

  return (
    <div className="relative w-16 h-16 rounded-full border-4 border-white bg-transparent flex items-center justify-center">
      {/* Hour hand */}
      <div
        className="absolute w-1 h-6 bg-white animate-pulse rounded-full origin-bottom"
        style={{
          transform: `rotate(${rotation}deg)`,
          bottom: "50%",
        }}
      ></div>
    </div>
  );
}
