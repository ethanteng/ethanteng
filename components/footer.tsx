import Link from "next/link";
import { SITE } from "@/lib/site";
import { BrandLinks } from "@/components/brand-icons";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <p>
          © {new Date().getFullYear()} {SITE.company}
        </p>
        <p>
          Looking for the products I build?{" "}
          <a href={SITE.studio} className="underline underline-offset-4">
            Visit Baud Studios
          </a>
        </p>
        <nav className="footer-links" aria-label="Footer navigation">
          <Link href="/contact">Contact</Link>
          <Link href="/resume">Resume</Link>
          <Link href="/legal/privacy">Privacy</Link>
          <BrandLinks
            links={SITE.social}
            owner={SITE.name}
            className="footer-social"
          />
        </nav>
      </div>
    </footer>
  );
}
