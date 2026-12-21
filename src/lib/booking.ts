import { z } from "zod";
import { services, type Service } from "@/lib/services";

/* ------------------------------------------------------------------ */
/* Tipos                                                               */
/* ------------------------------------------------------------------ */

export type Pais = "DO" | "US" | "OTRO";
export type Moneda = "DOP" | "USD";
export type MetodoPago = "tarjeta_dop" | "transferencia" | "paypal";
export type Slug = Service["slug"];

export type Datos = {
  nombre: string;
  apellido: string;
  pais: Pais | "";
  telefono: string;
  email: string;
};

export type Step = "inicio" | "datos" | "fecha" | "servicio" | "hora" | "resumen" | "listo";

export const STEPS: { id: Exclude<Step, "inicio" | "listo">; label: string }[] = [
  { id: "datos", label: "Tus datos" },
  { id: "fecha", label: "Fecha" },
  { id: "servicio", label: "Servicio" },
  { id: "hora", label: "Hora" },
  { id: "resumen", label: "Resumen" },
];

/* ------------------------------------------------------------------ */
/* Preguntas del formulario progresivo                                 */
/* ------------------------------------------------------------------ */

export type Campo = {
  key: keyof Datos;
  pregunta: string;
  ayuda?: string;
  placeholder?: string;
  type?: "text" | "tel" | "email" | "pais";
  autoComplete?: string;
  schema: z.ZodType<string>;
};

export const CAMPOS: Campo[] = [
  {
    key: "nombre",
    pregunta: "¿Cuál es tu nombre?",
    placeholder: "Tu nombre",
    autoComplete: "given-name",
    schema: z.string().trim().min(2, "Escribe tu nombre").max(60),
  },
  {
    key: "apellido",
    pregunta: "¿Y tu apellido?",
    placeholder: "Tu apellido",
    autoComplete: "family-name",
    schema: z.string().trim().min(2, "Escribe tu apellido").max(60),
  },
  {
    key: "pais",
    pregunta: "¿Desde dónde te conectas?",
    ayuda: "Así te mostramos el precio en tu moneda.",
    type: "pais",
    schema: z.enum(["DO", "US", "OTRO"], { message: "Elige una opción" }),
  },
  {
    key: "telefono",
    pregunta: "¿A qué número de WhatsApp te escribimos?",
    ayuda: "Por ahí te llegará la confirmación de tu cita.",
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
    pregunta: "¿Y tu correo electrónico?",
    placeholder: "tucorreo@ejemplo.com",
    type: "email",
    autoComplete: "email",
    schema: z.string().trim().email("Escribe un correo válido").max(255),
  },
];

export const PAISES: { id: Pais; label: string; hint: string }[] = [
  { id: "DO", label: "República Dominicana", hint: "Pagas en RD$" },
  { id: "US", label: "Estados Unidos", hint: "Pagas en US$" },
  { id: "OTRO", label: "Otro país", hint: "Pagas en US$" },
];

/* ------------------------------------------------------------------ */
/* Horarios (por ahora todos disponibles: aún no hay base de datos)    */
/* ------------------------------------------------------------------ */

export type Horario = { id: string; h: number; m: number };

export const HORARIOS: { grupo: string; horas: Horario[] }[] = [
  {
    grupo: "Mañana",
    horas: [
      { id: "08:00", h: 8, m: 0 },
      { id: "09:30", h: 9, m: 30 },
      { id: "11:00", h: 11, m: 0 },
    ],
  },
  {
    grupo: "Tarde",
    horas: [
      { id: "14:00", h: 14, m: 0 },
      { id: "15:30", h: 15, m: 30 },
      { id: "17:00", h: 17, m: 0 },
    ],
  },
  {
    grupo: "Noche",
    horas: [{ id: "18:30", h: 18, m: 30 }],
  },
];

const ALL_HORAS = HORARIOS.flatMap((g) => g.horas);
export const getHorario = (id: string | null) => ALL_HORAS.find((h) => h.id === id);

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

/** Primera letra en mayúscula ("lunes, 21…" → "Lunes, 21…"). */
export const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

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

export const METODOS: {
  id: MetodoPago;
  moneda: Moneda;
  titulo: string;
  detalle: string;
  etiqueta?: string;
}[] = [
  {
    id: "tarjeta_dop",
    moneda: "DOP",
    titulo: "Tarjeta de crédito o débito",
    detalle: "Link de pago seguro en pesos dominicanos.",
    etiqueta: "Recomendado",
  },
  {
    id: "transferencia",
    moneda: "DOP",
    titulo: "Transferencia bancaria",
    detalle: "Te enviamos los datos de la cuenta por WhatsApp.",
  },
  {
    id: "paypal",
    moneda: "USD",
    titulo: "PayPal o tarjeta",
    detalle: "Pago seguro en dólares, desde cualquier país.",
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
  pago: MetodoPago | null;
};

export const mensajeWhatsApp = (r: Reserva) => {
  const svc = getServicio(r.servicio);
  const hr = getHorario(r.hora);
  if (!svc || !hr || !r.fecha) return "";
  const metodo = METODOS.find((m) => m.id === r.pago);
  return [
    `Hola Wendy, quiero agendar mi ${svc.title} (${svc.subtitle}).`,
    `📅 ${fmtFecha(r.fecha, { year: "numeric" })} a las ${fmtHora(hr, r.fecha)} (hora de RD)`,
    `💳 Pago: ${metodo?.titulo ?? "por definir"} · ${fmtPrecio(svc.precio[r.moneda], r.moneda)}`,
    `👤 ${r.datos.nombre} ${r.datos.apellido} · ${r.datos.telefono} · ${r.datos.email}`,
  ].join("\n");
};
