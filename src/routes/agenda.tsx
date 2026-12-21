import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { useReveal } from "@/components/site/Reveal";
import { useBooking } from "@/components/agenda/useBooking";
import { StartCTA } from "@/components/agenda/Steps";
import { VariantChat, VariantPanel, VariantPasos } from "@/components/agenda/Variants";

const ESTILOS = [
  { id: "pasos", label: "A · Pasos guiados" },
  { id: "panel", label: "B · Panel con resumen" },
  { id: "chat", label: "C · Conversación" },
] as const;

const searchSchema = z.object({
  // Un valor inválido en la URL (p. ej. ?servicio=xyz) se ignora en vez de romper la página.
  servicio: z.enum(["conocete", "amate", "mejorate"]).optional().catch(undefined),
  // MAQUETA: permite comparar las tres opciones de diseño. Quitar al elegir una.
  estilo: z.enum(["pasos", "panel", "chat"]).optional().catch(undefined),
});

export const Route = createFileRoute("/agenda")({
  validateSearch: (s) => searchSchema.parse(s),
  head: () => ({
    meta: [
      { title: "Agenda tu acompañamiento — Wendy Padilla" },
      {
        name: "description",
        content:
          "Reserva tu sesión online con Wendy Padilla: elige día, servicio y hora, y paga en RD$ o US$.",
      },
      { property: "og:title", content: "Agenda tu acompañamiento — Wendy Padilla" },
      {
        property: "og:description",
        content: "Elige día, servicio y hora para tu sesión de acompañamiento online.",
      },
    ],
  }),
  component: AgendaPage,
});

function AgendaPage() {
  useReveal();
  const { servicio, estilo = "pasos" } = Route.useSearch();
  const b = useBooking(servicio);

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <EstiloSwitcher actual={estilo} />

        {b.step === "inicio" ? (
          <StartCTA onStart={() => b.go("datos")} />
        ) : (
          <div id="agenda-flow">
            {estilo === "pasos" && <VariantPasos b={b} />}
            {estilo === "panel" && <VariantPanel b={b} />}
            {estilo === "chat" && <VariantChat b={b} />}
          </div>
        )}
      </div>
    </section>
  );
}

/** MAQUETA: selector para comparar las opciones. Se elimina al elegir una. */
function EstiloSwitcher({ actual }: { actual: string }) {
  return (
    <div className="mx-auto mb-12 flex max-w-fit flex-wrap items-center justify-center gap-1 rounded-full border border-dashed border-primary/40 bg-background/80 p-1 text-xs">
      <span className="px-3 uppercase tracking-widest text-muted-foreground">Maqueta</span>
      {ESTILOS.map((e) => (
        <Link
          key={e.id}
          to="/agenda"
          search={{ estilo: e.id }}
          className={
            "rounded-full px-3 py-1.5 transition-colors " +
            (actual === e.id
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground")
          }
        >
          {e.label}
        </Link>
      ))}
    </div>
  );
}
