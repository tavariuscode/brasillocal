"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Footer from "@/components/organisms/Footer";

interface MensagemChat {
  id: string;
  sala: string;
  apelido: string;
  texto: string;
  hora: string;
  cor: string;
}

const SALAS = [
  {
    id: "brasil-geral",
    nome: "🇧🇷 BrasilLocal Geral",
    desc: "Papo aberto sobre cidades e dicas",
  },
  {
    id: "turismo-passeios",
    nome: "🏖️ Turismo & Praias",
    desc: "Dicas de passeios e barracas",
  },
  {
    id: "shows-noite",
    nome: "🎵 Shows & Noite",
    desc: "Agenda cultural, pubs e forró",
  },
  {
    id: "classificados",
    nome: "🚗 Imóveis & Autos",
    desc: "Busca e oferta de negócios",
  },
];

const CORES_APELIDO = [
  "text-blue-600",
  "text-emerald-600",
  "text-purple-600",
  "text-rose-600",
  "text-amber-600",
];

export default function ChatBrasilLocalPage() {
  const [apelido, setApelido] = useState("");
  const [entrou, setEntrou] = useState(false);
  const [corUsuario, setCorUsuario] = useState("text-blue-600");


  const [salaAtiva, setSalaAtiva] = useState("brasil-geral");
  const [mensagens, setMensagens] = useState<MensagemChat[]>([]);
  const [textoMensagem, setTextoMensagem] = useState("");
  const [enviando, setEnviando] = useState(false);

  const listaMensagensRef = useRef<HTMLDivElement>(null);

  const buscarMensagens = async (sala: string) => {
    try {
      const res = await fetch(`/api/chat?sala=${sala}`);
      const data = await res.json();
      if (data.mensagens) {
        setMensagens(data.mensagens);
      }
    } catch {
      // Ignora falhas momentâneas de rede
    }
  };

  useEffect(() => {
    if (!entrou) return;
    buscarMensagens(salaAtiva);

    const intervalo = setInterval(() => {
      buscarMensagens(salaAtiva);
    }, 3000);

    return () => clearInterval(intervalo);
  }, [salaAtiva, entrou]);

  useEffect(() => {
    if (listaMensagensRef.current) {
      listaMensagensRef.current.scrollTop =
        listaMensagensRef.current.scrollHeight;
    }
  }, [mensagens]);

   const handleEntrar = (e: React.FormEvent) => {
    e.preventDefault();
    if (apelido.trim().length >= 2) {
      const corSorteada =
        CORES_APELIDO[Math.floor(Math.random() * CORES_APELIDO.length)];
      setCorUsuario(corSorteada);
      setEntrou(true);
    }
  };

  const handleEnviar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!textoMensagem.trim() || enviando) return;

    setEnviando(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sala: salaAtiva,
          apelido,
          texto: textoMensagem,
          cor: corUsuario,
        }),
      });

      if (res.ok) {
        setTextoMensagem("");
        await buscarMensagens(salaAtiva);
      }
    } finally {
      setEnviando(false);
    }
  };

  const salaAtualObj = SALAS.find((s) => s.id === salaAtiva) || SALAS[0];
  return (
    <div className="min-h-screen flex flex-col bg-[#f7fafc] text-slate-800 pt-14">
      <nav className="fixed top-0 left-0 right-0 bg-slate-950 text-white px-4 py-3.5 z-50 shadow-md">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <Link
            href="/"
            className="text-xs sm:text-sm text-slate-300 hover:text-white font-medium"
          >
            ← Voltar para o Portal
          </Link>
          <span className="font-extrabold text-sm sm:text-base flex items-center gap-1.5">
            <span>💬</span>
            <span>
              Bate-Papo Brasil<span className="text-emerald-400">Local</span>
            </span>
          </span>
        </div>
      </nav>

      <main className="flex-1 max-w-5xl w-full mx-auto px-3.5 sm:px-5 py-6">
        {!entrou ? (
          <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm mt-4">
            <div className="text-center mb-6">
              <span className="inline-block bg-blue-50 text-blue-700 text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-2">
                Comunidade ao Vivo
              </span>
              <h1 className="text-2xl font-extrabold text-slate-900">
                Entrar nas Salas Locais
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Escolha um apelido e uma sala para conversar, pedir dicas de passeios ou saber o que está rolando.
              </p>
            </div>

            <form onSubmit={handleEntrar} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Seu Apelido *
                </label>
                <input
                  type="text"
                  required
                  maxLength={20}
                  value={apelido}
                  onChange={(e) => setApelido(e.target.value)}
                  placeholder="Ex: Visitante_BR ou Lucas"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:bg-white focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Escolha a Sala Inicial
                </label>
                <select
                  value={salaAtiva}
                  onChange={(e) => setSalaAtiva(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:bg-white focus:border-blue-600"
                >
                  {SALAS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.nome} — {s.desc}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm rounded-xl shadow-md transition-colors cursor-pointer"
              >
                Entrar na Sala →
              </button>
            </form>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <aside className="md:col-span-1 flex md:flex-col gap-2 overflow-x-auto pb-1">
              {SALAS.map((sala) => (
                <button
                  key={sala.id}
                  type="button"
                  onClick={() => setSalaAtiva(sala.id)}
                  className={`p-3 rounded-xl border text-left transition-colors cursor-pointer shrink-0 md:shrink ${
                    salaAtiva === sala.id
                      ? "bg-slate-900 text-white border-slate-900"
                      : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <div className="font-bold text-xs sm:text-sm">{sala.nome}</div>
                  <div
                    className={`text-[11px] hidden md:block mt-0.5 ${
                      salaAtiva === sala.id ? "text-slate-300" : "text-slate-500"
                    }`}
                  >
                    {sala.desc}
                  </div>
                </button>
              ))}
            </aside>

            <section className="md:col-span-3 bg-white border border-slate-200 rounded-2xl shadow-2xs flex flex-col h-[500px]">
              <div className="px-4 py-3 border-b border-slate-200 flex justify-between items-center bg-slate-50 rounded-t-2xl">
                <div>
                  <h2 className="font-extrabold text-sm sm:text-base text-slate-900">
                    {salaAtualObj.nome}
                  </h2>
                  <p className="text-[11px] text-slate-500">
                    Conectado como <strong>{apelido}</strong>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setEntrou(false)}
                  className="text-xs font-bold text-rose-600 hover:underline cursor-pointer"
                >
                  Sair
                </button>
              </div>

              <div
                ref={listaMensagensRef}
                className="flex-1 p-4 overflow-y-auto space-y-3"
              >
                {mensagens.map((msg) => (
                  <div
                    key={msg.id}
                    className="bg-slate-50 border border-slate-100 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className={`font-extrabold ${msg.cor}`}>
                        {msg.apelido}
                      </span>
                      <span className="text-[10px] text-slate-400">
                        {msg.hora}
                      </span>
                    </div>
                    <p className="text-slate-800 break-words">{msg.texto}</p>
                  </div>
                ))}
              </div>

              <form
                onSubmit={handleEnviar}
                className="p-3 border-t border-slate-200 flex gap-2 bg-white rounded-b-2xl"
              >
                <input
                  type="text"
                  maxLength={250}
                  value={textoMensagem}
                  onChange={(e) => setTextoMensagem(e.target.value)}
                  placeholder="Digite sua mensagem na sala..."
                  className="flex-1 px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:bg-white focus:border-blue-600"
                />
                <button
                  type="submit"
                  disabled={enviando || !textoMensagem.trim()}
                  className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-extrabold text-xs sm:text-sm rounded-xl transition-colors cursor-pointer shrink-0"
                >
                  Enviar
                </button>
              </form>
            </section>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
