import { useState, useEffect } from "react";
import { Parceiro, TemaCategoria } from "@/types/brasillocal";
import PartnerCard from "../molecules/PartnerCard";

interface PartnerGridProps {
  estadoSelecionado: string;
  temaAtivo: TemaCategoria;
  parceiros: Parceiro[];
}

export default function PartnerGrid({
  estadoSelecionado,
  temaAtivo,
  parceiros,
}: PartnerGridProps) {
  const ITENS_POR_PAGINA = 6;
  const [quantidadeVisivel, setQuantidadeVisivel] = useState(ITENS_POR_PAGINA);

  useEffect(() =>{
    setQuantidadeVisivel(ITENS_POR_PAGINA);
  }, [parceiros]);

  const parceirosExibidos = parceiros.slice(0, quantidadeVisivel);
  const temMaisItens = quantidadeVisivel < parceiros.length;
  const restantes = parceiros.length - quantidadeVisivel;

  const handleMostrarMais = () => {
    setQuantidadeVisivel((prev) => prev + ITENS_POR_PAGINA)
  };

  return (
    <section className="my-10">
      <div className="flex felx-wrap items-center justify-between gap-2 mb-1">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-800">
          {estadoSelecionado !=="TODOS"
          ? `📍 Destaques em ${estadoSelecionado}`
          : "🔥 Ofertas e Parceiros em Destaque"}
          {temaAtivo !== "Todos" && ` • ${temaAtivo}`}
        </h2>

        {parceiros.length > 0 && (
          <span className="text-xs font-bold text-slate-500 bg-white border border-slate-200 px-3 py-1 rounded-full">
            {parceiros.length}{""}
            {parceiros.length === 1? "encontrado":"encontrados"}
            </span>
            )}
      </div>  

      <p className="text-sm text-slate-500 mb-6">
        Entre em contato direto com os guias, artistas e estabelecimentos locais sem taxas extras
      </p>  

      {parceiros.length === 0 ?(
        <div className="text-center p-10 text-slate-500 border border-dashed border-slate-300 rounded-xl bg-white">
          Nenhum parceiro ou oferta cadastrada para este fitro hoje.
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {parceirosExibidos.map((item)=>(
              <PartnerCard key={`${item.id}-${item.slug}`} parceiro={item} />
            ))}  
          </div>

          {temMaisItens && (
            <div className="mt-10 flex flex-col items-center">
              <p className="text-xs text-slate-500 mb-3 font-medium">
                Exibindo<strong>{parceirosExibidos.length}</strong> de {""}
                <strong>{parceiros.length}</strong> parceiros
              </p>

              <button
              type="button"
              onClick={handleMostrarMais}
              className="px-7 py-3 bg-white hover:bg-slate-900 text-slate-900 hover:text-white border-2 border-slate-900 rounded-full font-extrabold text-xs sm:text-sm transition-all duration-200 shadow-2xs cursor-pointer active:scale-95"
              >  
              Mostrar mais ({restantes}{""}
              {restantes === 1 ? "restante":"restantes"})↓
              </button>
            </div>  
          )}
        </>
      )}
    </section> 
  );

}
