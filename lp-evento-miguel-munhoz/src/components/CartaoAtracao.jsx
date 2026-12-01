function CartaoAtracao({ nome, especialidade, descricao, destaque, iniciais }) {
  return (
    <article className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 shadow-xs transition-colors hover:border-amber-300">
      <div>
        <div className="flex items-center justify-between gap-3">
          <span
            aria-hidden="true"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-fundo-quente text-sm font-extrabold text-primaria-escura"
          >
            {iniciais}
          </span>
          <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-destaque">
            {especialidade}
          </span>
        </div>

        <h3 className="mt-4 text-xl font-bold text-stone-900">{nome}</h3>
        <p className="mt-2 text-sm leading-relaxed text-stone-700">{descricao}</p>
      </div>

      {destaque && (
        <p className="mt-4 border-t border-stone-100 pt-3 text-xs font-bold text-stone-800">
          Especialidade: <span className="text-primaria-escura">{destaque}</span>
        </p>
      )}
    </article>
  );
}

export default CartaoAtracao;
