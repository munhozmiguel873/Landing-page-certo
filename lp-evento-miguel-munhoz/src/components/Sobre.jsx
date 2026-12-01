import { evento } from "../data/evento.js";
import { IconeFogo, IconeTalheres, IconeTrofeu } from "./Icones.jsx";

const ICONES_PILAR = {
  utensils: IconeTalheres,
  flame: IconeFogo,
  award: IconeTrofeu,
};

function Sobre() {
  return (
    <section id="sobre" className="border-b border-stone-200/80 bg-white px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-wider text-destaque">
            O festival
          </p>
          <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-primaria sm:text-4xl">
            Sobre o festival
          </h2>
          <p className="mt-4 text-base leading-relaxed text-stone-700 sm:text-lg">
            {evento.sobre}
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {evento.pilares.map((pilar) => {
            const Icone = ICONES_PILAR[pilar.icone] ?? IconeTalheres;

            return (
              <article
                key={pilar.titulo}
                className="rounded-2xl border border-stone-200 bg-stone-50/70 p-6"
              >
                <span className="inline-flex rounded-xl bg-red-50 p-2.5 text-primaria">
                  <Icone className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-stone-900">
                  {pilar.titulo}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-700">
                  {pilar.descricao}
                </p>
              </article>
            );
          })}
        </div>

        <dl className="mt-8 grid gap-4 sm:grid-cols-3">
          {evento.numeros.map((item) => (
            <div
              key={item.rotulo}
              className="flex flex-col rounded-2xl border border-amber-200 bg-fundo p-6 text-center shadow-xs"
            >
              <dt className="order-2 mt-1 text-base font-bold text-stone-900">
                {item.rotulo.charAt(0).toUpperCase() + item.rotulo.slice(1)}
              </dt>
              <dd className="order-1 text-4xl font-extrabold text-destaque sm:text-5xl">
                {item.valor}
              </dd>
              <dd className="order-3 mt-1 text-sm text-stone-700">
                {item.detalhe}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default Sobre;
