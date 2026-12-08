"use client";

import { useState } from "react";

const IDIOMAS = [
  { codigo: "pt", sigla: "PT", bandeira: "🇧🇷", nome: "Português" },
  { codigo: "en", sigla: "EN", bandeira: "🇺🇸", nome: "English" },
  { codigo: "es", sigla: "ES", bandeira: "🇪🇸", nome: "Español" },
  { codigo: "fr", sigla: "FR", bandeira: "🇫🇷", nome: "Français" },
];

export default function LanguageSelector() {
  const [idiomaAtual, setIdiomaAtual] = useState("pt");
  const [aberto, setAberto] = useState(false);

  const aplicarTraducao = (codigo: string, tentativas = 0) => {
    const selectGoogle = document.querySelector(
      ".goog-te-combo"
    ) as HTMLSelectElement | null;

    if (selectGoogle) {
      selectGoogle.value = codigo;
      selectGoogle.dispatchEvent(new Event("change", { bubbles: true }));
    } else if (tentativas < 10) {
      // Aguarda 300ms caso o script do Google ainda esteja terminando de carregar
      setTimeout(() => aplicarTraducao(codigo, tentativas + 1), 300);
    }
  };

  const trocarIdioma = (codigo: string) => {
    setIdiomaAtual(codigo);
    setAberto(false);

    if (codigo === "pt") {
      document.cookie =
        "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
      window.location.reload();
      return;
    }

    aplicarTraducao(codigo);
  };

  const selecionado =
    IDIOMAS.find((i) => i.codigo === idiomaAtual) || IDIOMAS[0];

  return (
    <div className="relative notranslate">
      <button
        type="button"
        onClick={() => setAberto(!aberto)}
        className="flex items-center gap-1.5 px-2.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-xs font-extrabold transition-colors cursor-pointer border border-slate-200"
      >
        <span className="text-sm leading-none">{selecionado.bandeira}</span>
        <span>{selecionado.sigla}</span>
        <span className="text-[10px] text-slate-500">▼</span>
      </button>

      {aberto && (
        <div className="absolute right-0 mt-2 w-36 bg-white border border-slate-200 rounded-xl shadow-lg py-1.5 z-50">
          {IDIOMAS.map((item) => (
            <button
              key={item.codigo}
              type="button"
              onClick={() => trocarIdioma(item.codigo)}
              className={`w-full px-3.5 py-2 text-left text-xs font-bold flex items-center gap-2 hover:bg-slate-50 transition-colors cursor-pointer ${
                idiomaAtual === item.codigo
                  ? "text-blue-600 bg-blue-50/50"
                  : "text-slate-700"
              }`}
            >
              <span className="text-base">{item.bandeira}</span>
              <span>{item.nome}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
