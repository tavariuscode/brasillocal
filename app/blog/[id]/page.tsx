import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ARTIGOS_BLOG } from "@/data/mockBrasilLocal";
import Footer from "@/components/organisms/Footer";

interface ArtigoPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return ARTIGOS_BLOG.map((artigo) => ({
    id: String(artigo.id),
  }));
}

async function ConteudoArtigo({ params }: ArtigoPageProps) {
  const { id } = await params;
  const artigo = ARTIGOS_BLOG.find((item) => String(item.id) === id);

  if (!artigo) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#f7fafc] text-slate-800">
      <nav className="bg-slate-950 text-white px-4 py-3.5 sticky top-0 z-30">
        <div className="max-w-3xl mx-auto flex justify-between items-center">
          <Link
            href="/"
            className="text-xs sm:text-sm text-slate-300 hover:text-white font-medium"
          >
            ← Voltar para o Portal
          </Link>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
            Revista BrasilLocal
          </span>
        </div>
      </nav>

      <article className="flex-1 max-w-3xl w-full mx-auto px-4 py-8 sm:py-12">
        <span className="inline-block bg-emerald-100 text-emerald-800 text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-3">
          {artigo.categoria}
        </span>

        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
          {artigo.titulo}
        </h1>

        {artigo.dataPublicacao && (
          <p className="text-xs text-slate-500 mt-2 font-medium">
            Publicado em {artigo.dataPublicacao} • Redação BrasilLocal
          </p>
        )}

        <img
          src={artigo.imagem}
          alt={artigo.titulo}
          className="w-full h-64 sm:h-96 object-cover object-[50%_20%] rounded-2xl shadow-md my-6"
        />

        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-2xs space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
          <p className="font-semibold text-slate-900 text-base sm:text-lg">
            {artigo.resumo}
          </p>

          {artigo.conteudo && artigo.conteudo.length > 0 ? (
            artigo.conteudo.map((paragrafo, index) => (
              <p key={index}>{paragrafo}</p>
            ))
          ) : (
            <p>
              Acompanhe os bastidores, novidades e contatos oficiais deste
              parceiro diretamente pelo Portal Brasil Local.
            </p>
          )}
        </div>

        <div className="mt-8 bg-slate-900 text-white rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 block">
              Destaque da Matéria
            </span>
            <h3 className="font-extrabold text-lg mt-0.5">
              Quer conhecer mais ou entrar em contato?
            </h3>
          </div>

          <Link
            href={artigo.parceiroSlug}
            className="w-full sm:w-auto text-center px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm rounded-xl transition-colors shrink-0"
          >
            {artigo.parceiroNome} →
          </Link>
        </div>
      </article>

      <Footer />
    </div>
  );
}

export default function ArtigoPage({ params }: ArtigoPageProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 p-6 animate-pulse">
          <div className="max-w-3xl mx-auto h-64 bg-slate-200 rounded-2xl" />
        </div>
      }
    >
      <ConteudoArtigo params={params} />
    </Suspense>
  );
}
