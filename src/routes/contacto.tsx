import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarHeart,
  Instagram,
  MessageCircle,
} from "lucide-react";
import { useReveal } from "@/components/site/Reveal";
import { WendyPhoto } from "@/components/site/WendyPhoto";
import { IG_HANDLE, IG_URL, WA_BASE, waLink } from "@/lib/site";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: "Contacto — Wendy Padilla" },
      {
        name: "description",
        content:
          "Escríbeme por WhatsApp o Instagram. Wendy Padilla, psicóloga, autora y facilitadora.",
      },
      { property: "og:title", content: "Contacto — Wendy Padilla" },
      {
        property: "og:description",
        content: "Escríbeme por WhatsApp o Instagram.",
      },
    ],
  }),
  component: Contacto,
});

/* Temas rápidos: cada uno abre WhatsApp con el mensaje ya escrito. */
const TEMAS = [
  {
    label: "Quiero una mentoría",
    msg: "Hola Wendy, me gustaría saber más sobre tus mentorías.",
  },
  {
    label: "Sobre tu libro",
    msg: "Hola Wendy, tengo una pregunta sobre tu libro «Cuando me amé de verdad».",
  },
  {
    label: "Talleres",
    msg: "Hola Wendy, me interesa información sobre tus talleres.",
  },
  {
    label: "Otra consulta",
    msg: "Hola Wendy, quisiera hacerte una consulta.",
  },
] as const;

function Contacto() {
  useReveal();

  return (
    <>
      <section className="pt-8 md:pt-16">
        <div className="mx-auto grid max-w-6xl gap-14 px-6 pb-20 md:grid-cols-[1.1fr_0.9fr] md:items-center md:pb-28">
          {/* Texto y WhatsApp */}
          <div className="reveal">
            <p className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-primary">
              <span className="h-px w-8 bg-primary" />
              Contacto
            </p>
            <h1 className="font-serif text-5xl leading-[1.05] tracking-tight md:text-6xl">
              Empecemos el <span className="italic text-primary">camino</span>
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
              Escríbeme por WhatsApp o Instagram. Con gusto te acompaño a encontrar el proceso que
              hoy necesitas.
            </p>

            {/* Tarjeta de WhatsApp */}
            <div className="mt-10 max-w-lg rounded-3xl border border-border bg-card p-7 shadow-[0_24px_50px_-32px] shadow-primary/40 md:p-8">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <MessageCircle size={22} />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">
                    WhatsApp
                  </p>
                  <p className="font-serif text-2xl leading-tight">809-487-1559</p>
                </div>
              </div>

              <p className="mt-6 text-sm text-muted-foreground">
                Elige un tema y se abrirá WhatsApp con tu mensaje listo:
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {TEMAS.map((t) => (
                  <a
                    key={t.label}
                    href={waLink(t.msg)}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-border bg-background px-4 py-2 text-sm text-foreground/85 transition-colors hover:border-primary/50 hover:bg-secondary hover:text-primary"
                  >
                    {t.label}
                  </a>
                ))}
              </div>

              <a
                href={WA_BASE}
                target="_blank"
                rel="noreferrer"
                className="group mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm text-primary-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <MessageCircle size={16} /> Escríbeme por WhatsApp
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </a>
            </div>

            {/* Instagram */}
            <a
              href={IG_URL}
              target="_blank"
              rel="noreferrer"
              className="group mt-4 flex max-w-lg items-center gap-4 rounded-3xl border border-border px-7 py-5 transition-colors hover:border-primary/40 hover:bg-secondary/60 md:px-8"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent/20 text-primary">
                <Instagram size={22} />
              </span>
              <span className="flex-1">
                <span className="block text-xs uppercase tracking-widest text-muted-foreground">
                  Instagram
                </span>
                <span className="block font-serif text-xl leading-tight">@{IG_HANDLE}</span>
              </span>
              <ArrowUpRight
                size={18}
                className="text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
              />
            </a>
          </div>

          {/* Foto */}
          <div className="reveal">
            <WendyPhoto alt="Wendy Padilla, psicóloga, autora y facilitadora" />
          </div>
        </div>
      </section>

      {/* Atajos */}
      <section className="border-t border-border/60 bg-secondary/40 py-20 md:py-24">
        <div className="mx-auto max-w-4xl px-6">
          <div className="reveal text-center">
            <p className="text-xs uppercase tracking-[0.25em] text-primary">
              ¿Ya sabes lo que buscas?
            </p>
            <h2 className="mt-4 font-serif text-3xl leading-tight md:text-4xl">
              Da el siguiente <span className="italic text-primary">paso</span>
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <Atajo
              to="/agenda"
              icon={<CalendarHeart size={22} />}
              titulo="Agenda tu mentoría"
              texto="Elige el día y la hora que mejor te funcionen."
              cta="Ir a la agenda"
            />
            <Atajo
              to="/libro"
              icon={<BookOpen size={22} />}
              titulo="Cuando me amé de verdad"
              texto="Mi libro, en ebook, Kindle o tapa blanda."
              cta="Adquiere mi libro"
            />
          </div>

          <p className="reveal mt-14 text-center font-serif text-xl italic text-foreground/80">
            Siempre se puede ser y estar mejor.
            <span className="mt-2 block font-sans text-[0.65rem] not-italic uppercase tracking-[0.28em] text-muted-foreground">
              Wendy Padilla · Kaizen
            </span>
          </p>
        </div>
      </section>
    </>
  );
}

function Atajo({
  to,
  icon,
  titulo,
  texto,
  cta,
}: {
  to: "/agenda" | "/libro";
  icon: React.ReactNode;
  titulo: string;
  texto: string;
  cta: string;
}) {
  return (
    <Link
      to={to}
      className="reveal group flex flex-col rounded-3xl border border-border bg-card p-8 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
        {icon}
      </span>
      <h3 className="mt-6 font-serif text-2xl md:text-3xl">{titulo}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{texto}</p>
      <span className="mt-6 inline-flex items-center gap-2 text-sm text-primary">
        {cta}
        <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
