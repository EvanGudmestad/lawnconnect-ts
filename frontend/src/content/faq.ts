import type { FaqItem } from "../components/Faq";

// Shared by the home page and How it works. Keep every answer true to what
// the app does today: no prices, payments, booking or ratings.
export const faqItems: FaqItem[] = [
  {
    question: "What does LawnConnect cost?",
    answer:
      "Nothing. Searching for crews and listing your crew are both free. Each crew sets its own prices, so ask the crew for a quote.",
  },
  {
    question: "Do I need an account?",
    answer:
      "Yes. A free account lets you search crews and see how to reach them. It's quick to make one.",
  },
  {
    question: "Is it only for businesses?",
    answer:
      "No. Offices, stores, apartment buildings and homes all use the same search. One yard is fine.",
  },
  {
    question: "Which areas do you cover?",
    answer:
      "Any ZIP code where a crew has listed itself. If you don't see a crew near you yet, check back soon.",
  },
  {
    question: "How do I list my crew?",
    answer:
      "Sign up as a provider. Then add your crew's name, email, the ZIP codes you serve, and your services. Your listing goes live right away.",
  },
  {
    question: "Is LawnConnect a real service?",
    answer:
      "Not yet. LawnConnect is a classroom project, so the listings are for practice. Please don't count on it for real lawn care.",
  },
];
