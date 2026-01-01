"use client";

import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

export function AOSInitializer() {
  useEffect(() => {
    AOS.init({ duration: 1200, once: true, offset: 100 });
  }, []);

  return null;
}
