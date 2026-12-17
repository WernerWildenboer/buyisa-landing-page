// Contact destinations. These are placeholders: swap in the real ones before launch.
const WHATSAPP_NUMBER = "27000000000";
const WHATSAPP_TEXT = "Hi Buyisa, I'd like to ask about the free 12-month deduction audit.";

export const CONTACT = {
  whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_TEXT)}`,
  email: "hello@buyisa.co.za",
  bookingUrl: "#book",
  privacyUrl: "#privacy",
  aboutUrl: "#about",
} as const;
