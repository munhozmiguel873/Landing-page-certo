import { useEffect, useState } from "react";
import { evento } from "../data/evento.js";
import { IconeFechar, IconeFestival, IconeMenu } from "./Icones.jsx";

function Cabecalho() {
  const [menuAberto, setMenuAberto] = useState(false);

  useEffect(() => {
    if (!menuAberto) return;

    function aoPressionarTecla(e) {
      if (e.key === "Escape") {
        setMenuAberto(false);
      }
    }

    window.addEventListener("keydown", aoPressionarTecla);
    return () => window.removeEventListener("keydown", aoPressionarTecla);
  }, [menuAberto]);

  function fecharMenu() {
    setMenuAberto(false);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-red-800/40 bg-primaria text-white shadow-sm">
      <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-3 px-4 py-2.5">
        <a
          href="#topo"
          className="flex min-h-11 items-center gap-2.5 rounded-lg pr-2 font-bold tracking-tight text-white hover:opacity-95 focus-visible:outline-white"
        >
          <IconeFestival className="h-8 w-8" />
          <span className="text-base leading-tight sm:text-lg">{evento.nome}</span>
        </a>

        <button
          type="button"
          aria-expanded={menuAberto}
          aria-controls="menu-navegacao"
          onClick={() => setMenuAberto((aberto) => !aberto)}
          className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/30 bg-red-700/60 px-3.5 py-2 text-sm font-bold text-white hover:bg-red-800 focus-visible:outline-white md:hidden"
        >
          {menuAberto ? <IconeFechar className="h-5 w-5" /> : <IconeMenu className="h-5 w-5" />}
          <span>{menuAberto ? "Fechar" : "Menu"}</span>
        </button>

        <nav aria-label="Navegação principal" className="hidden md:block">
          <ul className="flex items-center gap-1 text-sm font-semibold">
            {evento.navegacao.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex min-h-11 items-center rounded-lg px-3 py-2 text-white transition-colors hover:bg-red-800/70 focus-visible:outline-white"
                >
                  {item.rotulo}
                </a>
              </li>
            ))}
            <li className="ml-2">
              <a
                href="#inscricao"
                className="inline-flex min-h-11 items-center rounded-lg bg-fundo px-4 py-2 font-bold text-stone-900 shadow-sm transition-colors hover:bg-fundo-quente focus-visible:outline-white"
              >
                Inscrição
              </a>
            </li>
          </ul>
        </nav>
      </div>

      {menuAberto && (
        <nav
          id="menu-navegacao"
          aria-label="Navegação principal para celular"
          className="border-t border-red-800/50 bg-primaria-escura px-4 pb-4 pt-2 md:hidden"
        >
          <ul className="flex flex-col gap-1 text-base font-semibold">
            {evento.navegacao.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={fecharMenu}
                  className="flex min-h-11 items-center rounded-lg px-3 py-2 text-white hover:bg-red-800 focus-visible:outline-white"
                >
                  {item.rotulo}
                </a>
              </li>
            ))}
            <li className="mt-2">
              <a
                href="#inscricao"
                onClick={fecharMenu}
                className="flex min-h-11 items-center justify-center rounded-lg bg-fundo px-4 py-2.5 font-bold text-stone-900 hover:bg-fundo-quente focus-visible:outline-white"
              >
                Garantir ingresso
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}

export default Cabecalho;
