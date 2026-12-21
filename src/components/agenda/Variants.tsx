import { useEffect, useRef } from "react";
import { Check, Pencil } from "lucide-react";
import {
  CAMPOS,
  PAISES,
  STEPS,
  cap,
  fmtFecha,
  fmtHora,
  fmtPrecio,
  getHorario,
  getServicio,
} from "@/lib/booking";
import {
  BackButton,
  BookingCalendar,
  Done,
  QuestionField,
  ServicePicker,
  Summary,
  TimePicker,
} from "./Steps";
import type { Booking } from "./useBooking";

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

const TITULOS = {
  fecha: { titulo: "¿Qué día te queda mejor?", ayuda: "Elige una fecha disponible." },
  servicio: {
    titulo: "¿Qué acompañamiento buscas?",
    ayuda: "Puedes cambiarlo antes de confirmar.",
  },
  hora: { titulo: "¿A qué hora?", ayuda: "Por ahora todos los horarios están disponibles." },
  resumen: { titulo: "Revisa tu reserva", ayuda: "Confirma los detalles y elige cómo pagar." },
} as const;

/** Lleva el flujo a la vista cuando cambia de paso (sin saltar si ya se ve). */
function useScrollOnStep(b: Booking) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || b.step === "inicio") return;
    if (el.getBoundingClientRect().top < 0)
      el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [b.step, b.campo]);
  return ref;
}

function nextCampo(b: Booking) {
  if (b.campo < CAMPOS.length - 1) b.setCampo(b.campo + 1);
  else b.next();
}

/** Contenido del paso actual, común a las opciones A y B. */
function StepBody({ b }: { b: Booking }) {
  switch (b.step) {
    case "datos":
      return <QuestionField key={b.campo} b={b} index={b.campo} onDone={() => nextCampo(b)} />;
    case "fecha":
      return <BookingCalendar b={b} onPick={b.next} />;
    case "servicio":
      return <ServicePicker b={b} onPick={b.next} />;
    case "hora":
      return <TimePicker b={b} onPick={b.next} />;
    case "resumen":
      return <Summary b={b} onEdit={(s) => b.go(s)} />;
    default:
      return null;
  }
}

function StepHeading({ b }: { b: Booking }) {
  if (b.step === "datos" || !(b.step in TITULOS)) return null;
  const t = TITULOS[b.step as keyof typeof TITULOS];
  return (
    <div className="mb-6">
      <h2 className="font-serif text-3xl leading-tight md:text-4xl">{t.titulo}</h2>
      <p className="mt-2 text-sm text-muted-foreground">{t.ayuda}</p>
    </div>
  );
}

/* ================================================================== */
/* Opción A · Pasos guiados                                            */
/* Una sola tarjeta centrada, barra de progreso arriba.                */
/* ================================================================== */

export function VariantPasos({ b }: { b: Booking }) {
  const ref = useScrollOnStep(b);
  if (b.step === "listo") return <Done b={b} />;

  const progress =
    b.step === "datos"
      ? ((b.campo + 1) / CAMPOS.length) * (1 / STEPS.length)
      : (b.stepIndex + 1) / STEPS.length;

  return (
    <div ref={ref} className="mx-auto max-w-2xl scroll-mt-28">
      <div className="mb-8">
        <div className="flex justify-between text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">
          {STEPS.map((s, i) => (
            <span
              key={s.id}
              className={cx(
                i <= b.stepIndex && "text-primary",
                "hidden sm:inline",
                i === b.stepIndex && "!inline",
              )}
            >
              {s.label}
            </span>
          ))}
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-secondary">
          <div
            className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-[width] duration-500"
            style={{ width: `${Math.max(progress, 0.04) * 100}%` }}
          />
        </div>
      </div>

      <div className="rounded-3xl border border-border bg-card p-6 shadow-sm md:p-10">
        <div className="mb-6 flex items-center justify-between">
          <BackButton onClick={b.back} />
          <span className="text-xs uppercase tracking-widest text-muted-foreground">
            Paso {b.stepIndex + 1} de {STEPS.length}
            {b.step === "datos" && ` · ${b.campo + 1}/${CAMPOS.length}`}
          </span>
        </div>
        <div key={`${b.step}-${b.campo}`} className="panel-in">
          <StepHeading b={b} />
          <StepBody b={b} />
        </div>
      </div>
    </div>
  );
}

/* ================================================================== */
/* Opción B · Panel con resumen                                        */
/* Paso actual a la izquierda; resumen que se va llenando a la derecha.*/
/* ================================================================== */

export function VariantPanel({ b }: { b: Booking }) {
  const ref = useScrollOnStep(b);
  if (b.step === "listo") return <Done b={b} />;

  const svc = getServicio(b.servicio);
  const hr = getHorario(b.hora);
  const pais = PAISES.find((p) => p.id === b.datos.pais);
  const items: {
    id: (typeof STEPS)[number]["id"];
    label: string;
    value: string | null;
    done: boolean;
  }[] = [
    {
      id: "datos",
      label: "Tus datos",
      value: b.completos.datos
        ? `${b.datos.nombre} ${b.datos.apellido}${pais ? ` · ${pais.label}` : ""}`
        : null,
      done: b.completos.datos,
    },
    {
      id: "fecha",
      label: "Fecha",
      value: b.fecha ? fmtFecha(b.fecha) : null,
      done: b.completos.fecha,
    },
    {
      id: "servicio",
      label: "Servicio",
      value: svc ? svc.title : null,
      done: b.completos.servicio,
    },
    {
      id: "hora",
      label: "Hora",
      value: hr && b.fecha ? `${fmtHora(hr, b.fecha)} (RD)` : null,
      done: b.completos.hora,
    },
  ];

  return (
    <div ref={ref} className="grid scroll-mt-28 gap-6 md:grid-cols-[1.35fr_0.85fr] md:gap-8">
      <div className="rounded-3xl border border-border bg-card p-6 md:p-10">
        <div className="mb-6">
          <BackButton onClick={b.back} />
        </div>
        {b.step === "datos" ? (
          <DatosProgresivos b={b} />
        ) : (
          <div key={b.step} className="panel-in">
            <StepHeading b={b} />
            <StepBody b={b} />
          </div>
        )}
      </div>

      <aside className="order-first md:order-none">
        <div className="rounded-3xl border border-border bg-gradient-to-b from-secondary/70 to-card p-6 md:sticky md:top-28 md:p-8">
          <p className="text-xs uppercase tracking-[0.25em] text-primary">Tu reserva</p>
          <ol className="mt-5 space-y-4">
            {items.map((it, i) => {
              const active = b.step === it.id;
              const canJump = it.done || active;
              return (
                <li key={it.id}>
                  <button
                    type="button"
                    disabled={!canJump}
                    onClick={() => b.go(it.id)}
                    className="group flex w-full items-start gap-3 text-left disabled:cursor-default"
                  >
                    <span
                      className={cx(
                        "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[0.7rem] transition-colors",
                        it.done && "border-primary bg-primary text-primary-foreground",
                        !it.done && active && "border-primary text-primary",
                        !it.done && !active && "border-border text-muted-foreground",
                      )}
                    >
                      {it.done ? <Check size={13} /> : i + 1}
                    </span>
                    <span className="flex-1">
                      <span
                        className={cx(
                          "block text-xs uppercase tracking-widest",
                          active ? "text-primary" : "text-muted-foreground",
                        )}
                      >
                        {it.label}
                      </span>
                      <span className="mt-0.5 block text-sm text-foreground first-letter:uppercase">
                        {it.value ?? <span className="text-muted-foreground/60">Pendiente</span>}
                      </span>
                    </span>
                    {it.done && !active && (
                      <Pencil
                        size={13}
                        className="mt-1 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100"
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ol>
          <div className="mt-6 flex items-baseline justify-between border-t border-border pt-5">
            <span className="text-sm text-muted-foreground">Estimado</span>
            <span className="font-serif text-2xl">
              {svc ? fmtPrecio(svc.precio[b.moneda], b.moneda) : "—"}
            </span>
          </div>
        </div>
      </aside>
    </div>
  );
}

/** Opción B: las preguntas aparecen una debajo de otra a medida que se responden. */
function DatosProgresivos({ b }: { b: Booking }) {
  return (
    <div>
      <h2 className="font-serif text-3xl leading-tight md:text-4xl">Cuéntanos sobre ti</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Solo lo necesario para confirmar tu cita.
      </p>
      <div className="mt-8 space-y-6">
        {CAMPOS.slice(0, b.campo).map((c, i) => (
          <button
            key={c.key}
            type="button"
            onClick={() => b.setCampo(i)}
            className="flex w-full items-center justify-between gap-4 border-b border-border pb-3 text-left"
          >
            <span>
              <span className="block text-xs uppercase tracking-widest text-muted-foreground">
                {c.pregunta}
              </span>
              <span className="mt-1 block text-foreground">
                {c.key === "pais"
                  ? PAISES.find((p) => p.id === b.datos.pais)?.label
                  : b.datos[c.key]}
              </span>
            </span>
            <Pencil size={14} className="text-muted-foreground" />
          </button>
        ))}
        <div key={b.campo} className="panel-in">
          <p className="font-serif text-2xl">{CAMPOS[b.campo].pregunta}</p>
          {CAMPOS[b.campo].ayuda && (
            <p className="mt-1 text-sm text-muted-foreground">{CAMPOS[b.campo].ayuda}</p>
          )}
          <QuestionField b={b} index={b.campo} onDone={() => nextCampo(b)} compact />
        </div>
      </div>
    </div>
  );
}

/* ================================================================== */
/* Opción C · Conversación                                             */
/* Wendy pregunta en burbujas; tus respuestas quedan a la derecha.      */
/* ================================================================== */

type Turno = { q: string; a: string; editar: () => void };

export function VariantChat({ b }: { b: Booking }) {
  const endRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (b.step === "inicio") return;
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [b.step, b.campo]);

  if (b.step === "listo") return <Done b={b} />;

  // Historial: lo que ya se respondió, en orden.
  const turnos: Turno[] = [];
  const datosHasta = b.step === "datos" ? b.campo : CAMPOS.length;
  CAMPOS.slice(0, datosHasta).forEach((c, i) =>
    turnos.push({
      q: c.pregunta,
      a:
        c.key === "pais"
          ? (PAISES.find((p) => p.id === b.datos.pais)?.label ?? "")
          : b.datos[c.key],
      editar: () => {
        b.go("datos");
        b.setCampo(i);
      },
    }),
  );
  const idx = b.stepIndex;
  if (idx > 1 && b.fecha)
    turnos.push({
      q: TITULOS.fecha.titulo,
      a: cap(fmtFecha(b.fecha)),
      editar: () => b.go("fecha"),
    });
  if (idx > 2 && b.servicio)
    turnos.push({
      q: TITULOS.servicio.titulo,
      a: getServicio(b.servicio)?.title ?? "",
      editar: () => b.go("servicio"),
    });
  if (idx > 3 && b.hora && b.fecha)
    turnos.push({
      q: TITULOS.hora.titulo,
      a: fmtHora(getHorario(b.hora)!, b.fecha),
      editar: () => b.go("hora"),
    });

  const actual =
    b.step === "datos"
      ? { q: CAMPOS[b.campo].pregunta, ayuda: CAMPOS[b.campo].ayuda }
      : {
          q: TITULOS[b.step as keyof typeof TITULOS].titulo,
          ayuda: TITULOS[b.step as keyof typeof TITULOS].ayuda,
        };

  const saludo =
    turnos.length === 0
      ? "¡Hola! Soy Wendy 🌸 Te haré unas preguntas cortas para reservar tu sesión."
      : null;

  return (
    <div className="mx-auto max-w-2xl rounded-3xl border border-border bg-card p-4 md:p-8">
      <div className="space-y-5">
        {saludo && <BurbujaWendy texto={saludo} />}
        {turnos.map((t, i) => (
          <div key={i} className="space-y-3">
            <BurbujaWendy texto={t.q} />
            <BurbujaTuya texto={t.a} onEdit={t.editar} />
          </div>
        ))}
        <div key={`${b.step}-${b.campo}`} className="panel-in space-y-3">
          <BurbujaWendy texto={actual.q} ayuda={actual.ayuda} />
          <div className="rounded-3xl border border-border bg-background p-4 md:ml-12 md:p-6">
            {b.step === "datos" ? (
              <QuestionField b={b} index={b.campo} onDone={() => nextCampo(b)} compact />
            ) : (
              <StepBody b={b} />
            )}
          </div>
        </div>
        <div ref={endRef} className="scroll-mb-8" />
      </div>
    </div>
  );
}

function BurbujaWendy({ texto, ayuda }: { texto: string; ayuda?: string }) {
  return (
    <div className="flex items-end gap-3">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent font-serif text-lg italic text-primary-foreground">
        W
      </span>
      <div className="max-w-[85%] rounded-3xl rounded-bl-md bg-secondary px-5 py-3">
        <p className="text-foreground">{texto}</p>
        {ayuda && <p className="mt-1 text-xs text-muted-foreground">{ayuda}</p>}
      </div>
    </div>
  );
}

function BurbujaTuya({ texto, onEdit }: { texto: string; onEdit: () => void }) {
  return (
    <div className="flex justify-end">
      <button
        type="button"
        onClick={onEdit}
        title="Cambiar respuesta"
        className="group max-w-[85%] rounded-3xl rounded-br-md bg-primary px-5 py-3 text-left text-primary-foreground"
      >
        {texto}
        <Pencil size={12} className="ml-2 inline opacity-60 group-hover:opacity-100" />
      </button>
    </div>
  );
}
