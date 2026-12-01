import { useRef, useState } from "react";
import { evento } from "../data/evento.js";
import { IconeCheck, IconeIngresso } from "./Icones.jsx";

function formatarTotal(valorUnitario, quantidade) {
  if (valorUnitario === 0) return "Gratuita";
  const total = valorUnitario * quantidade;
  return total.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
}

function validarCampos({ nome, email, quantidade }) {
  const erros = {};
  const nomeLimpo = nome.trim();
  const emailLimpo = email.trim();

  if (nomeLimpo.length < 3) {
    erros.nome = "Informe seu nome com pelo menos 3 letras.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailLimpo)) {
    erros.email = "Informe um e-mail válido, como voce@exemplo.com.";
  }

  if (!Number.isInteger(quantidade) || quantidade < 1 || quantidade > 10) {
    erros.quantidade = "Escolha entre 1 e 10 ingressos por inscrição.";
  }

  return erros;
}

function Inscricao() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [ingresso, setIngresso] = useState(evento.ingressos[0].nome);
  const [quantidade, setQuantidade] = useState(1);
  const [erros, setErros] = useState({});
  const [enviado, setEnviado] = useState(false);

  const nomeRef = useRef(null);
  const emailRef = useRef(null);

  const ingressoAtual =
    evento.ingressos.find((item) => item.nome === ingresso) ?? evento.ingressos[0];
  const totalFormatado = formatarTotal(ingressoAtual.valorNumero, quantidade);

  function atualizarQuantidade(novaQuantidade) {
    const valorLimitado = Math.max(1, Math.min(10, novaQuantidade));
    setQuantidade(valorLimitado);
    if (erros.quantidade) {
      setErros((prev) => ({ ...prev, quantidade: undefined }));
    }
  }

  function enviar(e) {
    e.preventDefault();
    const novosErros = validarCampos({ nome, email, quantidade });

    if (Object.keys(novosErros).length > 0) {
      setErros(novosErros);
      if (novosErros.nome) {
        nomeRef.current?.focus();
      } else if (novosErros.email) {
        emailRef.current?.focus();
      }
      return;
    }

    setErros({});
    setEnviado(true);
  }

  function reiniciarInscricao() {
    setNome("");
    setEmail("");
    setIngresso(evento.ingressos[0].nome);
    setQuantidade(1);
    setErros({});
    setEnviado(false);
  }

  return (
    <section id="inscricao" className="bg-fundo px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-wider text-destaque">
            Ingressos e reservas
          </p>
          <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-primaria sm:text-4xl">
            Garanta seu ingresso
          </h2>
          <p className="mt-2 text-base text-stone-700">
            A entrada na feira é gratuita. Escolha a opção ideal para participar também das aulas-show com degustação.
          </p>
        </div>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <h3 className="text-lg font-bold text-stone-900">
              Opções disponíveis
            </h3>
            <div className="space-y-3">
              {evento.ingressos.map((item) => {
                const selecionado = item.nome === ingresso;

                return (
                  <button
                    key={item.nome}
                    type="button"
                    aria-pressed={selecionado}
                    disabled={enviado}
                    onClick={() => setIngresso(item.nome)}
                    className={`w-full rounded-2xl border p-5 text-left transition-colors disabled:cursor-default ${
                      selecionado
                        ? "border-primaria bg-white shadow-sm ring-2 ring-primaria/20"
                        : "border-amber-200 bg-white/80 hover:border-stone-400 hover:bg-white"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-bold text-stone-900">{item.nome}</p>
                        <p className="mt-1 text-sm leading-relaxed text-stone-700">
                          {item.descricao}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-3 py-1 text-sm font-extrabold ${
                          selecionado
                            ? "bg-primaria text-white"
                            : "bg-emerald-50 text-destaque"
                        }`}
                      >
                        {item.preco}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            {enviado ? (
              <div className="rounded-2xl border border-emerald-300 bg-white p-6 shadow-sm sm:p-8">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-destaque">
                  <IconeCheck className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-2xl font-extrabold text-stone-900">
                  Inscrição confirmada
                </h3>
                <p role="status" className="mt-3 text-base leading-relaxed text-stone-700">
                  Valeu, <strong>{nome.trim()}</strong>! Garantimos{" "}
                  <strong>
                    {quantidade} {quantidade === 1 ? "ingresso" : "ingressos"}
                  </strong>{" "}
                  do tipo <strong>{ingresso}</strong> (total: <strong>{totalFormatado}</strong>).
                  Enviamos os detalhes para <strong>{email.trim()}</strong>.
                </p>

                <dl className="mt-6 grid gap-3 rounded-xl border border-stone-200 bg-stone-50 p-4 text-sm sm:grid-cols-3">
                  <div>
                    <dt className="font-semibold text-stone-600">Ingresso</dt>
                    <dd className="mt-0.5 font-bold text-stone-900">{ingresso}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-stone-600">Quantidade</dt>
                    <dd className="mt-0.5 font-bold text-stone-900">{quantidade}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-stone-600">Total</dt>
                    <dd className="mt-0.5 font-bold text-destaque">{totalFormatado}</dd>
                  </div>
                </dl>

                <p className="mt-4 text-xs text-stone-700">
                  {evento.avisoDidatico}. Nenhuma cobrança real é realizada.
                </p>

                <button
                  type="button"
                  onClick={reiniciarInscricao}
                  className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl border-2 border-stone-800 bg-white px-5 py-2.5 text-sm font-bold text-stone-900 transition-colors hover:bg-stone-900 hover:text-white"
                >
                  Fazer nova inscrição
                </button>
              </div>
            ) : (
              <form
                noValidate
                onSubmit={enviar}
                className="rounded-2xl border border-amber-200 bg-white p-6 shadow-sm sm:p-8"
              >
                <h3 className="text-xl font-bold text-stone-900">
                  Preencha seus dados
                </h3>

                <div className="mt-5 space-y-5">
                  <div>
                    <label
                      htmlFor="campo-nome"
                      className="block text-sm font-bold text-stone-800"
                    >
                      Nome completo
                    </label>
                    <input
                      ref={nomeRef}
                      id="campo-nome"
                      type="text"
                      autoComplete="name"
                      required
                      aria-invalid={Boolean(erros.nome)}
                      aria-describedby={erros.nome ? "erro-nome" : undefined}
                      value={nome}
                      onChange={(e) => {
                        setNome(e.target.value);
                        if (erros.nome) {
                          setErros((prev) => ({ ...prev, nome: undefined }));
                        }
                      }}
                      placeholder="Ex.: Maria Oliveira"
                      className={`mt-2 block min-h-11 w-full rounded-xl border px-3.5 py-2.5 text-base text-stone-900 ${
                        erros.nome ? "border-primaria bg-red-50/40" : "border-stone-300 bg-white"
                      }`}
                    />
                    {erros.nome && (
                      <p id="erro-nome" role="alert" className="mt-1.5 text-sm font-semibold text-primaria-escura">
                        {erros.nome}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="campo-email"
                      className="block text-sm font-bold text-stone-800"
                    >
                      E-mail
                    </label>
                    <input
                      ref={emailRef}
                      id="campo-email"
                      type="email"
                      autoComplete="email"
                      required
                      aria-invalid={Boolean(erros.email)}
                      aria-describedby={erros.email ? "erro-email" : undefined}
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (erros.email) {
                          setErros((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      placeholder="voce@exemplo.com"
                      className={`mt-2 block min-h-11 w-full rounded-xl border px-3.5 py-2.5 text-base text-stone-900 ${
                        erros.email ? "border-primaria bg-red-50/40" : "border-stone-300 bg-white"
                      }`}
                    />
                    {erros.email && (
                      <p id="erro-email" role="alert" className="mt-1.5 text-sm font-semibold text-primaria-escura">
                        {erros.email}
                      </p>
                    )}
                  </div>

                  <div className="grid gap-5 sm:grid-cols-3">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="campo-ingresso"
                        className="block text-sm font-bold text-stone-800"
                      >
                        Tipo de ingresso
                      </label>
                      <select
                        id="campo-ingresso"
                        value={ingresso}
                        onChange={(e) => setIngresso(e.target.value)}
                        className="mt-2 block min-h-11 w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-base text-stone-900"
                      >
                        {evento.ingressos.map((item) => (
                          <option key={item.nome} value={item.nome}>
                            {item.nome} — {item.preco}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="campo-quantidade"
                        className="block text-sm font-bold text-stone-800"
                      >
                        Quantidade
                      </label>
                      <div className="mt-2 flex items-center gap-1.5">
                        <button
                          type="button"
                          aria-label="Diminuir quantidade"
                          onClick={() => atualizarQuantidade(quantidade - 1)}
                          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-stone-300 bg-stone-50 text-lg font-bold text-stone-900 hover:bg-stone-200"
                        >
                          −
                        </button>
                        <input
                          id="campo-quantidade"
                          type="number"
                          min={1}
                          max={10}
                          value={quantidade}
                          onChange={(e) => {
                            const parsed = Number.parseInt(e.target.value, 10);
                            atualizarQuantidade(Number.isNaN(parsed) ? 1 : parsed);
                          }}
                          className="min-h-11 w-full [appearance:textfield] rounded-xl border border-stone-300 bg-white px-2 text-center text-base font-bold text-stone-900 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                        />
                        <button
                          type="button"
                          aria-label="Aumentar quantidade"
                          onClick={() => atualizarQuantidade(quantidade + 1)}
                          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-stone-300 bg-stone-50 text-lg font-bold text-stone-900 hover:bg-stone-200"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-fundo px-4 py-3.5">
                  <div className="flex items-center gap-2.5 text-sm text-stone-800">
                    <IconeIngresso className="h-5 w-5 text-destaque" />
                    <span>
                      <strong>{quantidade}x</strong> {ingressoAtual.nome}
                    </span>
                  </div>
                  <p className="text-base font-extrabold text-stone-900">
                    Total: <span className="text-destaque">{totalFormatado}</span>
                  </p>
                </div>

                <button
                  type="submit"
                  className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-primaria px-6 py-3 text-base font-bold text-white shadow-sm transition-colors hover:bg-red-700"
                >
                  Confirmar inscrição
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Inscricao;
