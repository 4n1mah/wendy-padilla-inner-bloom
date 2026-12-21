import { useMemo, useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  CreditCard,
  Landmark,
  Moon,
  Sun,
  Sunrise,
  Video,
} from "lucide-react";
import { services } from "@/lib/services";
import {
  CAMPOS,
  DIAS_CORTOS,
  HORARIOS,
  MESES,
  METODOS,
  PAISES,
  diaDisponible,
  fmtFecha,
  fmtHora,
  fmtPrecio,
  getHorario,
  getServicio,
  horaNY,
} from "@/lib/booking";
import type { Booking } from "./useBooking";

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

/* ------------------------------------------------------------------ */
/* Botones                                                             */
/* ------------------------------------------------------------------ */

export function PrimaryButton({
  children,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      {...props}
      className={cx(
        "inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm text-primary-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md disabled:pointer-events-none disabled:opacity-40",
        className,
      )}
    >
      {children}
    </button>
  );
}

export function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-primary"
    >
      <ChevronLeft size={16} /> Atrás
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Inicio: botón llamativo                                             */
/* ------------------------------------------------------------------ */

export function StartCTA({ onStart }: { onStart: () => void }) {
  return (
    <div className="reveal mx-auto max-w-2xl text-center">
      <p className="text-xs uppercase tracking-[0.25em] text-primary">Agenda</p>
      <h1 className="mt-4 font-serif text-4xl leading-tight md:text-6xl">
        Tu proceso empieza con <span className="italic text-primary">un paso</span>
      </h1>
      <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-muted-foreground">
        Reserva tu sesión online en menos de dos minutos: tus datos, el día, el servicio y la hora.
        Al final verás el costo y eliges cómo pagar.
      </p>

      <div className="relative mt-12 inline-block">
        <span
          aria-hidden
          className="absolute inset-0 -z-10 animate-ping rounded-full bg-primary/25 [animation-duration:2.4s]"
        />
        <span
          aria-hidden
          className="absolute -inset-3 -z-10 rounded-full bg-gradient-to-r from-primary/30 via-accent/30 to-primary/30 blur-xl"
        />
        <button
          type="button"
          onClick={onStart}
          className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-primary to-accent px-9 py-5 text-base text-primary-foreground shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl md:px-12 md:py-6 md:text-lg"
        >
          Agenda tu acompañamiento ahora
          <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
        </button>
      </div>

      <ul className="mx-auto mt-12 flex max-w-lg flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
        <li className="inline-flex items-center gap-2">
          <Video size={16} className="text-primary" /> Sesión online
        </li>
        <li className="inline-flex items-center gap-2">
          <Clock size={16} className="text-primary" /> 60 a 75 minutos
        </li>
        <li className="inline-flex items-center gap-2">
          <CreditCard size={16} className="text-primary" /> Pago seguro en RD$ o US$
        </li>
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Datos: la sección completa de una vez                               */
/* ------------------------------------------------------------------ */

const inputCls =
  "mt-1.5 w-full rounded-full border bg-background px-5 py-3.5 text-base outline-none transition-colors focus:border-primary";

export function DatosForm({ b, onNext }: { b: Booking; onNext: () => void }) {
  const [intentado, setIntentado] = useState(false);
  const errores = CAMPOS.map((_, i) => b.errorCampo(i));

  const field = (i: number) => {
    const c = CAMPOS[i];
    const error = intentado ? errores[i] : null;
    const id = `agenda-${c.key}`;
    return (
      <div key={c.key}>
        <label htmlFor={id} className="text-xs uppercase tracking-widest text-muted-foreground">
          {c.label}
        </label>
        <input
          id={id}
          type={c.type ?? "text"}
          inputMode={c.type === "tel" ? "tel" : undefined}
          autoComplete={c.autoComplete}
          placeholder={c.placeholder}
          value={b.datos[c.key]}
          onChange={(e) => b.setDato(c.key, e.target.value)}
          aria-invalid={!!error}
          className={cx(inputCls, error ? "border-destructive" : "border-border")}
        />
        {c.ayuda && !error && (
          <p className="mt-1.5 px-2 text-xs text-muted-foreground">{c.ayuda}</p>
        )}
        {error && <p className="mt-1.5 px-2 text-xs text-destructive">{error}</p>}
      </div>
    );
  };

  const iPais = CAMPOS.findIndex((c) => c.key === "pais");
  const errorPais = intentado ? errores[iPais] : null;

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        setIntentado(true);
        if (errores.every((er) => er === null)) onNext();
      }}
      className="space-y-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {field(CAMPOS.findIndex((c) => c.key === "nombre"))}
        {field(CAMPOS.findIndex((c) => c.key === "apellido"))}
      </div>

      <fieldset>
        <legend className="text-xs uppercase tracking-widest text-muted-foreground">
          {CAMPOS[iPais].label}
        </legend>
        <div className="mt-1.5 grid gap-2 sm:grid-cols-3">
          {PAISES.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => b.setDato("pais", p.id)}
              aria-pressed={b.datos.pais === p.id}
              className={cx(
                "rounded-2xl border px-4 py-3 text-left transition-all hover:border-primary/60",
                b.datos.pais === p.id
                  ? "border-primary bg-secondary/70"
                  : "border-border bg-background",
              )}
            >
              <span className="block text-sm text-foreground">{p.label}</span>
              <span className="block text-[0.65rem] uppercase tracking-widest text-muted-foreground">
                {p.hint}
              </span>
            </button>
          ))}
        </div>
        {errorPais && <p className="mt-1.5 px-2 text-xs text-destructive">{errorPais}</p>}
      </fieldset>

      {field(CAMPOS.findIndex((c) => c.key === "telefono"))}
      {field(CAMPOS.findIndex((c) => c.key === "email"))}

      <div className="flex justify-end pt-2">
        <PrimaryButton type="submit" className="w-full sm:w-auto">
          Siguiente <ArrowRight size={16} />
        </PrimaryButton>
      </div>
    </form>
  );
}

/* ------------------------------------------------------------------ */
/* Calendario                                                          */
/* ------------------------------------------------------------------ */

const MAX_MESES = 3;

export function BookingCalendar({ b }: { b: Booking }) {
  const hoy = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);
  // Abre en el mes de la fecha elegida o, si no hay, en el del primer día disponible.
  const [offset, setOffset] = useState(() => {
    let ref = b.fecha;
    for (let i = 1; !ref && i <= 7; i++) {
      const d = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() + i);
      if (diaDisponible(d, hoy)) ref = d;
    }
    return ref ? (ref.getFullYear() - hoy.getFullYear()) * 12 + ref.getMonth() - hoy.getMonth() : 0;
  });
  const view = new Date(hoy.getFullYear(), hoy.getMonth() + offset, 1);
  const y = view.getFullYear();
  const m = view.getMonth();
  const startOffset = (view.getDay() + 6) % 7; // lunes primero
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const cells: (Date | null)[] = [
    ...Array.from({ length: startOffset }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => new Date(y, m, i + 1)),
  ];

  return (
    <div>
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => setOffset((o) => o - 1)}
          disabled={offset === 0}
          aria-label="Mes anterior"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border transition-colors hover:border-primary/60 hover:bg-secondary disabled:opacity-30"
        >
          <ChevronLeft size={18} />
        </button>
        <p key={`${y}-${m}`} className="panel-in font-serif text-2xl md:text-3xl">
          <span className="capitalize italic text-primary">{MESES[m]}</span>{" "}
          <span className="text-muted-foreground">{y}</span>
        </p>
        <button
          type="button"
          onClick={() => setOffset((o) => o + 1)}
          disabled={offset >= MAX_MESES - 1}
          aria-label="Mes siguiente"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border transition-colors hover:border-primary/60 hover:bg-secondary disabled:opacity-30"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      <div className="mt-6 grid grid-cols-7 gap-1.5 text-center">
        {DIAS_CORTOS.map((d) => (
          <div
            key={d}
            className="pb-2 text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground"
          >
            {d}
          </div>
        ))}
        {cells.map((d, i) => {
          if (!d) return <div key={`e${i}`} />;
          const ok = diaDisponible(d, hoy);
          const selected = b.fecha?.toDateString() === d.toDateString();
          const isToday = d.getTime() === hoy.getTime();
          return (
            <button
              key={d.toISOString()}
              type="button"
              disabled={!ok}
              onClick={() => {
                b.setFecha(d);
              }}
              aria-label={fmtFecha(d)}
              aria-pressed={selected}
              className={cx(
                "relative flex aspect-square flex-col items-center justify-center rounded-2xl text-sm transition-all md:text-base",
                !ok && "cursor-not-allowed text-muted-foreground/35",
                ok &&
                  !selected &&
                  "bg-background text-foreground ring-1 ring-border hover:-translate-y-0.5 hover:ring-primary/60 hover:shadow-sm",
                selected &&
                  "scale-105 bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-md",
              )}
            >
              {d.getDate()}
              {ok && !selected && (
                <span
                  aria-hidden
                  className="absolute bottom-1.5 h-1 w-1 rounded-full bg-accent/70"
                />
              )}
              {isToday && !selected && (
                <span className="absolute top-1 text-[0.5rem] uppercase tracking-wider text-primary">
                  hoy
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-accent/70" /> Disponible
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-3 w-3 rounded bg-gradient-to-br from-primary to-accent" /> Tu elección
        </span>
        <span>Fines de semana no disponibles</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Servicio                                                            */
/* ------------------------------------------------------------------ */

export function ServicePicker({ b }: { b: Booking }) {
  return (
    <div className="grid gap-3">
      {services.map((s) => {
        const selected = b.servicio === s.slug;
        return (
          <button
            key={s.slug}
            type="button"
            onClick={() => {
              b.setServicio(s.slug);
            }}
            aria-pressed={selected}
            className={cx(
              "group flex items-start gap-4 rounded-2xl border p-5 text-left transition-all hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-sm",
              selected ? "border-primary bg-secondary/70" : "border-border bg-background",
            )}
          >
            <span className="font-serif text-2xl italic text-primary/70">{s.n}</span>
            <span className="flex-1">
              <span className="flex flex-wrap items-baseline justify-between gap-x-3">
                <span className="font-serif text-2xl">{s.title}</span>
                <span className="text-sm text-foreground">
                  {fmtPrecio(s.precio[b.moneda], b.moneda)}
                  <span className="text-muted-foreground"> · {s.duracion}</span>
                </span>
              </span>
              <span className="mt-0.5 block text-xs uppercase tracking-widest text-muted-foreground">
                {s.subtitle}
              </span>
              <span className="mt-2 block text-sm leading-relaxed text-muted-foreground">
                {s.tagline}
              </span>
            </span>
            <span
              className={cx(
                "mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors",
                selected ? "border-primary bg-primary text-primary-foreground" : "border-border",
              )}
            >
              {selected && <Check size={14} />}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Hora                                                                */
/* ------------------------------------------------------------------ */

const ICONOS = { Mañana: Sunrise, Tarde: Sun, Noche: Moon } as const;

export function TimePicker({ b }: { b: Booking }) {
  const fecha = b.fecha ?? new Date();
  const mostrarNY = b.datos.pais === "US";
  return (
    <div>
      <p className="text-sm text-muted-foreground">
        Horario de República Dominicana
        {mostrarNY && " · debajo verás la hora de Nueva York"}
      </p>
      <div className="mt-5 space-y-6">
        {HORARIOS.map((g) => {
          const Icon = ICONOS[g.grupo as keyof typeof ICONOS];
          return (
            <div key={g.grupo}>
              <p className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-primary">
                <Icon size={14} /> {g.grupo}
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {g.horas.map((h) => {
                  const selected = b.hora === h.id;
                  const ny = mostrarNY ? horaNY(h, fecha) : null;
                  return (
                    <button
                      key={h.id}
                      type="button"
                      onClick={() => {
                        b.setHora(h.id);
                      }}
                      aria-pressed={selected}
                      className={cx(
                        "rounded-2xl border px-4 py-3 text-center transition-all hover:-translate-y-0.5",
                        selected
                          ? "border-primary bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-md"
                          : "border-border bg-background hover:border-primary/60",
                      )}
                    >
                      <span className="block text-base">{fmtHora(h, fecha)}</span>
                      {ny && (
                        <span
                          className={cx(
                            "block text-[0.7rem]",
                            selected ? "text-primary-foreground/80" : "text-muted-foreground",
                          )}
                        >
                          {ny} NY
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Resumen + pago                                                      */
/* ------------------------------------------------------------------ */

export function Summary({
  b,
  onEdit,
}: {
  b: Booking;
  onEdit?: (s: "datos" | "fecha" | "servicio" | "hora") => void;
}) {
  const svc = getServicio(b.servicio);
  const hr = getHorario(b.hora);
  const metodos = METODOS.filter((m) => m.moneda === b.moneda);

  const filas: { k: "datos" | "fecha" | "servicio" | "hora"; label: string; value: string }[] = [
    { k: "datos", label: "A nombre de", value: `${b.datos.nombre} ${b.datos.apellido}` },
    { k: "fecha", label: "Día", value: b.fecha ? fmtFecha(b.fecha) : "—" },
    { k: "hora", label: "Hora (RD)", value: hr && b.fecha ? fmtHora(hr, b.fecha) : "—" },
    { k: "servicio", label: "Servicio", value: svc ? `${svc.title} · ${svc.duracion}` : "—" },
  ];

  return (
    <div className="space-y-8">
      <dl className="divide-y divide-border rounded-2xl border border-border bg-background">
        {filas.map((f) => (
          <div key={f.k} className="flex items-center justify-between gap-4 px-5 py-3.5">
            <dt className="text-xs uppercase tracking-widest text-muted-foreground">{f.label}</dt>
            <dd className="flex items-center gap-3 text-right text-sm">
              <span className="first-letter:uppercase">{f.value}</span>
              {onEdit && (
                <button
                  type="button"
                  onClick={() => onEdit(f.k)}
                  className="text-xs text-primary underline-offset-4 hover:underline"
                >
                  Cambiar
                </button>
              )}
            </dd>
          </div>
        ))}
      </dl>

      <div>
        <div className="flex items-center justify-between">
          <p className="text-xs uppercase tracking-[0.2em] text-primary">Moneda</p>
          <div className="inline-flex rounded-full border border-border bg-background p-1 text-sm">
            {(["DOP", "USD"] as const).map((mo) => (
              <button
                key={mo}
                type="button"
                onClick={() => b.setMoneda(mo)}
                aria-pressed={b.moneda === mo}
                className={cx(
                  "rounded-full px-4 py-1.5 transition-colors",
                  b.moneda === mo
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {mo === "DOP" ? "RD$ Pesos" : "US$ Dólares"}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-6 text-xs uppercase tracking-[0.2em] text-primary">¿Cómo quieres pagar?</p>
        <div className="mt-3 grid gap-3">
          {metodos.map((mt) => {
            const selected = b.pago === mt.id;
            const Icon = mt.id === "transferencia" ? Landmark : CreditCard;
            return (
              <button
                key={mt.id}
                type="button"
                onClick={() => b.setPago(mt.id)}
                aria-pressed={selected}
                className={cx(
                  "flex items-center gap-4 rounded-2xl border px-5 py-4 text-left transition-all",
                  selected
                    ? "border-primary bg-secondary/70"
                    : "border-border bg-background hover:border-primary/60",
                )}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                  <Icon size={18} />
                </span>
                <span className="flex-1">
                  <span className="flex flex-wrap items-center gap-2 text-foreground">
                    {mt.titulo}
                    {mt.etiqueta && (
                      <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[0.65rem] uppercase tracking-widest text-accent">
                        {mt.etiqueta}
                      </span>
                    )}
                  </span>
                  <span className="mt-0.5 block text-sm text-muted-foreground">{mt.detalle}</span>
                </span>
                <span
                  className={cx(
                    "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border",
                    selected ? "border-primary" : "border-border",
                  )}
                >
                  {selected && <span className="h-2.5 w-2.5 rounded-full bg-primary" />}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-2xl bg-secondary/60 p-5">
        <div className="flex items-baseline justify-between">
          <span className="text-sm text-muted-foreground">Costo estimado</span>
          <span className="font-serif text-3xl text-foreground">
            {svc ? fmtPrecio(svc.precio[b.moneda], b.moneda) : "—"}
          </span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          Precio por sesión (precios de ejemplo en esta maqueta).
        </p>
      </div>

      <PrimaryButton onClick={b.agendar} className="w-full py-4 text-base">
        Agendar y pagar <ArrowRight size={18} />
      </PrimaryButton>
      <p className="-mt-5 text-center text-xs text-muted-foreground">
        Se abrirá WhatsApp con tu reserva y recibirás el enlace de pago para confirmarla.
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Confirmación                                                        */
/* ------------------------------------------------------------------ */

export function Done({ b }: { b: Booking }) {
  const svc = getServicio(b.servicio);
  const hr = getHorario(b.hora);
  return (
    <div className="panel-in mx-auto max-w-xl text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-md">
        <Check size={28} />
      </div>
      <h2 className="mt-8 font-serif text-4xl md:text-5xl">
        ¡Gracias, <span className="italic text-primary">{b.datos.nombre}</span>!
      </h2>
      <p className="mt-6 text-muted-foreground">
        Tu solicitud de <strong className="text-foreground">{svc?.title}</strong> para el{" "}
        <strong className="text-foreground">{b.fecha && fmtFecha(b.fecha)}</strong> a las{" "}
        <strong className="text-foreground">{hr && b.fecha && fmtHora(hr, b.fecha)}</strong> está
        lista.
      </p>
      <p className="mt-4 text-sm text-muted-foreground">
        Se abrió WhatsApp con tu reserva. Wendy te enviará el enlace de pago para confirmar tu cita.
      </p>
    </div>
  );
}
