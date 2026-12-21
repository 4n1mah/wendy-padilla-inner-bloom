import { useEffect, useState } from "react";
import {
  CAMPOS,
  STEPS,
  diaDisponible,
  getServicio,
  monedaPorPais,
  mensajeWhatsApp,
  type Datos,
  type Moneda,
  type Slug,
  type Step,
} from "@/lib/booking";
import { waLink } from "@/lib/site";

// El progreso se guarda en esta pestaña para que no se pierda al refrescar.
// sessionStorage se borra al cerrar la pestaña, así los datos no quedan en el equipo.
const STORAGE_KEY = "wp-agenda";
const PASOS_GUARDABLES: Step[] = ["datos", "servicio", "fecha", "resumen"];

type Guardado = {
  step: Step;
  datos: Datos;
  servicio: Slug | null;
  fecha: string | null; // AAAA-MM-DD
  hora: string | null;
  monedaManual: Moneda | null;
};

const fechaATexto = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

function leerGuardado(): Guardado | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Guardado) : null;
  } catch {
    return null;
  }
}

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
  const [cargado, setCargado] = useState(false);

  // Recupera el progreso al entrar (después de montar, para no romper el render del servidor).
  useEffect(() => {
    const g = leerGuardado();
    if (g && PASOS_GUARDABLES.includes(g.step)) {
      const hoy = new Date();
      hoy.setHours(0, 0, 0, 0);
      const [y, m, d] = (g.fecha ?? "").split("-").map(Number);
      const f = g.fecha ? new Date(y, m - 1, d) : null;
      const fechaValida = f && !isNaN(f.getTime()) && diaDisponible(f, hoy) ? f : null;
      setDatos((prev) => ({ ...prev, ...g.datos }));
      setServicio(g.servicio ?? initialServicio ?? null);
      setFecha(fechaValida);
      setHora(fechaValida ? g.hora : null);
      setMonedaManual(g.monedaManual);
      // Si la fecha guardada ya pasó, vuelve al paso de fecha.
      setStep(!fechaValida && g.step === "resumen" ? "fecha" : g.step);
    }
    setCargado(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!cargado) return;
    try {
      if (PASOS_GUARDABLES.includes(step)) {
        const g: Guardado = {
          step,
          datos,
          servicio,
          fecha: fecha ? fechaATexto(fecha) : null,
          hora,
          monedaManual,
        };
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(g));
      } else {
        sessionStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      /* almacenamiento no disponible: se sigue sin guardar */
    }
  }, [cargado, step, datos, servicio, fecha, hora, monedaManual]);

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
    cargado,
  };
}

export type Booking = ReturnType<typeof useBooking>;
