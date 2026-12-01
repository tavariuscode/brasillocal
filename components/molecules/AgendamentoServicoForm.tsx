"use client";

import { useState } from "react";
import { ServicoParceiro } from "@/types/brasillocal";

interface AgendamentoServicoFormProps{
    nomeEmpresa: string;
    whatsapp: string;
    servicos: ServicoParceiro[];
    corBotao: string;
    corDestaque: string;
    isTemaEscuro?:boolean;
}

export default function AgendamentoServicoForm({
    nomeEmpresa,
    whatsapp,
    servicos,
    corBotao,
    corDestaque,
    isTemaEscuro = false,
}:  AgendamentoServicoFormProps) {
    const [nomeCliente, setNomeCliente] = useState("");
    const [servicoEscolhido, setServicoEscolhido] = useState(
        servicos?.[0]?.titulo || "Atendimento Geral"
    );
    const [dataDesejada, setDataDesejada] = useState("");
    const [turnoPreferido, setTurnoPreferido] = useState("Manhã(008h às 12h)");
    const [observacao, setObservacao] = useState("");
    
    const handleAgendarWhatsApp = (e: React.FormEvent) => {
        e.preventDefault();

        const dataFormatada = dataDesejada
        ? dataDesejada.split("-").reverse().join("/")
        : "A combinar";

        const linhasMensagem = [
            `Olá, *${nomeEmpresa}*! Gostaria de agendar um horário (via Portal Brasil Local).`,
            ``,
            `👤 *Cliente:* ${nomeCliente || "Não informado"}`,
            `✨ *Serviço:* ${servicoEscolhido}`,
            `📅 *Data preferida:* ${dataFormatada}`,
            `⏰ *Turno:* ${turnoPreferido}`,
            observacao ? `📝 *Obs:* ${observacao}` : "",
        ]
            .filter(Boolean)
            .join("\n");
        const numeroLimpo = (whatsapp ||"").replace(/\D/g, "");
        const urlWhats = new URL("https://wa.me");
        urlWhats.pathname = numeroLimpo;
        urlWhats.searchParams.set("text", linhasMensagem);

        window.open(urlWhats.toString(),"-blank","noopener,noreferrer");
    };
        const estiloCard = isTemaEscuro
         ? "bg-slate-900 border-slate-800 text-white"
         : "bg-white border-slate-200 text-slate-900 shadow-sm";
         
        const estiloInput = isTemaEscuro
         ? "bg-slate-950 border-slate-700 text-white placeholder-slate-500 focus:border-sky-500"
         : "bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400 focus:bg-white focus:border-rose-500"; 
        
         const estiloLabel = isTemaEscuro ? "text-slate-300" : "text-slate-700";
        
        return (
            <section className={`border rounded-2xl p-5 sm:p-7 ${estiloCard}`}>
                <div className="mb-5">
                    <span
                      className={`inline-block text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-2 ${
                      isTemaEscuro ? "bg-white/10" : "bg-slate-100"
                      }${corDestaque}`}    
                    >
                      Agendamento Rápido
                    </span>
                    <h2 className="text-lg sm:text-xl font-extrabold">
                        Solicitar Horário de Atendimento
                    </h2>  
                    <p
                    className={`text-xs sm:text-sm mt-1 ${
                     isTemaEscuro ? "text-slate-400" : "text-slate-500"
                    }`}
                    >
                    Escolha o procedimento e a data desejada para confirmar disponibilidade no WhatsApp
                    </p>
                </div>  

                <form onSubmit={handleAgendarWhatsApp} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label className={`block text-xs font-bold mb-1.5 ${estiloLabel}`}>
                          Seu nome*  
                        </label>
                        <input
                        type="text"
                        required
                        value={nomeCliente}
                        onChange={(e) =>setNomeCliente(e.target.value)}
                        placeholder="Ex: Ana Paula"
                        className={`w-full px-3.5 py-2.5 border rounded-xl text-sm focus:outline-none ${estiloInput}`}
                        />
                    </div>
                    <div>
                        <label className={`block text-xs font-bold mb-1.5 ${estiloLabel}`}>
                          Serviço desejado
                        </label>
                        <select 
                         value={servicoEscolhido}
                         onChange={(e) => setServicoEscolhido(e.target.value)}
                         className={`w-full px-3.5 py-2.5 border rounded-xl text-sm focus:outline-none ${estiloInput}`}
                        >
                         {servicos.map((item, idx) => (
                            <option key={idx} value={item.titulo}>
                                {item.titulo} {item.preco ? `(${item .preco})`:""}
                            </option>
                         ))}
                         <option value="Outro serviço / Avaliação">
                         Outro serviço / Avaliação
                         </option>  
                        </select>
                    </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label className={`block text-xs font-bold mb-1.5 ${estiloLabel}`}>
                            Data Desejada *
                        </label>
                        <input 
                        type="date"
                        required
                        value={dataDesejada}
                        onChange={(e) => setDataDesejada(e.target.value)}
                        className={`w-full px-3.5 py-2.5 border rounded-xl text-sm focus:outline-none ${estiloInput}`}
                        /> 
                    </div>
                
                    <div>
                     <label className={`block text-xs font-bold mb-1.5 ${estiloLabel}`}>
                        Turno de preferência
                     </label>
                     <select 
                      value={turnoPreferido}
                      onChange={(e) => setTurnoPreferido(e.target.value)}
                      className={`w-full px-3.5 py-2.5 border rounded-xl text-sm focus:outline-one ${estiloInput}`}
                     >
                     <option value="Manhã (08h às 12h)">Manhã (08h às 12h)</option>
                     <option value="Tarde (13h às 17H)">Tarde (13h às 17h)</option>
                     <option value="Fim de tarde / Noite (após 17h)">Fim de tarde / Noite</option>
                     <option value="Qualquer horário disponível">Qualquer horário disponível</option>
                     </select>
                    </div>
                </div>
                <div>
                 <label className={`block text-xs font-bold mb-1.5 ${estiloLabel}`}>
                    Observação (opcional)
                 </label>
                 <input  
                 type="text"
                 value={observacao}
                 onChange={(e) => setObservacao(e.target.value)}
                 placeholder="Ex: Modelo do carro, tamanho do cabelo, dúvida..."
                 className={`w-full px-3.5 py-2.5 border rounded-xl text-sm focus:outline-none ${estiloInput}`}

                 />
                </div>
                <button
                 type="submit"
                 className={`w-full py-3.5 px-6 rounded-xl font-extrabold text-sm sm:text-base transition-transform active:scale-95 cursor-pointer shadow-sm ${corBotao}`}
                >
                    📅 Confirmar Horário no WhatsApp
                </button>
                
                </form>  

            </section>
        );
    }
  
