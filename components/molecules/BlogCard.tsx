import Link from "next/link";
import { ArtigoBlog } from "@/types/brasillocal";

export default function BlogCard({ artigo }: { artigo: ArtigoBlog }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs flex flex-col justify-between">
      <div>
        <Link href={`/blog/${artigo.id}`} className="block">
          <img
            src={artigo.imagem}
            alt={artigo.titulo}
            className="w-full h-48 object-cover object-[50%_20%] hover:opacity-95 transition-opacity"
          />
        </Link>
        <div className="p-5">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">
            {artigo.categoria}
          </span>
          <Link href={`/blog/${artigo.id}`} className="block">
            <h3 className="font-bold text-lg text-slate-900 mt-1 hover:text-blue-600 transition-colors">
              {artigo.titulo}
            </h3>
          </Link>
          <p className="text-xs sm:text-sm text-slate-600 mt-2 line-clamp-2">
            {artigo.resumo}
          </p>
        </div>
      </div>

      <div className="px-5 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
        <Link
          href={`/blog/${artigo.id}`}
          className="text-xs font-extrabold text-slate-900 hover:text-blue-600"
        >
          Ler matéria completa →
        </Link>

        <Link
          href={artigo.parceiroSlug}
          className="text-xs font-bold text-emerald-700 hover:underline"
        >
          {artigo.parceiroNome}
        </Link>
      </div>
    </div>
  );
}
