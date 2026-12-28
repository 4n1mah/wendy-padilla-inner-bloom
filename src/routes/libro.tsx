import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Instagram,
  ShoppingCart,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import bookImg from "@/assets/wendy-book.jpg";
import { useReveal } from "@/components/site/Reveal";
import {
  IG_HANDLE,
  IG_URL,
  LIBRO_FISICO_URL,
  LIBRO_HOTMART_URL,
  LIBRO_KINDLE_URL,
  waLink,
} from "@/lib/site";

export const Route = createFileRoute("/libro")({
  head: () => ({
    meta: [
      { title: "Cuando me amé de verdad | Libro de Wendy Padilla" },
      {
        name: "description",
        content:
          "Una guía práctica y profunda para comenzar el camino del amor propio auténtico. Un libro de Wendy Padilla en ebook (PDF), Kindle y tapa blanda.",
      },
      { property: "og:title", content: "Cuando me amé de verdad | Wendy Padilla" },
      {
        property: "og:description",
        content: "Cómo dejar de abandonarte y empezar a habitarte.",
      },
    ],
  }),
  component: LibroPage,
});

/* Usa los colores de la portada (marrón, dorado) sobre el fondo lila del sitio.
   El título lleva la letra script de la portada (Great Vibes). */
function LibroPage() {
  useReveal();
  return (
    <>
      <Hero />
      <Formatos />
      <Preguntas />
      <AvisoLegal />
    </>
  );
}

function Hero() {
  return (
    <section
      className="relative isolate overflow-hidden bg-background"
      style={{
        backgroundImage:
          "radial-gradient(50% 65% at 78% 45%, oklch(0.92 0.05 305), transparent 70%)",
      }}
    >
      <div className="mx-auto grid max-w-6xl gap-14 px-6 py-16 md:grid-cols-[1.05fr_0.95fr] md:items-center md:py-24">
        {/* Texto */}
        <div className="reveal order-2 md:order-1">
          <p className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-primary">
            <span className="h-px w-8 bg-primary/60" />
            Libro
          </p>

          <h1 className="mt-2 font-script text-gold-gradient text-[64px] leading-[0.98] md:text-[86px]">
            Cuando me
            <br />
            amé de verdad
          </h1>

          {/* Separador dorado con ramita */}
          <div aria-hidden="true" className="mt-2 flex items-center gap-2.5 text-book-gold-ink">
            <span className="h-px w-[46px] bg-current opacity-70" />
            <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]">
              <g
                fill="currentColor"
                fillOpacity="0.25"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path fill="none" d="M4 20 C10 14 14 10 20 4" />
                <path d="M11 13 C9 9 10 6 13 4 C14 8 13 11 11 13Z" />
                <path d="M11 13 C15 15 18 14 20 11 C16 10 13 11 11 13Z" />
              </g>
            </svg>
            <span className="h-px w-[46px] bg-current opacity-70" />
          </div>

          <p className="mt-4 font-serif text-2xl leading-tight text-book/90 md:text-[29px]">
            Cómo dejar de abandonarte y empezar a habitarte.
          </p>

          <p className="mt-6 max-w-md text-base leading-relaxed text-book/85">
            Una guía práctica y profunda para comenzar el camino del amor propio auténtico. Una obra
            nacida desde la experiencia personal y profesional, que invita a pausar, a mirar hacia
            adentro y a empezar a habitarte.
          </p>

          <blockquote className="mt-8 max-w-md border-l-2 border-book-gold-ink pl-5 font-serif text-xl italic text-book">
            «Es tiempo de parar, de dejar de abandonarte y empezar a habitarte».
          </blockquote>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            {/* Marrón y dorado de la portada */}
            <a
              href="#formatos"
              className="group inline-flex items-center gap-3 rounded-full bg-book px-7 py-3.5 text-sm font-medium text-book-cream shadow-[0_14px_26px_-14px] shadow-book/70 transition-all hover:-translate-y-0.5 hover:bg-book-deep"
            >
              <ShoppingCart size={16} className="text-book-gold" /> Adquiere mi libro
              <ArrowDown
                size={14}
                className="text-book-gold transition-transform group-hover:translate-y-0.5"
              />
            </a>
            {/* Instagram, en versión suave */}
            <a
              href={IG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full bg-instagram-soft px-7 py-3.5 text-sm font-medium text-white shadow-[0_14px_26px_-16px] shadow-[oklch(0.55_0.11_350/0.6)] transition-all hover:-translate-y-0.5 hover:brightness-110"
            >
              <Instagram size={16} /> @{IG_HANDLE}
            </a>
          </div>
        </div>

        {/* Portada */}
        <div className="reveal order-1 md:order-2">
          <a
            href="#formatos"
            aria-label="Ver los formatos del libro"
            className="group mx-auto block max-w-md"
          >
            <img
              src={bookImg}
              alt="Portada del libro Cuando me amé de verdad, de Wendy Padilla"
              className="w-full rounded-[28px] object-cover shadow-[0_34px_60px_-28px] shadow-primary/45 ring-1 ring-white/70 transition-transform duration-500 group-hover:-translate-y-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Formatos: un banner por cada forma de tener el libro               */
/* ------------------------------------------------------------------ */

type Formato = {
  id: string;
  etiqueta: string;
  corto: string;
  titulo: string;
  frase: string;
  puntos: string[];
  boton: string;
  href: string;
  externo: boolean;
  pronto?: boolean;
  tema: "ebook" | "kindle" | "fisico";
};

const AVISO_EBOOK = waLink(
  "Hola, Wendy. Quiero el ebook en PDF de «Cuando me amé de verdad». ¿Me avisas cuando esté disponible?",
);

const FORMATOS: Formato[] = [
  {
    id: "ebook",
    etiqueta: "Ebook · PDF",
    corto: "Ebook",
    titulo: "Léelo hoy mismo",
    frase: "La versión digital llega a tu correo después del pago, para leer donde quieras.",
    puntos: [
      "Llega a tu correo en minutos",
      "En el celular, la tablet o la computadora",
      "Pago seguro por Hotmart",
      "7 días de garantía",
    ],
    boton: LIBRO_HOTMART_URL ? "Comprar el ebook" : "Avísame cuando salga",
    href: LIBRO_HOTMART_URL || AVISO_EBOOK,
    externo: true,
    pronto: !LIBRO_HOTMART_URL,
    tema: "ebook",
  },
  {
    id: "kindle",
    etiqueta: "Kindle",
    corto: "Kindle",
    titulo: "En tu Kindle o en la app",
    frase: "Se descarga al instante desde Amazon y lo lees en tu Kindle o en la app gratuita.",
    puntos: [
      "Descarga inmediata",
      "No necesitas un Kindle: funciona en la app",
      "Ajusta la letra y subraya tus frases",
      "Compra segura en Amazon",
    ],
    boton: "Comprar en Kindle",
    href: LIBRO_KINDLE_URL,
    externo: true,
    tema: "kindle",
  },
  {
    id: "fisico",
    etiqueta: "Libro físico · Tapa blanda",
    corto: "Físico",
    titulo: "Para tenerlo en tus manos",
    frase: "El libro impreso, para subrayarlo, escribir en sus márgenes o regalarlo con intención.",
    puntos: ["Tapa blanda", "Ideal para regalar", "Envío a través de Amazon"],
    boton: "Comprar libro físico",
    href: LIBRO_FISICO_URL,
    externo: true,
    tema: "fisico",
  },
];

const TEMAS = {
  ebook: {
    caja: "bg-gradient-to-br from-book-deep via-book to-book-deep text-book-cream",
    etiqueta: "border-book-gold/40 text-book-gold",
    titulo: "text-book-cream",
    texto: "text-book-cream/80",
    check: "text-book-gold",
    boton: "bg-book-gold text-book-deep hover:brightness-105",
    fondoVisual:
      "bg-[radial-gradient(60%_60%_at_50%_45%,oklch(0.80_0.09_75/0.25),transparent_70%)]",
  },
  kindle: {
    caja: "bg-gradient-to-br from-primary via-[oklch(0.48_0.15_305)] to-accent text-primary-foreground",
    etiqueta: "border-white/40 text-white/90",
    titulo: "text-white",
    texto: "text-white/85",
    check: "text-white",
    boton: "bg-white text-primary hover:bg-book-cream",
    fondoVisual: "bg-[radial-gradient(60%_60%_at_50%_45%,oklch(1_0_0/0.22),transparent_70%)]",
  },
  fisico: {
    caja: "bg-book-cream text-book ring-1 ring-book/10",
    etiqueta: "border-book/25 text-book-gold-ink",
    titulo: "text-book",
    texto: "text-book/80",
    check: "text-book-gold-ink",
    boton: "bg-book text-book-cream hover:bg-book-deep",
    fondoVisual:
      "bg-[radial-gradient(60%_60%_at_50%_45%,oklch(0.66_0.10_70/0.18),transparent_70%)]",
  },
} as const;

/* Imagen del libro dentro de un marco según el formato. */
function Visual({ tema }: { tema: Formato["tema"] }) {
  if (tema === "fisico") {
    return (
      <img
        src={bookImg}
        alt="Libro físico Cuando me amé de verdad"
        loading="lazy"
        draggable={false}
        className="w-full max-w-[170px] rotate-2 rounded-2xl object-cover shadow-[0_24px_40px_-20px] shadow-book/60 ring-1 ring-white/70 md:max-w-[190px]"
      />
    );
  }
  // Ebook: pantalla de tablet. Kindle: lector con borde oscuro.
  const marco =
    tema === "ebook"
      ? "rounded-[22px] border-[7px] border-book-deep bg-book-deep shadow-[0_24px_40px_-18px_rgba(0,0,0,0.6)] ring-1 ring-book-gold/30"
      : "rounded-[18px] border-[10px] border-b-[22px] border-[oklch(0.22_0.01_300)] bg-[oklch(0.22_0.01_300)] shadow-[0_24px_40px_-18px_rgba(0,0,0,0.5)]";
  return (
    <div className={`w-full max-w-[150px] -rotate-2 overflow-hidden md:max-w-[165px] ${marco}`}>
      <img
        src={bookImg}
        alt=""
        loading="lazy"
        draggable={false}
        className={`aspect-[3/4] w-full rounded-[12px] object-cover ${tema === "kindle" ? "grayscale-[0.15]" : ""}`}
      />
    </div>
  );
}

/* Tarjeta vertical de un formato: imagen arriba, texto y botón abajo. */
function FormatoCard({ f, className = "" }: { f: Formato; className?: string }) {
  const t = TEMAS[f.tema];
  return (
    <article
      className={`relative flex flex-col overflow-hidden rounded-[28px] ${t.caja} ${className}`}
    >
      <div className={`flex items-center justify-center px-6 pb-1 pt-8 ${t.fondoVisual}`}>
        <Visual tema={f.tema} />
      </div>

      <div className="flex flex-1 flex-col px-6 pb-7 pt-5 md:px-8">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`rounded-full border px-3 py-1 text-[0.65rem] uppercase tracking-[0.2em] ${t.etiqueta}`}
          >
            {f.etiqueta}
          </span>
          {f.pronto && (
            <span className="rounded-full bg-book-gold px-3 py-1 text-[0.65rem] uppercase tracking-[0.2em] text-book-deep">
              Muy pronto
            </span>
          )}
        </div>

        <h3 className={`mt-3 font-serif text-3xl leading-tight ${t.titulo}`}>{f.titulo}</h3>
        <p className={`mt-2 text-sm leading-relaxed ${t.texto}`}>{f.frase}</p>

        <ul className="mt-4 grid gap-1.5">
          {f.puntos.map((p) => (
            <li key={p} className={`flex items-start gap-2 text-sm ${t.texto}`}>
              <Check size={16} className={`mt-0.5 shrink-0 ${t.check}`} />
              {p}
            </li>
          ))}
        </ul>

        <div className="flex-1" />
        <a
          href={f.href}
          target={f.externo ? "_blank" : undefined}
          rel={f.externo ? "noopener noreferrer" : undefined}
          className={`group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium shadow-sm transition-all hover:-translate-y-0.5 ${t.boton}`}
        >
          {f.boton}
          <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Baraja: la tarjeta elegida al frente, una a cada lado              */
/* ------------------------------------------------------------------ */

type EstiloBaraja = "coverflow" | "plano";

/** Posición de cada tarjeta según el estilo: rel = -1 (izquierda), 0 (frente), 1 (derecha). */
function transformBaraja(estilo: EstiloBaraja, rel: number, dx: number) {
  if (rel === 0) return `translateX(${dx}px) rotate(${dx / 40}deg)`;
  const s = rel; // -1 o 1
  if (estilo === "coverflow") return `translateX(${s * 56}%) rotateY(${-s * 40}deg) scale(0.86)`;
  return `translateX(${s * 68}%) scale(0.84)`;
}

function FormatosBaraja({ estilo }: { estilo: EstiloBaraja }) {
  const n = FORMATOS.length;
  const [activo, setActivo] = useState(0);
  const [dx, setDx] = useState(0);
  const inicio = useRef<{ x: number; y: number } | null>(null);
  const arrastrando = useRef(false);
  const movio = useRef(false);

  const ir = (i: number) => setActivo(((i % n) + n) % n);

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    inicio.current = { x: e.clientX, y: e.clientY };
    arrastrando.current = false;
    movio.current = false;
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!inicio.current) return;
    const ddx = e.clientX - inicio.current.x;
    const ddy = e.clientY - inicio.current.y;
    if (!arrastrando.current) {
      if (Math.abs(ddx) > 8 && Math.abs(ddx) > Math.abs(ddy)) {
        arrastrando.current = true;
        movio.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
      } else if (Math.abs(ddy) > 8) {
        inicio.current = null; // es un scroll vertical: no lo tocamos
        return;
      }
    }
    if (arrastrando.current) setDx(ddx);
  };
  const terminar = () => {
    if (arrastrando.current) {
      if (dx < -50) ir(activo + 1);
      else if (dx > 50) ir(activo - 1);
    }
    inicio.current = null;
    arrastrando.current = false;
    setDx(0);
  };

  const flecha =
    "absolute top-1/2 z-40 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_12px_28px_-10px] shadow-primary/70 ring-4 ring-background transition-transform hover:scale-110 active:scale-95 md:h-14 md:w-14";

  return (
    <div className="reveal">
      {/* Pestañas */}
      <div
        role="tablist"
        aria-label="Formatos del libro"
        className="mx-auto mb-8 flex w-fit rounded-full bg-secondary p-1"
      >
        {FORMATOS.map((f, i) => (
          <button
            key={f.id}
            type="button"
            role="tab"
            aria-selected={i === activo}
            onClick={() => ir(i)}
            className={`rounded-full px-4 py-2 text-xs uppercase tracking-[0.15em] transition-colors md:px-5 ${
              i === activo
                ? "bg-card text-primary shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {f.corto}
          </button>
        ))}
      </div>

      <div className="relative mx-auto max-w-5xl">
        {/* Baraja */}
        <div
          className="relative mx-auto grid w-[78%] max-w-[400px] touch-pan-y select-none sm:w-[60%] md:w-[400px]"
          style={estilo === "coverflow" ? { perspective: "1200px" } : undefined}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={terminar}
          onPointerCancel={terminar}
          onDragStart={(e) => e.preventDefault()}
          onClickCapture={(e) => {
            // Si fue un arrastre, no abras el enlace del botón.
            if (movio.current) {
              e.preventDefault();
              e.stopPropagation();
              movio.current = false;
            }
          }}
        >
          {FORMATOS.map((f, i) => {
            const rel = ((i - activo + n + 1) % n) - 1; // -1, 0, 1
            const frente = rel === 0;
            return (
              <div
                key={f.id}
                className="relative [grid-area:1/1]"
                style={{
                  transform: transformBaraja(estilo, rel, dx),
                  transformOrigin: "50% 50%",
                  zIndex: frente ? 30 : 20,
                  transition:
                    frente && dx !== 0
                      ? "none"
                      : "transform 550ms cubic-bezier(0.2,0.8,0.2,1), filter 550ms",
                  filter: frente ? "none" : "brightness(0.93)",
                }}
              >
                <div aria-hidden={!frente} inert={!frente} className="h-full">
                  <FormatoCard
                    f={f}
                    className={`h-full ${frente ? "shadow-[0_34px_60px_-26px] shadow-book/60" : "shadow-lg"}`}
                  />
                </div>
                {!frente && (
                  <button
                    type="button"
                    onClick={() => ir(i)}
                    aria-label={`Ver ${f.corto}`}
                    className="absolute inset-0 cursor-pointer rounded-[28px]"
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Flechas */}
        <button
          type="button"
          onClick={() => ir(activo - 1)}
          aria-label="Formato anterior"
          className={`${flecha} left-0 md:left-2`}
        >
          <ChevronLeft size={24} strokeWidth={2.25} />
        </button>
        <button
          type="button"
          onClick={() => ir(activo + 1)}
          aria-label="Formato siguiente"
          className={`${flecha} right-0 md:right-2`}
        >
          <ChevronRight size={24} strokeWidth={2.25} />
        </button>
      </div>

      {/* Puntos */}
      <div className="mt-8 flex items-center justify-center gap-2">
        {FORMATOS.map((f, i) => (
          <button
            key={f.id}
            type="button"
            onClick={() => ir(i)}
            aria-label={`Ir a ${f.corto}`}
            className={`h-2.5 rounded-full transition-all ${i === activo ? "w-8 bg-primary" : "w-2.5 bg-primary/25 hover:bg-primary/50"}`}
          />
        ))}
      </div>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        <span className="md:hidden">Desliza o toca las flechas para ver los otros formatos</span>
        <span className="hidden md:inline">Usa las flechas o toca una tarjeta para verla</span>
      </p>
    </div>
  );
}

/** true en pantallas de 768 px o más (el punto "md" de Tailwind). */
function useEsPC() {
  const [esPC, setEsPC] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const actualizar = () => setEsPC(mq.matches);
    actualizar();
    mq.addEventListener("change", actualizar);
    return () => mq.removeEventListener("change", actualizar);
  }, []);
  return esPC;
}

function Formatos() {
  // En PC la baraja va en 3D (coverflow); en celular, plana.
  const estilo = useEsPC() ? "coverflow" : "plano";
  return (
    <section id="formatos" className="scroll-mt-24 overflow-x-clip bg-background py-16 md:py-24">
      <div className="mx-auto max-w-5xl px-4 md:px-6">
        <div className="reveal text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-primary">Adquiere mi libro</p>
          <h2 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">
            Elige cómo <span className="italic text-primary">leerlo</span>
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">
            El mismo libro en tres formatos. Escoge el que mejor vaya contigo.
          </p>
        </div>

        <div className="mt-10 md:mt-12">
          <FormatosBaraja estilo={estilo} />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Preguntas frecuentes                                               */
/* ------------------------------------------------------------------ */

const PREGUNTAS = [
  {
    p: "¿Qué formato me conviene?",
    r: "Si quieres empezar hoy y leer en el celular o la computadora, el ebook en PDF. Si lees en Kindle o en su app, la versión Kindle. Y si te gusta subrayar a mano o quieres regalarlo, el libro físico.",
  },
  {
    p: "¿Cómo recibo el ebook en PDF?",
    r: "Después del pago por Hotmart, el acceso llega al correo que escribiste al comprar. Desde ahí lo descargas y lo lees en cualquier dispositivo.",
  },
  {
    p: "¿Necesito un Kindle para leer la versión Kindle?",
    r: "No. Puedes leerla en la app gratuita de Kindle para celular, tablet o computadora.",
  },
  {
    p: "¿Tienes otra pregunta?",
    r: "Escríbeme por WhatsApp o Instagram y con gusto te ayudo.",
  },
];

function Preguntas() {
  return (
    <section className="pb-20 md:pb-28">
      <div className="reveal mx-auto max-w-3xl px-6">
        <h2 className="text-center font-serif text-3xl md:text-4xl">
          Preguntas <span className="italic text-primary">frecuentes</span>
        </h2>
        <div className="mt-8 divide-y divide-border rounded-3xl border border-border bg-card">
          {PREGUNTAS.map((q) => (
            <details
              key={q.p}
              className="group px-6 py-5 [&_summary::-webkit-details-marker]:hidden"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-xl">
                {q.p}
                <ChevronDown
                  size={18}
                  className="shrink-0 text-primary transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{q.r}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Aviso legal al pie de la página del libro (derechos de autor, alcance del
   libro y soporte). Ley 65-00 = Ley sobre Derecho de Autor de la República
   Dominicana. */
function AvisoLegal() {
  const anio = new Date().getFullYear();
  return (
    <section className="border-t border-book/10 bg-book-cream/70 py-14 md:py-16">
      <div className="mx-auto max-w-4xl space-y-4 px-6 text-sm leading-relaxed text-foreground/70">
        <p>
          <span className="font-medium text-foreground">© {anio} Wendy Padilla</span> · Cuando me
          amé de verdad · Todos los derechos reservados
        </p>
        <p>
          El ebook es un libro digital en PDF: se envía al correo que indiques al momento de la
          compra. Las versiones Kindle y de tapa blanda se compran y se entregan a través de Amazon.
          Al realizar la compra aceptas los términos de uso y los derechos de autor: todo el
          contenido (textos, ilustraciones, fotos, marcas y archivos digitales) está protegido por
          la Ley 65-00 sobre Derecho de Autor de la República Dominicana y por el Convenio de Berna;
          queda prohibida su copia, reproducción, distribución o venta sin autorización escrita de
          la autora.
        </p>
        <p>
          <span className="italic">Cuando me amé de verdad</span> es una guía de autoconocimiento,
          amor propio y desarrollo personal. Su lectura es complementaria y no sustituye un proceso
          terapéutico individual con un profesional de la psicología o la psiquiatría, especialmente
          en casos de ansiedad, depresión, ataques de pánico u otras condiciones de salud mental.
        </p>
        <p>
          Soporte:{" "}
          <a
            href={waLink("Hola Wendy, necesito ayuda con mi compra del libro.")}
            target="_blank"
            rel="noreferrer"
            className="underline decoration-foreground/30 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
          >
            WhatsApp 809-487-1559
          </a>{" "}
          · te respondo personalmente
        </p>
      </div>
    </section>
  );
}
