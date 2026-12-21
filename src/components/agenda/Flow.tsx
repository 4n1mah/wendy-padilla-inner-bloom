import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { STEPS } from "@/lib/booking";
import {
  BackButton,
  BookingCalendar,
  DatosForm,
  Done,
  PrimaryButton,
  ServicePicker,
  Summary,
  TimePicker,
} from "./Steps";
import type { Booking } from "./useBooking";

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

const TITULOS = {
  datos: { titulo: "Cuéntanos sobre ti", ayuda: "Solo lo necesario para confirmar tu cita." },
  fecha: { titulo: "¿Qué día te queda mejor?", ayuda: "Elige una fecha disponible." },
  servicio: { titulo: "¿Qué acompañamiento buscas?", ayuda: "Elige el servicio para tu sesión." },
  hora: { titulo: "¿A qué hora?", ayuda: "Por ahora todos los horarios están disponibles." },
  resumen: { titulo: "Revisa tu reserva", ayuda: "Confirma los detalles y elige cómo pagar." },
} as const;

/** Proceso de reserva por pasos: cada sección se muestra completa y se avanza con "Siguiente". */
export function BookingFlow({ b }: { b: Booking }) {
  const ref = useRef<HTMLDivElement>(null);

  // Al cambiar de paso, sube hasta el inicio de la tarjeta solo si quedó fuera de la vista.
  useEffect(() => {
    const el = ref.current;
    if (el && el.getBoundingClientRect().top < 0)
      el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [b.step]);

  if (b.step === "listo") return <Done b={b} />;
  if (b.step === "inicio") return null;

  const t = TITULOS[b.step];
  const progress = (b.stepIndex + 1) / STEPS.length;
  const listo = {
    fecha: b.completos.fecha,
    servicio: b.completos.servicio,
    hora: b.completos.hora,
  };

  return (
    <div ref={ref} className="mx-auto max-w-2xl scroll-mt-28">
      <div className="mb-8">
        <div className="flex justify-between text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">
          {STEPS.map((s, i) => (
            <span
              key={s.id}
              className={cx(
                i <= b.stepIndex && "text-primary",
                i === b.stepIndex ? "inline" : "hidden sm:inline",
              )}
            >
              {s.label}
            </span>
          ))}
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-secondary">
          <div
            className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-[width] duration-500"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
      </div>

      <div className="rounded-3xl border border-border bg-card p-6 shadow-sm md:p-10">
        <div className="mb-6 flex items-center justify-between">
          <BackButton onClick={b.back} />
          <span className="text-xs uppercase tracking-widest text-muted-foreground">
            Paso {b.stepIndex + 1} de {STEPS.length}
          </span>
        </div>

        <div key={b.step} className="panel-in">
          <div className="mb-6">
            <h2 className="font-serif text-3xl leading-tight md:text-4xl">{t.titulo}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{t.ayuda}</p>
          </div>

          {b.step === "datos" && <DatosForm b={b} onNext={b.next} />}
          {b.step === "fecha" && <BookingCalendar b={b} />}
          {b.step === "servicio" && <ServicePicker b={b} />}
          {b.step === "hora" && <TimePicker b={b} />}
          {b.step === "resumen" && <Summary b={b} onEdit={(s) => b.go(s)} />}

          {(b.step === "fecha" || b.step === "servicio" || b.step === "hora") && (
            <div className="mt-8 flex flex-col-reverse items-center justify-end gap-3 sm:flex-row sm:gap-4">
              {!listo[b.step] && (
                <span className="text-xs text-muted-foreground">
                  {b.step === "fecha"
                    ? "Elige un día"
                    : b.step === "servicio"
                      ? "Elige un servicio"
                      : "Elige una hora"}{" "}
                  para continuar
                </span>
              )}
              <PrimaryButton
                onClick={b.next}
                disabled={!listo[b.step]}
                className="w-full sm:w-auto"
              >
                Siguiente <ArrowRight size={16} />
              </PrimaryButton>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
