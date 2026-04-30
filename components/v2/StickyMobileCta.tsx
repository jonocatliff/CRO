export default function StickyMobileCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 md:hidden">
      <div className="border-t border-black/5 bg-white/95 px-4 py-3 backdrop-blur shadow-[0_-8px_24px_-12px_rgba(0,0,0,0.18)]">
        <a
          href="tel:+11234567890"
          data-cta="phone"
          data-source="sticky-mobile"
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1e8a3e] px-6 py-3.5 text-base font-bold text-white shadow-lg active:scale-[0.98] transition-transform"
        >
          <span aria-hidden>📞</span>
          Call now · (123) 456-7890
        </a>
      </div>
    </div>
  );
}
