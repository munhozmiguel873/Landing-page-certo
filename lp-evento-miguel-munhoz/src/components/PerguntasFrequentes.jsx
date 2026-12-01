import { useState } from "react";
import { evento } from "../data/evento.js";
import { IconeSeta } from "./Icones.jsx";

function PerguntasFrequentes() {
  const [abertas, setAbertas] = useState([0]);
  const todasAbertas = abertas.length === evento.perguntasFrequentes.length;

  function alternarPergunta(index) {
    setAbertas((atuais) =>
      atuais.includes(index)
        ? atuais.filter((item) => item !== index)
        : [...atuais, index],
    );
  }

  function alternarTodas() {
    setAbertas(
      todasAbertas ? [] : evento.perguntasFrequentes.map((_, index) => index),
    );
  }

  return (
    <section id="duvidas" className="border-b border-stone-200/80 bg-white px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-destaque">
              Tira-dúvidas
            </p>
            <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-primaria sm:text-4xl">
              Perguntas frequentes
            </h2>
            <p className="mt-2 text-base text-stone-700">
              Informações práticas sobre pagamentos, alimentação, acesso e funcionamento.
            </p>
          </div>

          <button
            type="button"
            onClick={alternarTodas}
            className="inline-flex min-h-11 self-start rounded-xl border border-stone-300 bg-white px-4 py-2 text-sm font-bold text-stone-800 transition-colors hover:border-stone-500 hover:bg-stone-50 sm:self-auto"
          >
            {todasAbertas ? "Recolher todas" : "Abrir todas"}
          </button>
        </div>

        <div className="mt-8 space-y-3">
          {evento.perguntasFrequentes.map((item, index) => {
            const respostaId = `resposta-faq-${index}`;
            const estaAberta = abertas.includes(index);

            return (
              <article
                key={item.pergunta}
                className={`rounded-2xl border transition-colors ${
                  estaAberta
                    ? "border-amber-300 bg-fundo"
                    : "border-stone-200 bg-stone-50/70 hover:border-stone-300"
                }`}
              >
                <h3 className="text-base font-bold text-stone-900 sm:text-lg">
                  <button
                    type="button"
                    aria-expanded={estaAberta}
                    aria-controls={respostaId}
                    onClick={() => alternarPergunta(index)}
                    className="flex min-h-11 w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span>{item.pergunta}</span>
                    <IconeSeta
                      className={`h-5 w-5 text-stone-700 transition-transform ${
                        estaAberta ? "rotate-180 text-primaria" : ""
                      }`}
                    />
                  </button>
                </h3>
                <div
                  id={respostaId}
                  hidden={!estaAberta}
                  className="border-t border-amber-200/70 px-5 pb-5 pt-3 text-base leading-relaxed text-stone-700"
                >
                  {item.resposta}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default PerguntasFrequentes;
