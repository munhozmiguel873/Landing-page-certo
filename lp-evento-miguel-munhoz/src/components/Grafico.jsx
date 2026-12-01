import { useEffect, useRef, useState } from "react";
import { evento } from "../data/evento.js";

const CORES_BARRA = ["#dc2626", "#166534", "#991b1b"];
const DADOS_GRAFICO = evento.numeros.map((item) => ({
  rotulo: item.rotulo.charAt(0).toUpperCase() + item.rotulo.slice(1),
  valor: item.valorNumero,
  detalhe: item.detalhe,
}));

function desenharBarraArredondada(ctx, x, y, largura, altura, raio) {
  const r = Math.min(raio, largura / 2, altura / 2);
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + largura - r, y);
  ctx.quadraticCurveTo(x + largura, y, x + largura, y + r);
  ctx.lineTo(x + largura, y + altura - r);
  ctx.quadraticCurveTo(x + largura, y + altura, x + largura - r, y + altura);
  ctx.lineTo(x, y + altura);
  ctx.closePath();
  ctx.fill();
}

function Grafico() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [larguraContainer, setLarguraContainer] = useState(560);

  useEffect(() => {
    const elemento = containerRef.current;
    if (!elemento) return;

    function atualizarLargura() {
      const novaLargura = Math.max(280, Math.floor(elemento.clientWidth));
      setLarguraContainer(novaLargura);
    }

    atualizarLargura();

    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", atualizarLargura);
      return () => window.removeEventListener("resize", atualizarLargura);
    }

    const observer = new ResizeObserver(atualizarLargura);
    observer.observe(elemento);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const alturaLogica = 200;
    const larguraLogica = larguraContainer;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = larguraLogica * dpr;
    canvas.height = alturaLogica * dpr;
    canvas.style.width = `${larguraLogica}px`;
    canvas.style.height = `${alturaLogica}px`;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, larguraLogica, alturaLogica);

    const maior = Math.max(...DADOS_GRAFICO.map((d) => d.valor));
    const inicioBarraX = larguraLogica < 420 ? 105 : 130;
    const espacoValorDireita = 46;
    const larguraMaximaBarra = Math.max(80, larguraLogica - inicioBarraX - espacoValorDireita);

    ctx.strokeStyle = "#e7e5e4";
    ctx.lineWidth = 1;
    [0, 0.25, 0.5, 0.75, 1].forEach((fracao) => {
      const gx = inicioBarraX + larguraMaximaBarra * fracao;
      ctx.beginPath();
      ctx.moveTo(gx, 16);
      ctx.lineTo(gx, alturaLogica - 16);
      ctx.stroke();
    });

    DADOS_GRAFICO.forEach((item, i) => {
      const larguraBarra = Math.max(18, (item.valor / maior) * larguraMaximaBarra);
      const y = 24 + i * 58;
      const alturaBarra = 28;

      ctx.fillStyle = "#1c1917";
      ctx.font = "bold 14px system-ui, sans-serif";
      ctx.textBaseline = "middle";
      ctx.fillText(item.rotulo, 4, y + alturaBarra / 2);

      ctx.fillStyle = "#f5f5f4";
      desenharBarraArredondada(ctx, inicioBarraX, y, larguraMaximaBarra, alturaBarra, 8);

      ctx.fillStyle = CORES_BARRA[i % CORES_BARRA.length];
      desenharBarraArredondada(ctx, inicioBarraX, y, larguraBarra, alturaBarra, 8);

      ctx.fillStyle = "#1c1917";
      ctx.font = "bold 15px system-ui, sans-serif";
      ctx.fillText(String(item.valor), inicioBarraX + larguraBarra + 10, y + alturaBarra / 2);
    });
  }, [larguraContainer]);

  const resumoAcessivel = DADOS_GRAFICO
    .map((item) => `${item.valor} ${item.rotulo.toLowerCase()}`)
    .join(", ");

  return (
    <section id="numeros" className="border-b border-amber-200/80 bg-fundo px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-destaque">
              Resumo visual
            </p>
            <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-primaria sm:text-4xl">
              Números do festival
            </h2>
            <p className="mt-3 text-base leading-relaxed text-stone-700">
              Veja em escala comparativa a estrutura preparada para os três dias de programação em Osvaldo Cruz.
            </p>

            <ul className="mt-6 space-y-3">
              {DADOS_GRAFICO.map((item, indice) => (
                <li
                  key={item.rotulo}
                  className="flex items-center justify-between rounded-xl border border-amber-200/80 bg-white px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="h-3.5 w-3.5 rounded-full"
                      style={{ backgroundColor: CORES_BARRA[indice % CORES_BARRA.length] }}
                    />
                    <div>
                      <p className="text-sm font-bold text-stone-900">{item.rotulo}</p>
                      <p className="text-xs text-stone-700">{item.detalhe}</p>
                    </div>
                  </div>
                  <span className="text-xl font-extrabold text-stone-900">{item.valor}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-amber-200 bg-white p-5 shadow-xs sm:p-7 lg:col-span-7">
            <p className="text-sm font-bold text-stone-800">
              Comparativo dos destaques do evento
            </p>
            <div ref={containerRef} className="mt-4 w-full">
              <canvas
                ref={canvasRef}
                role="img"
                aria-label={`Gráfico de barras com os números do festival: ${resumoAcessivel}.`}
                className="block max-w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Grafico;
