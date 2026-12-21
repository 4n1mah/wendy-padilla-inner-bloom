import { z } from "zod";
import { services, type Service } from "@/lib/services";

/* ------------------------------------------------------------------ */
/* Tipos                                                               */
/* ------------------------------------------------------------------ */

export type Pais = "DO" | "US" | "OTRO";
export type Moneda = "DOP" | "USD";
export type Slug = Service["slug"];

export type Datos = {
  nombre: string;
  apellido: string;
  pais: Pais | "";
  telefono: string;
  email: string;
};

export type Step = "inicio" | "datos" | "servicio" | "fecha" | "resumen" | "listo";

export const STEPS: { id: Exclude<Step, "inicio" | "listo">; label: string }[] = [
  { id: "datos", label: "Tus datos" },
  { id: "servicio", label: "Servicio" },
  { id: "fecha", label: "Fecha y hora" },
  { id: "resumen", label: "Resumen y pago" },
];

/* ------------------------------------------------------------------ */
/* Campos del formulario de datos                                      */
/* ------------------------------------------------------------------ */

export type Campo = {
  key: keyof Datos;
  label: string;
  ayuda?: string;
  placeholder?: string;
  type?: "text" | "tel" | "email" | "pais";
  autoComplete?: string;
  schema: z.ZodType<string>;
};

export const CAMPOS: Campo[] = [
  {
    key: "nombre",
    label: "Nombre",
    placeholder: "Tu nombre",
    autoComplete: "given-name",
    schema: z.string().trim().min(2, "Escribe tu nombre").max(60),
  },
  {
    key: "apellido",
    label: "Apellido",
    placeholder: "Tu apellido",
    autoComplete: "family-name",
    schema: z.string().trim().min(2, "Escribe tu apellido").max(60),
  },
  {
    key: "pais",
    label: "País",
    type: "pais",
    schema: z.enum(["DO", "US", "OTRO"], { message: "Elige tu país" }),
  },
  {
    key: "telefono",
    label: "Número de teléfono",
    ayuda: "Por aquí te llegará la confirmación de tu cita.",
    placeholder: "+1 809 000 0000",
    type: "tel",
    autoComplete: "tel",
    schema: z
      .string()
      .trim()
      .regex(/^[+()\d\s-]{7,20}$/, "Escribe un número válido"),
  },
  {
    key: "email",
    label: "Correo electrónico",
    placeholder: "tucorreo@ejemplo.com",
    type: "email",
    autoComplete: "email",
    schema: z.string().trim().email("Escribe un correo válido").max(255),
  },
];

export const PAISES: { id: Pais; label: string }[] = [
  { id: "DO", label: "República Dominicana" },
  { id: "US", label: "Estados Unidos" },
  { id: "OTRO", label: "Otro país" },
];

/* ------------------------------------------------------------------ */
/* Horarios (por ahora todos disponibles: aún no hay base de datos)    */
/* ------------------------------------------------------------------ */

export type Horario = { id: string; h: number; m: number };

/** En orden del día. */
export const HORARIOS: Horario[] = [
  { id: "08:00", h: 8, m: 0 },
  { id: "09:30", h: 9, m: 30 },
  { id: "11:00", h: 11, m: 0 },
  { id: "14:00", h: 14, m: 0 },
  { id: "15:30", h: 15, m: 30 },
  { id: "17:00", h: 17, m: 0 },
  { id: "18:30", h: 18, m: 30 },
];

export const getHorario = (id: string | null) => HORARIOS.find((h) => h.id === id);

/** Hora de RD (UTC-4 todo el año) como instante real. */
const toInstant = (fecha: Date, hr: Horario) =>
  new Date(Date.UTC(fecha.getFullYear(), fecha.getMonth(), fecha.getDate(), hr.h + 4, hr.m));

export const fmtHora = (hr: Horario, fecha: Date | null, timeZone = "America/Santo_Domingo") =>
  toInstant(fecha ?? new Date(), hr)
    .toLocaleTimeString("es-DO", { hour: "numeric", minute: "2-digit", timeZone })
    .replace(/\s?a\.\s?m\./, " am")
    .replace(/\s?p\.\s?m\./, " pm");

/** Hora equivalente en Nueva York, solo si es distinta de la de RD. */
export const horaNY = (hr: Horario, fecha: Date) => {
  const rd = fmtHora(hr, fecha);
  const ny = fmtHora(hr, fecha, "America/New_York");
  return ny === rd ? null : ny;
};

/* ------------------------------------------------------------------ */
/* Fechas                                                              */
/* ------------------------------------------------------------------ */

export const MESES = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
];
export const DIAS_CORTOS = ["Lu", "Ma", "Mi", "Ju", "Vi", "Sá", "Do"];

export const fmtFecha = (d: Date, opts: Intl.DateTimeFormatOptions = {}) =>
  d.toLocaleDateString("es-DO", { weekday: "long", day: "numeric", month: "long", ...opts });

/** Desde mañana, sin fines de semana. */
export const diaDisponible = (d: Date, hoy: Date) => {
  if (d <= hoy) return false;
  const day = d.getDay();
  return day !== 0 && day !== 6;
};

/* ------------------------------------------------------------------ */
/* Pagos                                                               */
/* ------------------------------------------------------------------ */

export const monedaPorPais = (p: Pais | "") => (p === "DO" || p === "" ? "DOP" : "USD") as Moneda;

/** Los dos planes de pago que se muestran en el resumen. */
export const PLANES: { moneda: Moneda; titulo: string; detalle: string }[] = [
  {
    moneda: "DOP",
    titulo: "Plan en pesos",
    detalle: "Pago con tarjeta de crédito o débito en RD$.",
  },
  {
    moneda: "USD",
    titulo: "Plan en dólares",
    detalle: "PayPal o tarjeta en US$, desde cualquier país.",
  },
];

export const fmtPrecio = (monto: number, moneda: Moneda) =>
  moneda === "DOP" ? `RD$${monto.toLocaleString("es-DO")}` : `US$${monto.toLocaleString("en-US")}`;

export const getServicio = (slug: Slug | null) => services.find((s) => s.slug === slug);

/* ------------------------------------------------------------------ */
/* Mensaje final                                                       */
/* ------------------------------------------------------------------ */

export type Reserva = {
  datos: Datos;
  fecha: Date | null;
  servicio: Slug | null;
  hora: string | null;
  moneda: Moneda;
};

export const mensajeWhatsApp = (r: Reserva) => {
  const svc = getServicio(r.servicio);
  const hr = getHorario(r.hora);
  if (!svc || !hr || !r.fecha) return "";
  const plan = PLANES.find((p) => p.moneda === r.moneda);
  return [
    `Hola Wendy, quiero agendar mi ${svc.title} (${svc.subtitle}).`,
    `📅 ${fmtFecha(r.fecha, { year: "numeric" })} a las ${fmtHora(hr, r.fecha)} (hora de RD)`,
    `💳 ${plan?.titulo}: ${fmtPrecio(svc.precio[r.moneda], r.moneda)}`,
    `👤 ${r.datos.nombre} ${r.datos.apellido} · ${r.datos.telefono} · ${r.datos.email}`,
  ].join("\n");
};
