"use client";

import { useTextReveal } from "./scroll/useTextReveal";
import { useProcessProgress } from "./scroll/useProcessProgress";
import { useServiceFlowProgress } from "./scroll/useServiceFlowProgress";
import { useHashScroll } from "./scroll/useHashScroll";

/* page-wide scroll behaviour, mounted once in the root layout */
export default function ScrollEffects() {
  useTextReveal();
  useProcessProgress();
  useServiceFlowProgress();
  useHashScroll();
  return null;
}
