import { evento } from "../data/evento.js";
import BotaoLembrete from "./BotaoLembrete.jsx";
import { IconeCalendario, IconeIngresso, IconeLocal, IconeRelogio } from "./Icones.jsx";

function Hero() {
  return (
    <section
      id="topo"
      className="relative overflow-hidden border-b border-amber-200/80 bg-fundo px-4 py-14 sm:py-20"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-sm font-bold text-destaque">
            <IconeCalendario className="h-4 w-4" />
            <span>Osvaldo Cruz/SP · Edição 2027</span>
          </p>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-stone-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
            Festival{" "}
            <span className="text-primaria">Sabores da Alta Paulista</span>
          </h1>

          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-stone-700 sm:text-xl">
            {evento.slogan}
          </p>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-stone-800 sm:text-base">
            <p className="inline-flex items-center gap-2">
              <IconeCalendario className="h-5 w-5 text-primaria" />
              <span>{evento.data}</span>
            </p>
            <p className="inline-flex items-center gap-2">
              <IconeLocal className="h-5 w-5 text-destaque" />
              <span>{evento.local}</span>
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#inscricao"
              className="inline-flex min-h-11 items-center justify-center rounded-xl bg-primaria px-7 py-3 text-base font-bold text-white shadow-sm transition-colors hover:bg-red-700"
            >
              Quero participar
            </a>
            <a
              href="#programacao"
              className="inline-flex min-h-11 items-center justify-center rounded-xl border-2 border-stone-800 bg-white px-6 py-3 text-base font-bold text-stone-900 transition-colors hover:bg-stone-900 hover:text-white"
            >
              Ver programação
            </a>
          </div>

          <BotaoLembrete />
        </div>

        <aside
          aria-label="Resumo rápido do festival"
          className="rounded-2xl border border-amber-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-5"
        >
          <p className="text-xs font-extrabold uppercase tracking-wider text-destaque">
            Informações gerais
          </p>
          <h2 className="mt-1 text-2xl font-bold text-stone-900">
            Tudo para aproveitar os três dias
          </h2>

          <ul className="mt-6 space-y-4">
            <li className="flex items-start gap-3">
              <span className="mt-0.5 rounded-lg bg-red-50 p-2 text-primaria">
                <IconeCalendario className="h-5 w-5" />
              </span>
              <div>
                <p className="font-bold text-stone-900">Data do evento</p>
                <p className="text-sm text-stone-700">{evento.dataCurta}</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 rounded-lg bg-amber-50 p-2 text-stone-800">
                <IconeRelogio className="h-5 w-5" />
              </span>
              <div>
                <p className="font-bold text-stone-900">Horário de funcionamento</p>
                <p className="text-sm text-stone-700">Todos os dias, das {evento.horario}</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 rounded-lg bg-emerald-50 p-2 text-destaque">
                <IconeLocal className="h-5 w-5" />
              </span>
              <div>
                <p className="font-bold text-stone-900">Local</p>
                <p className="text-sm text-stone-700">{evento.local}</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 rounded-lg bg-emerald-50 p-2 text-destaque">
                <IconeIngresso className="h-5 w-5" />
              </span>
              <div>
                <p className="font-bold text-stone-900">Entrada gratuita na feira</p>
                <p className="text-sm text-stone-700">
                  Ingressos pagos apenas para as aulas-show com degustação (a partir de R$ 25).
                </p>
              </div>
            </li>
          </ul>
        </aside>
      </div>
    </section>
  );
}

export default Hero;
