"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/data/site";

const navLinks = [
  { href: "/", label: "Главная" },
  { href: "/services", label: "Услуги" },
  { href: "/barbers", label: "Барберы" },
  { href: "/gallery", label: "Галерея" },
  { href: "/contacts", label: "Контакты" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-bg-primary/90 backdrop-blur-md border-b border-border">
      <div className="container-max section-padding">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 text-accent hover:text-accent-hover transition-colors"
            aria-label="На главную"
          >
            <span className="font-heading text-xl md:text-2xl font-bold tracking-widest uppercase">
              {siteConfig.name}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Основная навигация">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-text-gray hover:text-accent transition-colors text-sm font-medium uppercase tracking-wider"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Booking Button */}
          <div className="hidden md:block">
            <a
              href={siteConfig.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-xs"
            >
              Записаться
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-text-gray hover:text-accent transition-colors p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-bg-secondary border-t border-border animate-fade-in">
          <div className="container-max section-padding py-4">
            <nav className="flex flex-col gap-1" aria-label="Мобильная навигация">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-4 py-3 text-text-gray hover:text-accent hover:bg-bg-tertiary rounded-md transition-colors text-sm font-medium uppercase tracking-wider"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-3 px-4">
                <a
                  href={siteConfig.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-xs w-full text-center"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Записаться
                </a>
              </div>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
