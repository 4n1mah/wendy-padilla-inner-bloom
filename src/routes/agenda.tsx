import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { useReveal } from "@/components/site/Reveal";
import { useBooking } from "@/components/agenda/useBooking";
import { StartCTA } from "@/components/agenda/Steps";
import { BookingFlow } from "@/components/agenda/Flow";

const searchSchema = z.object({
  // Un valor inválido en la URL (p. ej. ?servicio=xyz) se ignora en vez de romper la página.
  servicio: z.enum(["conocete", "amate", "mejorate"]).optional().catch(undefined),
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
  const { servicio } = Route.useSearch();
  const b = useBooking(servicio);
  const [leaving, setLeaving] = useState(false);

  // Transición suave: el inicio se desvanece y luego aparece el formulario.
  const start = () => {
    setLeaving(true);
    setTimeout(() => {
      setLeaving(false);
      b.go("datos");
    }, 280);
  };

  return (
    // Se oculta un instante hasta recuperar el progreso guardado, para no ver el inicio parpadear.
    <section
      className={`py-16 transition-opacity duration-300 md:py-24 ${b.cargado ? "" : "opacity-0"}`}
    >
      <div className="mx-auto max-w-5xl px-6">
        {b.step === "inicio" ? (
          <StartCTA onStart={start} leaving={leaving} />
        ) : (
          <div id="agenda-flow">
            <BookingFlow b={b} />
          </div>
        )}
      </div>
    </section>
  );
}
