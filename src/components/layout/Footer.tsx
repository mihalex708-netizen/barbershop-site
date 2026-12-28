import Link from "next/link";
import { MapPin, Phone, Clock } from "lucide-react";
import { siteConfig } from "@/data/site";

const navLinks = [
  { href: "/", label: "Главная" },
  { href: "/services", label: "Услуги" },
  { href: "/barbers", label: "Барберы" },
  { href: "/gallery", label: "Галерея" },
  { href: "/contacts", label: "Контакты" },
];

const CURRENT_YEAR = 2026;

export function Footer() {

  return (
    <footer className="bg-bg-secondary border-t border-border">
      <div className="container-max section-padding py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Column 1 — Brand */}
          <div>
            <h3 className="font-heading text-xl font-bold tracking-widest uppercase text-accent mb-4">
              {siteConfig.name}
            </h3>
            <p className="text-text-gray text-sm leading-relaxed">
              {siteConfig.description}
            </p>
          </div>

          {/* Column 2 — Navigation */}
          <div>
            <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-text-white mb-4">
              Навигация
            </h4>
            <ul className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-text-gray hover:text-accent transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Contacts */}
          <div>
            <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-text-white mb-4">
              Контакты
            </h4>
            <ul className="flex flex-col gap-3">
              <li className="flex items-start gap-3 text-text-gray text-sm">
                <MapPin className="w-4 h-4 mt-0.5 text-accent flex-shrink-0" />
                <span>{siteConfig.contacts.address}</span>
              </li>
              <li className="flex items-center gap-3 text-text-gray text-sm">
                <Phone className="w-4 h-4 text-accent flex-shrink-0" />
                <a
                  href={`tel:${siteConfig.contacts.phone.replace(/\s/g, "")}`}
                  className="hover:text-accent transition-colors"
                >
                  {siteConfig.contacts.phone}
                </a>
              </li>
              <li className="flex items-start gap-3 text-text-gray text-sm">
                <Clock className="w-4 h-4 mt-0.5 text-accent flex-shrink-0" />
                <span>{siteConfig.contacts.workingHours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border mt-10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-text-muted text-xs">
            &copy; {CURRENT_YEAR} {siteConfig.name}. Все права защищены.
          </p>
          <div className="flex items-center gap-4">
            <a
              href={siteConfig.contacts.vk}
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-muted hover:text-accent transition-colors"
              aria-label="ВКонтакте"
            >
              VK
            </a>
            <span className="text-text-muted">•</span>
            <a
              href={siteConfig.contacts.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-muted hover:text-accent transition-colors"
              aria-label="Telegram"
            >
              Telegram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
