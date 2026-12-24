import type { ContactPageData } from "@/types";

/* ---------- WhatsApp ---------- */
export const WHATSAPP_URL = "https://wa.me/919480182217";

/* footer "Whatsapp" button – opens the chat with this message preloaded */
const WHATSAPP_FOOTER_MESSAGE =
  "Hi SOZOQ!\nI'm interested in working with you. I'd like to discuss my project and explore how your team can help. Could we connect?";
export const WHATSAPP_FOOTER_URL = `${WHATSAPP_URL}?text=${encodeURIComponent(
  WHATSAPP_FOOTER_MESSAGE,
)}`;

/* ---------- Contact page (/contact) ----------
   Figma: form 4007:1663 · after submit 4021:3965 · mobile 4011:3486 */
export const CONTACT_PAGE: ContactPageData = {
  title: "Something exciting on your mind?",
  lead: "Tell us where you want to go. We\u2019ll reply within 1\u20132 business days.",
  emails: ["hello@sozoq.in"],
  phone: "+91 9480182217",
  phoneHref: "tel:+919480182217",
  whatsappText: "Chat with us instantly",
  office: "Kuttipuzha, Kochi, Kerala, India",
  leadMobile:
    "Tell us where you want to go. We\u2019ll reply within 1\u20132 business days.",
  services: [
    "App Development",
    "Website Development",
    "Branding",
    "UI/UX Design",
    "SEO & Marketing",
    "CMS Development",
  ],
  thanks: "Thank You!",
  thanksButton: "Meowwwwww!",
  thanksImage: "/assets/images/contact-thanks.webp",
  thanksImageBlink: "/assets/images/contact-thanks-blink.webp",
};
