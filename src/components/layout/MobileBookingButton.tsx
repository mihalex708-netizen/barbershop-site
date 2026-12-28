import { Calendar } from "lucide-react";
import { siteConfig } from "@/data/site";

export function MobileBookingButton() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-bg-secondary/95 backdrop-blur-md border-t border-border pb-[env(safe-area-inset-bottom)]">
      <a
        href={siteConfig.bookingUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 w-full py-3 btn-primary text-xs"
      >
        <Calendar className="w-4 h-4" />
        <span className="font-heading font-semibold uppercase tracking-wider">
          Записаться
        </span>
      </a>
    </div>
  );
}
