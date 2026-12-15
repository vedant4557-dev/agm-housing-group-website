import Link from "next/link";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-agm-charcoal text-white/80 pt-20 pb-10">
      <div className="max-w-8xl mx-auto px-6 md:px-10 grid md:grid-cols-4 gap-12">
        <div>
          <Logo className="text-white" />
          <p className="text-sm mt-3 max-w-xs">
            A Bhubaneswar-based real-estate developer building thoughtfully
            designed residential spaces.
          </p>
        </div>

        <FooterColumn
          title="Explore"
          links={[
            { label: "About", href: "/about" },
            { label: "Our Approach", href: "/about#approach" },
            { label: "Blog", href: "/blog" },
            { label: "Gallery", href: "/gallery" },
            { label: "Contact", href: "/contact" },
            
          ]}
        />

        <div>
          <p className="text-xs uppercase tracking-widest2 text-white/50 mb-4">Projects</p>
          <ul className="space-y-2 text-sm">
            {projects.map((p) => (
              <li key={p.name}>
                <a
                  href={p.url}
                  target={p.external ? "_blank" : undefined}
                  rel={p.external ? "noopener noreferrer" : undefined}
                  className="hover:text-agm-red transition-colors"
                >
                  {p.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-widest2 text-white/50 mb-4">Contact</p>
          <p className="text-sm">{site.city}</p>
          <p className="text-sm mt-1">{site.phone}</p>
          <p className="text-sm mt-1">{site.email}</p>
          <div className="flex gap-4 mt-5 text-sm">
            <span>Instagram</span>
            <span>Facebook</span>
            <span>LinkedIn</span>
            <span>YouTube</span>
          </div>
        </div>
      </div>

      <div className="max-w-8xl mx-auto px-6 md:px-10 mt-16 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-3 text-xs text-white/50">
        <p>&copy; {new Date().getFullYear()} AGM Housing Group. All rights reserved.</p>
        <div className="flex gap-6">
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms">Terms &amp; Conditions</Link>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <p className="text-xs uppercase tracking-widest2 text-white/50 mb-4">{title}</p>
      <ul className="space-y-2 text-sm">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="hover:text-agm-red transition-colors">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
