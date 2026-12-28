import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { ArrowLeft, MapPin, Phone, Clock, ExternalLink } from "lucide-react";

export const metadata: Metadata = {
  title: "Контакты — Как нас найти",
  description:
    "Контактная информация барбершопа: адрес, телефон, часы работы, ссылки на соцсети и карта.",
};

export default function ContactsPage() {
  return (
    <div className="pt-20 md:pt-24 pb-16 md:pb-24">
      <div className="container-max section-padding">
        {/* Back link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-text-gray hover:text-accent transition-colors text-sm mb-8 md:mb-12"
        >
          <ArrowLeft className="w-4 h-4" />
          На главную
        </Link>

        {/* Page header */}
        <div className="max-w-3xl mb-10 md:mb-16">
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-text-white mb-4 uppercase">
            Наши <span className="text-accent">контакты</span>
          </h1>
          <p className="text-text-gray text-sm sm:text-base leading-relaxed">
            Свяжитесь с нами любым удобным способом или приходите в гости. Мы
            всегда рады видеть вас!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {/* Info column */}
          <div className="flex flex-col gap-6">
            {/* Address */}
            <div className="card-dark-hover">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-heading text-sm font-semibold text-text-white mb-1 uppercase tracking-wide">
                    Адрес
                  </h3>
                  <p className="text-text-gray text-sm">{siteConfig.contacts.address}</p>
                  <a
                    href={siteConfig.contacts.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-accent hover:text-accent-hover transition-colors mt-2"
                  >
                    Построить маршрут
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="card-dark-hover">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-heading text-sm font-semibold text-text-white mb-1 uppercase tracking-wide">
                    Телефон
                  </h3>
                  <a
                    href={`tel:${siteConfig.contacts.phone.replace(/\s/g, "")}`}
                    className="text-text-gray text-sm hover:text-accent transition-colors"
                  >
                    {siteConfig.contacts.phone}
                  </a>
                </div>
              </div>
            </div>

            {/* Working Hours */}
            <div className="card-dark-hover">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-heading text-sm font-semibold text-text-white mb-1 uppercase tracking-wide">
                    Часы работы
                  </h3>
                  <p className="text-text-gray text-sm">{siteConfig.contacts.workingHours}</p>
                  <span className="inline-block text-xs text-green-400 mt-2 font-medium">
                    Сейчас открыто
                  </span>
                </div>
              </div>
            </div>

            {/* Social links */}
            <div className="card-dark-hover">
              <h3 className="font-heading text-sm font-semibold text-text-white mb-3 uppercase tracking-wide">
                Мы в соцсетях
              </h3>
              <div className="flex gap-3">
                <a
                  href={siteConfig.contacts.vk}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline text-xs py-2.5 px-5"
                >
                  ВКонтакте
                </a>
                <a
                  href={siteConfig.contacts.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline text-xs py-2.5 px-5"
                >
                  Telegram
                </a>
              </div>
            </div>

            {/* Booking CTA */}
            <div className="bg-accent/10 border border-accent/20 rounded-lg p-6 text-center">
              <h3 className="font-heading text-lg font-semibold text-accent mb-2 uppercase tracking-wide">
                Запишитесь онлайн
              </h3>
              <p className="text-text-gray text-sm mb-4">
                Выберите удобное время и запишитесь через наш сервис онлайн-записи
              </p>
              <a
                href={siteConfig.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-xs"
              >
                Записаться
              </a>
            </div>
          </div>

          {/* Map column */}
          <div className="rounded-lg overflow-hidden border border-border bg-bg-secondary min-h-[400px] lg:min-h-full">
            <iframe
              src={siteConfig.contacts.mapUrl}
              width="100%"
              height="100%"
              className="w-full h-full min-h-[400px] lg:min-h-full border-0 grayscale hover:grayscale-0 transition-all duration-500"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Карта расположения барбершопа"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
