import { evento } from "../data/evento.js";
import { IconeFestival } from "./Icones.jsx";

function Rodape() {
  return (
    <footer className="bg-primaria-escura px-4 py-12 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-8 border-b border-white/20 pb-8 md:flex-row md:items-start">
          <div className="max-w-md">
            <div className="flex items-center gap-2.5">
              <IconeFestival className="h-8 w-8" />
              <p className="text-xl font-extrabold">{evento.nome}</p>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-amber-50">
              {evento.slogan}
            </p>
            <p className="mt-3 text-sm font-semibold text-white">{evento.data}</p>
            <p className="mt-1 text-sm text-amber-50">{evento.local}</p>
          </div>

          <nav aria-label="Links do rodapé">
            <p className="text-xs font-extrabold uppercase tracking-wider text-amber-100">
              Seções da página
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-x-8 gap-y-1 text-sm font-semibold sm:grid-cols-3">
              {evento.navegacao.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-11 items-center text-white hover:underline focus-visible:outline-white"
                  >
                    {item.rotulo}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#inscricao"
                  className="inline-flex min-h-11 items-center text-white hover:underline focus-visible:outline-white"
                >
                  Inscrição
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-sm text-amber-50 sm:flex-row">
          <p className="font-medium">{evento.avisoDidatico}</p>
          <a
            href="#topo"
            className="inline-flex min-h-11 items-center rounded-lg border border-white/30 px-4 py-2 font-bold text-white hover:bg-white/10 focus-visible:outline-white"
          >
            Voltar ao topo
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Rodape;
