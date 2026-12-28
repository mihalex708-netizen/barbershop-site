"use client";

import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/data/site";
import { ArrowLeft, X } from "lucide-react";
import { useState } from "react";

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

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
            Галерея <span className="text-accent">работ</span>
          </h1>
          <p className="text-text-gray text-sm sm:text-base leading-relaxed">
            Каждый образ — результат профессионализма и внимания к деталям.
            Нажмите на фотографию для увеличения.
          </p>
        </div>

        {/* Gallery grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {siteConfig.gallery.map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(index)}
              className="relative aspect-square overflow-hidden rounded-md bg-bg-secondary group focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-bg-primary"
              aria-label={`Открыть фотографию ${index + 1}`}
            >
              <Image
                src={image}
                alt={`Работа барбершопа ${index + 1}`}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelectedImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Просмотр фотографии"
        >
          {/* Close button */}
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 text-text-gray hover:text-white transition-colors z-[101] p-2"
            aria-label="Закрыть"
          >
            <X className="w-8 h-8" />
          </button>

          {/* Navigation arrows */}
          {selectedImage > 0 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImage(selectedImage - 1);
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-text-gray hover:text-white transition-colors p-2 z-[101]"
              aria-label="Предыдущая фотография"
            >
              <svg
                className="w-8 h-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
          )}
          {selectedImage < siteConfig.gallery.length - 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImage(selectedImage + 1);
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-text-gray hover:text-white transition-colors p-2 z-[101]"
              aria-label="Следующая фотография"
            >
              <svg
                className="w-8 h-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          )}

          {/* Image */}
          <div
            className="relative w-full max-w-4xl max-h-[85vh] aspect-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={siteConfig.gallery[selectedImage]}
              alt={`Работа барбершопа ${selectedImage + 1}`}
              fill
              className="object-contain rounded-md"
            />
          </div>

          {/* Counter */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-text-muted text-sm z-[101]">
            {selectedImage + 1} / {siteConfig.gallery.length}
          </div>
        </div>
      )}
    </div>
  );
}
