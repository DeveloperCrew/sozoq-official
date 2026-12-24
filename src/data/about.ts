import type { Person } from "@/types";
import { IMAGES } from "./assets";

/* ---------- About ---------- */
export const PEOPLE: Person[] = [
  { name: "Manjunath MS", role: "Founder & CPO", photo: IMAGES.aboutManjunath },
  {
    name: "Shiva Shankar",
    role: "Founder & COO",
    photo: IMAGES.aboutShiva,
    focus: "50% 42%", // which part of the tall photo is kept
    zoom: 2, // zoom level (1 = none, 2 = double)
    zoomOrigin: "48% 42%", // the point it zooms into (the face)
  },
];

export const ABOUT_PARAGRAPHS: string[] = [
  "Well, it all started with two founders, a suspicious number of ideas, and the dangerous belief that “we could probably build that ourselves.”",
  "One random idea turned into ten. Ten turned into a hundred. Sleep schedules? Questionable. Brainstorming sessions? Unnecessarily long. The urge to build cool stuff? Absolutely uncontrollable.",
  "And somewhere between designing pixels, writing code, breaking things (and occasionally fixing them), SOZOQ happened.",
  "We’re a creative tech agency that mixes design, technology, and a healthy amount of chaos to build brands, websites, apps, and digital experiences that actually make people feel something.",
];
