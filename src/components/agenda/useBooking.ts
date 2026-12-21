import { useState } from "react";
import {
  CAMPOS,
  STEPS,
  getServicio,
  monedaPorPais,
  mensajeWhatsApp,
  type Datos,
  type Moneda,
  type Slug,
  type Step,
} from "@/lib/booking";
import { waLink } from "@/lib/site";

export function useBooking(initialServicio?: Slug) {
  const [step, setStep] = useState<Step>("inicio");
  const [datos, setDatos] = useState<Datos>({
    nombre: "",
    apellido: "",
    pais: "",
    telefono: "",
    email: "",
  });
  const [servicio, setServicio] = useState<Slug | null>(initialServicio ?? null);
  const [fecha, setFecha] = useState<Date | null>(null);
  const [hora, setHora] = useState<string | null>(null);
  const [monedaManual, setMonedaManual] = useState<Moneda | null>(null);

  // El plan se preselecciona según el país; la persona puede elegir el otro.
  const moneda = monedaManual ?? monedaPorPais(datos.pais);

  const stepIndex = STEPS.findIndex((s) => s.id === step);

  const errorCampo = (i: number) => {
    const c = CAMPOS[i];
    const r = c.schema.safeParse(datos[c.key]);
    return r.success ? null : (r.error.issues[0]?.message ?? "Revisa este dato");
  };

  const completos = {
    datos: CAMPOS.every((_, i) => errorCampo(i) === null),
    servicio: !!servicio,
    fecha: !!fecha && !!hora,
  };

  const go = (s: Step) => setStep(s);

  const next = () => {
    const i = STEPS.findIndex((s) => s.id === step);
    go(i < 0 ? "datos" : (STEPS[i + 1]?.id ?? "resumen"));
  };

  const back = () => {
    const i = STEPS.findIndex((s) => s.id === step);
    go(i <= 0 ? "inicio" : STEPS[i - 1].id);
  };

  const reserva = { datos, fecha, servicio, hora, moneda };
  const enlacePago = getServicio(servicio)?.enlacePago[moneda] ?? "";

  /** Abre el enlace de pago del plan elegido o, si aún no existe, WhatsApp con la reserva. */
  const agendar = () => {
    const destino = enlacePago || waLink(mensajeWhatsApp(reserva));
    window.open(destino, "_blank", "noreferrer");
    go("listo");
  };

  return {
    step,
    stepIndex,
    go,
    next,
    back,
    errorCampo,
    datos,
    setDato: (k: keyof Datos, v: string) => setDatos((d) => ({ ...d, [k]: v })),
    servicio,
    setServicio,
    fecha,
    setFecha: (d: Date) => {
      setFecha(d);
      setHora(null);
    },
    hora,
    setHora,
    moneda,
    setMoneda: setMonedaManual,
    completos,
    reserva,
    enlacePago,
    agendar,
  };
}

export type Booking = ReturnType<typeof useBooking>;
