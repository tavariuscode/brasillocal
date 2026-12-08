import Link from "next/link";
import LanguageSelector from "../molecules/LanguageSelector";

export default function Navbar() {
  const INSTAGRAM_OFICIAL = "https://instagram.com/portalbrasillocal";

  return (
    <header className="bg-white border-b border-slate-200 px-2.5 sm:px-5 py-2.5 sm:py-3.5 sticky top-0 z-20 w-full">
      <div className="max-w-6xl mx-auto flex justify-between items-center gap-1 sm:gap-3">
        <Link
          href="/"
          className="text-sm sm:text-xl font-extrabold text-blue-600 flex items-center gap-1 shrink-0 tracking-tight"
        >
          <span>📍</span>
          <span>BrasilLocal</span>
        </Link>

        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <LanguageSelector />

          {/* Apenas o ícone oficial do Instagram */}
          <a
            href={INSTAGRAM_OFICIAL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram Oficial"
            title="Siga @portalbrasillocal"
            className="w-8 h-8 sm:w-9 sm:h-9 bg-gradient-to-tr from-amber-500 via-pink-600 to-purple-600 hover:opacity-90 text-white rounded-lg transition-opacity flex items-center justify-center shadow-2xs shrink-0"
          >
            <svg
              className="w-4 h-4 sm:w-5 sm:h-5 fill-current"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
          </a>

          <Link
            href="/anuncie"
            className="h-8 sm:h-9 px-2.5 sm:px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[11px] sm:text-sm font-bold transition-colors whitespace-nowrap flex items-center justify-center shadow-2xs shrink-0"
          >
            <span className="sm:hidden">+ Parceiro</span>
            <span className="hidden sm:inline">+ Seja Parceiro</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
