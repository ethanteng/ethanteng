import type { Metadata } from "next";
import { ContactContent } from "@/components/contact-content";

export const metadata: Metadata = {
  title: "Contact — Consulting",
  description:
    "Talk with Ethan Teng about building software, improving your product, or helping your team.",
};

export default function ConsultingContactPage() {
  return <ContactContent consulting />;
}
