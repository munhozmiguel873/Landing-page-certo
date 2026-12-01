import { useState } from "react";
import { evento } from "../data/evento.js";
import { IconeCheck, IconeSino } from "./Icones.jsx";

function BotaoLembrete() {
  const [mensagem, setMensagem] = useState("");
  const [ativado, setAtivado] = useState(false);

  async function ativarLembrete() {
    if (!("Notification" in window)) {
      setMensagem("Este navegador não aceita notificações.");
      return;
    }

    if (Notification.permission === "denied") {
      setMensagem("As notificações estão bloqueadas nas configurações do navegador.");
      return;
    }

    try {
      const permissao = await Notification.requestPermission();

      if (permissao !== "granted") {
        setMensagem("Você não permitiu as notificações.");
        return;
      }

      const opcoesNotificacao = {
        body: `Lembrete: o festival começa em ${evento.dataCurta}. Não perca!`,
        icon: "/icone-192.png",
      };

      const registroExistente =
        "serviceWorker" in navigator
          ? await navigator.serviceWorker.getRegistration()
          : null;

      if (registroExistente) {
        const registro = await navigator.serviceWorker.ready;
        await registro.showNotification(evento.nome, opcoesNotificacao);
      } else {
        new Notification(evento.nome, opcoesNotificacao);
      }

      setAtivado(true);
      setMensagem("Lembrete ativado! Você verá uma notificação de confirmação.");
    } catch {
      setMensagem("Não foi possível ativar o lembrete neste navegador.");
    }
  }

  return (
    <div className="mt-5">
      <button
        type="button"
        onClick={ativarLembrete}
        className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-destaque bg-destaque px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-green-900 sm:text-base"
      >
        {ativado ? <IconeCheck className="h-5 w-5" /> : <IconeSino className="h-5 w-5" />}
        <span>{ativado ? "Lembrete ativado" : "Me lembre do evento"}</span>
      </button>
      {mensagem && (
        <p role="status" className="mt-2.5 text-sm font-medium text-stone-800">
          {mensagem}
        </p>
      )}
    </div>
  );
}

export default BotaoLembrete;
