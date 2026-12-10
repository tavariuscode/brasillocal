import { NextResponse } from "next/server";

export interface MensagemChat {
  id: string;
  sala: string;
  apelido: string;
  texto: string;
  hora: string;
  cor: string;
}

const mensagensPorSala: Record<string, MensagemChat[]> = {
  "brasil-geral": [
    {
      id: "1",
      sala: "brasil-geral",
      apelido: "Equipe BrasilLocal",
      texto:
        "Bem-vindos à sala BrasilLocal Geral! Pergunte sobre passeios, eventos e dicas locais de todo o país.",
      hora: "10:00",
      cor: "text-emerald-600",
    },
  ],
  "turismo-passeios": [
    {
      id: "2",
      sala: "turismo-passeios",
      apelido: "Guia Local",
      texto: "Qual destino ou barraca de praia vocês recomendam para este fim de semana?",
      hora: "10:05",
      cor: "text-blue-600",
    },
  ],
  "shows-noite": [
    {
      id: "3",
      sala: "shows-noite",
      apelido: "Fã de Música",
      texto: "Onde vai ter música ao vivo boa hoje à noite?",
      hora: "10:12",
      cor: "text-amber-600",
    },
  ],
  classificados: [
    {
      id: "4",
      sala: "classificados",
      apelido: "Moderador",
      texto: "Espaço para procurar imóveis, veículos e serviços locais.",
      hora: "10:15",
      cor: "text-purple-600",
    },
  ],
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const sala = searchParams.get("sala") || "brasil-geral";
  return NextResponse.json({ mensagens: mensagensPorSala[sala] || [] });
}

export async function POST(request: Request) {
  try {
    const { sala, apelido, texto, cor } = await request.json();

    if (!sala || !apelido?.trim() || !texto?.trim()) {
      return NextResponse.json({ error: "Dados inválidos" }, { status: 400 });
    }

    const agora = new Date();
    const hora = agora.toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "America/Fortaleza",
    });

    const novaMensagem: MensagemChat = {
      id: String(Date.now()),
      sala,
      apelido: apelido.trim().slice(0, 20),
      texto: texto.trim().slice(0, 250),
      hora,
      cor: cor || "text-slate-800",
    };

    if (!mensagensPorSala[sala]) {
      mensagensPorSala[sala] = [];
    }

    mensagensPorSala[sala].push(novaMensagem);
    if (mensagensPorSala[sala].length > 50) {
      mensagensPorSala[sala].shift();
    }

    return NextResponse.json({ mensagem: novaMensagem });
  } catch {
    return NextResponse.json({ error: "Erro ao enviar" }, { status: 500 });
  }
}
