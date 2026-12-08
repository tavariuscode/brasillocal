import Link from "next/link";
import LanguageSelector from "../molecules/LanguageSelector";

export default function Navbar() {
  const INSTAGRAM_OFICIAL = "https://www.instagram.com/portalbrasillocal/";

  return (
    <header className="bg-white border-b border-slate-200 px-4 sm:px-5 py-3.5 sticky top-0 z-20">
      <div className="max-w-6xl mx-auto flex justify-between items-center gap-2 sm:gap-3">
        <Link
          href="/"
          className="text-lg sm:text-xl font-extrabold text-blue-600 flex items-center gap-1.5"
        >
          <span>📍</span>
          <span>BrasilLocal</span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSelector />

          <a
            href={INSTAGRAM_OFICIAL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-2 bg-gradient-to-tr from-amber-500 via-pink-600 to-purple-600 hover:opacity-90 text-white rounded-lg text-xs sm:text-sm font-bold transition-opacity whitespace-nowrap flex items-center gap-1.5 shadow-2xs"
          >
            <span>📸</span>
            <span className="hidden md:inline">Siga no Instagram</span>
            <span className="md:hidden">Instagram</span>
          </a>

          <Link
            href="/anuncie"
            className="px-3.5 sm:px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shadow-2xs"
          >
            + Seja Parceiro
          </Link>
        </div>
      </div>
    </header>
  );
}
