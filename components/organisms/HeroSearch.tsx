"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface HeroSearchProps {
  busca: string;
  onChangeBusca: (valor: string) => void;
}

export default function HeroSearch({ busca, onChangeBusca }: HeroSearchProps) {
  const [localidade, setLocalidade] = useState<string>(
    "Carregando localização..."
  );

  useEffect(() => {
    const buscarLocalizacaoReal = async () => {
      try {
        const res = await fetch("https://ipwho.is");
        const dados = await res.json();

        if (dados && dados.success && dados.city && dados.region) {
          setLocalidade(`${dados.city}, ${dados.region}`);
        } else {
          setLocalidade("Fortaleza, Ceará");
        }
      } catch {
        setLocalidade("Fortaleza, Ceará");
      }
    };

    buscarLocalizacaoReal();
  }, []);

  return (
    <section className="bg-[#f0f4f8] rounded-xl p-5 sm:p-10 text-center border border-slate-200/60">
      <div className="inline-flex items-center gap-2 mb-3 text-xs sm:text-sm">
        <span>📍</span>
        <strong className="text-[#1a365d]">Você está em: {localidade}</strong>
      </div>

      <h1 className="text-2xl sm:text-4xl font-bold text-slate-800 my-2">
        Para onde você quer ir?
      </h1>
      <p className="text-sm sm:text-base text-slate-500 max-w-xl mx-auto">
        Explore os melhores passeios, hospedagens, shows, esportes e serviços locais do Brasil.
      </p>

      <form
        onSubmit={(e) => e.preventDefault()}
        className="mt-6 flex flex-col sm:flex-row justify-center items-center gap-2.5 max-w-xl mx-auto"
      >
        <input
          type="text"
          value={busca}
          onChange={(e) => onChangeBusca(e.target.value)}
          placeholder="Busque por praias, hotéis, shows, guias..."
          className="w-full sm:w-[380px] px-4 py-3 bg-white rounded-lg border border-slate-300 text-sm text-slate-800 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
        />
        <button
          type="submit"
          className="w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-lg cursor-pointer transition-colors"
        >
          Buscar
        </button>
      </form>

      {/* Botão de Acesso Rápido ao Bate-Papo ao Vivo */}
      <div className="mt-7 flex justify-center">
        <Link
          href="/chat"
          className="inline-flex items-center gap-3 bg-slate-900 hover:bg-slate-800 text-while px-5 py-2.5 rounded-full shadow-sm transition-all active:scale-95"
        >
          <div className="flex items-center gap-2 text-xs sm:text-sm">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="font-extrabold text-sm sm:text-base text-white tracking-wide">💬 Bate-Papo ao Vivo</span>
            <span className="hidden sm:inline text-slate-400 text-xs">
              • Salas por tema e dicas locais
            </span>
          </div>
          <span className="text-l font-extrabold text-emerald-400 shrink-0">
            Entrar →
          </span>
        </Link>
      </div>
    </section>
  );
}
