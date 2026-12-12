import type { Metadata } from "next";
import { ContactContent } from "@/components/contact-content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk with Ethan Teng about growth, onboarding, pricing, or product analytics for your software.",
};

export default function ContactPage() {
  return <ContactContent consulting />;
}
