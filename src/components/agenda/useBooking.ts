import { useState } from "react";
import {
  CAMPOS,
  METODOS,
  STEPS,
  monedaPorPais,
  mensajeWhatsApp,
  type Datos,
  type MetodoPago,
  type Moneda,
  type Slug,
  type Step,
} from "@/lib/booking";
import { waLink } from "@/lib/site";

export function useBooking(initialServicio?: Slug) {
  const [step, setStep] = useState<Step>("inicio");
  const [campo, setCampo] = useState(0);
  const [datos, setDatos] = useState<Datos>({
    nombre: "",
    apellido: "",
    pais: "",
    telefono: "",
    email: "",
  });
  const [fecha, setFecha] = useState<Date | null>(null);
  const [servicio, setServicio] = useState<Slug | null>(initialServicio ?? null);
  const [hora, setHora] = useState<string | null>(null);
  const [monedaManual, setMonedaManual] = useState<Moneda | null>(null);
  const [pagoManual, setPagoManual] = useState<MetodoPago | null>(null);

  const moneda = monedaManual ?? monedaPorPais(datos.pais);
  // Si el método elegido no corresponde a la moneda, se toma el primero de esa moneda.
  const pago =
    pagoManual && METODOS.find((m) => m.id === pagoManual)?.moneda === moneda
      ? pagoManual
      : METODOS.find((m) => m.moneda === moneda)!.id;

  const stepIndex = STEPS.findIndex((s) => s.id === step);

  const errorCampo = (i: number) => {
    const c = CAMPOS[i];
    const r = c.schema.safeParse(datos[c.key]);
    return r.success ? null : (r.error.issues[0]?.message ?? "Revisa este dato");
  };

  /** Pasos a los que se puede saltar (ya completados o el siguiente). */
  const completos = {
    datos: CAMPOS.every((_, i) => errorCampo(i) === null),
    fecha: !!fecha,
    servicio: !!servicio,
    hora: !!hora,
  };

  const go = (s: Step) => setStep(s);

  const next = () => {
    const i = STEPS.findIndex((s) => s.id === step);
    go(i < 0 ? "datos" : (STEPS[i + 1]?.id ?? "resumen"));
  };

  const back = () => {
    if (step === "datos" && campo > 0) return setCampo(campo - 1);
    const i = STEPS.findIndex((s) => s.id === step);
    go(i <= 0 ? "inicio" : STEPS[i - 1].id);
  };

  const reserva = { datos, fecha, servicio, hora, moneda, pago };

  const agendar = () => {
    const msg = mensajeWhatsApp(reserva);
    go("listo");
    if (msg) setTimeout(() => window.open(waLink(msg), "_blank", "noreferrer"), 500);
  };

  return {
    step,
    stepIndex,
    go,
    next,
    back,
    campo,
    setCampo,
    errorCampo,
    datos,
    setDato: (k: keyof Datos, v: string) => setDatos((d) => ({ ...d, [k]: v })),
    fecha,
    setFecha,
    servicio,
    setServicio,
    hora,
    setHora,
    moneda,
    setMoneda: setMonedaManual,
    pago,
    setPago: setPagoManual,
    completos,
    reserva,
    agendar,
  };
}

export type Booking = ReturnType<typeof useBooking>;
