import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ShoppingCart } from "lucide-react";
import { WendyPhoto } from "@/components/site/WendyPhoto";
import bookImg from "@/assets/wendy-book.jpg";
import { services } from "@/lib/services";
import { LIBRO_URL } from "@/lib/site";
import { useReveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Wendy Padilla — Desarrollo Personal a través del Ser" },
      {
        name: "description",
        content:
          "Psicóloga, autora y facilitadora. Acompañamiento en autoconocimiento, autoestima y mentoría Kaizen para vivir con presencia y propósito.",
      },
      {
        property: "og:title",
        content: "Wendy Padilla — Desarrollo Personal a través del Ser",
      },
      {
        property: "og:description",
        content:
          "Acompañamiento psicológico y mentoría Kaizen. Conócete, ámate, mejórate.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  useReveal();

  return (
    <>
      {/* HERO */}
      <section className="pt-8 md:pt-16">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 pb-20 md:grid-cols-[1.1fr_0.9fr] md:items-center md:pb-28">

          {/* TEXTO */}
          <div className="reveal">
            <p className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-muted-foreground">
              <span className="h-px w-8 bg-primary" />
              Psicóloga · Autora · Facilitadora
            </p>

            <h1 className="font-serif text-5xl leading-[1.05] tracking-tight md:text-7xl">
              <span className="italic text-primary">Habitarte</span>{" "}
              <span aria-hidden="true" className="align-middle text-3xl md:text-4xl">
                ❤️
              </span>
            </h1>

            <p className="mt-5 max-w-md font-serif text-2xl italic leading-snug text-foreground/85 md:text-3xl">
              Trabajar en ti mientras atraviesas tu propia vida.
            </p>

            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
              <strong className="font-medium text-foreground">HABITARTE</strong> es aprender a
              permanecer contigo, especialmente en las etapas difíciles.
            </p>

            <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground text-justify">
              No siempre puedes cambiar lo que estás viviendo, pero sí puedes trabajar en ti
              mientras lo atraviesas: cuidarte, fortalecerte, sanar y seguir construyéndote sin
              abandonarte en el proceso.
            </p>

            <div className="mt-8 max-w-md">
              <p className="font-serif text-3xl italic text-primary">
                Habitarte{" "}
                <span aria-hidden="true" className="not-italic text-2xl">
                  ❤️
                </span>
              </p>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground text-justify">
                La idea central de HABITARTE es ayudarte a dejar de abandonarte y empezar a
                construir una vida más coherente contigo misma, teniendo en cuenta tu historia, tus
                circunstancias y el momento de vida que estás atravesando.
              </p>
            </div>

            <blockquote className="mt-8 border-l-2 border-accent pl-5 font-serif text-lg italic text-foreground/80">
              Siempre se puede ser y estar mejor.

              <span className="mt-1 block text-xs not-italic tracking-widest text-muted-foreground">
                — KAIZEN ❤️
              </span>
            </blockquote>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/habitarte"
                viewTransition
                className="rounded-full bg-primary px-7 py-3.5 text-sm text-primary-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                Conoce Habitarte
              </Link>

              <Link
                to="/servicios"
                className="rounded-full border border-border px-7 py-3.5 text-sm text-foreground transition-colors hover:bg-secondary"
              >
                Conocer servicios
              </Link>
            </div>
          </div>

          {/* IMAGEN HERO */}
          <div className="reveal">
            <WendyPhoto alt="Retrato de Wendy Padilla" />
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="border-t border-border/60 bg-secondary/40 py-20 md:py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <div className="reveal">
            <p className="text-xs uppercase tracking-[0.25em] text-primary">
              Sobre mí
            </p>

            <h2 className="mt-4 font-serif text-3xl leading-tight md:text-4xl">
              No tienes que esperar a estar rota para empezar a{" "}
              <span className="italic text-primary">habitarte</span>. ❤️
            </h2>

            <p className="mx-auto mt-6 max-w-2xl font-serif text-xl italic leading-snug text-foreground/85 md:text-2xl">
              Te acompaño a conocerte, amarte y mejorarte para que construyas la vida que
              mereces.
            </p>

            <p className="mt-6 text-xs uppercase tracking-[0.25em] text-primary">
              Desarrollo personal a través del ser
            </p>

            <Link
              to="/sobre-mi"
              viewTransition
              className="group mt-10 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm text-primary-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              Conocer más sobre mí
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICIOS PREVIEW */}
      <section className="py-24 md:py-28">
        <div className="mx-auto max-w-8xl px-8">
          <div className="reveal mx-auto max-w-8xl text-center">
            <p className="text-xs uppercase tracking-[1em] text-primary">
              Mi Método
            </p>

            <h2 className="mt-2 text-center font-serif text-1xl leading-tight md:text-2xl">
              <span className="italic">KAIZEN ❤️</span>
            </h2>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {services.map((s) => (
              <article
                key={s.slug}
                className="reveal group flex flex-col rounded-3xl border border-border bg-card p-8 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-serif text-4xl italic text-primary/70">
                    {s.n}
                  </span>

                  <span className="h-px w-10 bg-border transition-all group-hover:w-16 group-hover:bg-primary/60" />
                </div>

                <h3 className="mt-6 font-serif text-3xl">
                  {s.title}
                </h3>

                <p className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">
                  {s.subtitle}
                </p>

                <p className="mt-5 font-serif italic leading-snug text-foreground/80">
                  "{s.tagline}"
                </p>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {s.brief}
                </p>
              </article>
            ))}
          </div>

          <div className="reveal mt-12 text-center">
            <Link
              to="/servicios"
              viewTransition
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm text-primary-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              Conocer servicios
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* LIBRO PREVIEW: fondo lila del sitio, título con la letra dorada de la portada */}
      <section className="border-t border-border/60 bg-secondary/40 py-20 md:py-24">
        <div className="mx-auto grid max-w-5xl items-center gap-14 px-6 md:grid-cols-2 md:gap-16">

          {/* Foto del libro, con círculos lila detrás como en la foto de inicio */}
          <div className="reveal">
            <Link
              to="/libro"
              viewTransition
              aria-label="Conocer el libro"
              className="group relative mx-auto block max-w-sm"
            >
              <span
                aria-hidden="true"
                className="absolute -left-6 -top-6 h-32 w-32 rounded-full bg-primary/15 md:h-40 md:w-40"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-5 -right-5 h-20 w-20 rounded-full bg-accent/25 md:h-24 md:w-24"
              />
              <img
                src={bookImg}
                alt="Libro Cuando me amé de verdad, de Wendy Padilla"
                loading="lazy"
                className="relative w-full -rotate-2 rounded-[28px] object-cover shadow-[0_30px_60px_-28px] shadow-primary/50 ring-1 ring-white/70 transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-0"
              />
            </Link>
          </div>

          {/* Texto */}
          <div className="reveal">
            <p className="flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-primary">
              <span className="h-px w-8 bg-primary" />
              Mi libro
            </p>

            <h2 className="mt-5 font-script text-gold-gradient text-[56px] leading-[0.98] md:text-[72px]">
              Cuando me
              <br />
              amé de verdad
            </h2>

            <p className="mt-5 font-serif text-2xl italic leading-snug text-foreground/85">
              Cómo dejar de abandonarte y empezar a habitarte.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/libro"
                viewTransition
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm text-primary-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                Conocer el libro
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href={LIBRO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-7 py-3.5 text-sm text-foreground transition-colors hover:border-primary/40 hover:text-primary"
              >
                <ShoppingCart size={15} /> Comprar en Amazon
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-24 md:py-28">
        <div className="reveal mx-auto max-w-2xl px-6 text-center">

          <h2 className="font-serif text-4xl leading-tight md:text-5xl">
            Empecemos <span className="italic">el camino</span>
          </h2>

          <p className="mt-5 text-muted-foreground">
            Reserva tu primer acompañamiento o escríbeme para conversar sobre
            el proceso que hoy necesitas.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/agenda"
              className="rounded-full bg-primary px-7 py-3.5 text-sm text-primary-foreground transition-opacity hover:opacity-90"
            >
              Agendar acompañamiento
            </Link>

            <Link
              to="/contacto"
              className="rounded-full border border-border px-7 py-3.5 text-sm transition-colors hover:bg-secondary"
            >
              Escribirme
            </Link>
          </div>

        </div>
      </section>
    </>
  );
}