"use client";

import { useState, useEffect } from "react";

const timeFormatOptions: Intl.DateTimeFormatOptions = {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
};

export function ServerClock() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      setTime(new Date().toLocaleTimeString("en-GB", timeFormatOptions));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <p
      className="text-[40px] sm:text-[52px] lg:text-[64px] font-bold leading-normal whitespace-nowrap bg-gradient-to-b from-[#15487f] to-[#328cf5] bg-clip-text text-transparent"
      style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
    >
      {time || "00:00:00"}
    </p>
  );
}
