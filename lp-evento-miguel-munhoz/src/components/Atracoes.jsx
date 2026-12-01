import { evento } from "../data/evento.js";
import CartaoAtracao from "./CartaoAtracao.jsx";

function Atracoes() {
  return (
    <section id="atracoes" className="border-b border-stone-200/80 bg-white px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-wider text-destaque">
            Convidados e sabores
          </p>
          <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-primaria sm:text-4xl">
            Cozinheiros e produtores
          </h2>
          <p className="mt-2 text-base text-stone-700">
            Conheça alguns dos nomes confirmados que representam a tradição e a variedade da gastronomia regional.
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {evento.atracoes.map((atracao) => (
            <CartaoAtracao
              key={atracao.nome}
              nome={atracao.nome}
              especialidade={atracao.especialidade}
              descricao={atracao.descricao}
              destaque={atracao.destaque}
              iniciais={atracao.iniciais}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Atracoes;
