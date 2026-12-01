import { useState } from "react";
import { evento } from "../data/evento.js";
import { IconeRelogio } from "./Icones.jsx";

const ESTILOS_CATEGORIA = {
  Música: "bg-amber-100 text-stone-900 border-amber-300",
  "Aula-show": "bg-emerald-50 text-destaque border-emerald-200",
  Competição: "bg-red-50 text-primaria-escura border-red-200",
  Gastronomia: "bg-stone-100 text-stone-900 border-stone-300",
  Encerramento: "bg-amber-50 text-stone-900 border-amber-200",
};

function Programacao() {
  const [diaSelecionado, setDiaSelecionado] = useState("Todos");

  const itensFiltrados =
    diaSelecionado === "Todos"
      ? evento.programacao
      : evento.programacao.filter((item) => item.dia === diaSelecionado);

  return (
    <section id="programacao" className="border-b border-amber-200/80 bg-fundo px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-wider text-destaque">
            Agenda oficial
          </p>
          <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-primaria sm:text-4xl">
            Programação
          </h2>
          <p className="mt-2 text-base text-stone-700">
            Funcionamento das barracas todos os dias, das {evento.horario}. Confira os destaques por dia:
          </p>
        </div>

        <div
          role="group"
          aria-label="Filtrar programação por dia"
          className="mt-6 flex flex-wrap gap-2"
        >
            {evento.diasProgramacao.map((dia) => {
              const ativo = diaSelecionado === dia.id;
              const quantidade =
                dia.id === "Todos"
                  ? evento.programacao.length
                  : evento.programacao.filter((item) => item.dia === dia.id).length;

              return (
                <button
                  key={dia.id}
                  type="button"
                  aria-pressed={ativo}
                  onClick={() => setDiaSelecionado(dia.id)}
                  className={`inline-flex min-h-11 items-center gap-2 rounded-xl border px-4 py-2 text-sm font-bold transition-colors ${
                    ativo
                      ? "border-primaria bg-primaria text-white shadow-xs"
                      : "border-stone-300 bg-white text-stone-800 hover:border-stone-500 hover:bg-stone-50"
                  }`}
                >
                  <span>{dia.rotulo}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs ${
                      ativo ? "bg-red-800 text-white" : "bg-stone-100 text-stone-700"
                    }`}
                  >
                    {quantidade}
                  </span>
                </button>
              );
            })}
        </div>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {itensFiltrados.map((item) => {
            const estiloCategoria =
              ESTILOS_CATEGORIA[item.categoria] ?? "bg-stone-100 text-stone-900 border-stone-300";

            return (
              <li
                key={`${item.dia}-${item.horario}-${item.atividade}`}
                className="flex flex-col justify-between rounded-2xl border border-amber-200/90 bg-white p-6 shadow-xs"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-destaque">
                      <IconeRelogio className="h-4 w-4" />
                      <span>
                        {item.dia} · {item.horario}
                      </span>
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${estiloCategoria}`}
                    >
                      {item.categoria}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold leading-snug text-stone-900">
                    {item.atividade}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-700">
                    {item.detalhe}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export default Programacao;
