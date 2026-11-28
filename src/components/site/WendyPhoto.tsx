import heroImg from "@/assets/wendy-hero.jpg";

/**
 * Foto de Wendy en arco, con círculos lila detrás ("luz") y su firma debajo.
 * La foto se recorta a la proporción `ratio` (4:5 por defecto, anclada arriba). El arco usa
 * radios en %: radio vertical = mitad del ancho, expresado como % del alto (40% en 4:5),
 * así mantiene la forma en cualquier tamaño.
 */
export function WendyPhoto({
  alt,
  src = heroImg,
  ratio = [4, 5],
  objectPosition = "top",
}: {
  alt: string;
  src?: string;
  ratio?: [number, number];
  objectPosition?: string;
}) {
  const [w, h] = ratio;
  const arco = `${(50 * w) / h}%`;

  return (
    <figure className="relative mx-auto max-w-md">
      <div className="absolute -right-6 -top-6 h-36 w-36 rounded-full bg-primary/15 md:h-44 md:w-44" />
      <div className="absolute -left-5 bottom-16 h-20 w-20 rounded-full bg-accent/25 md:h-24 md:w-24" />

      <div
        className="relative overflow-hidden"
        style={{ borderRadius: `50% 50% 1.75rem 1.75rem / ${arco} ${arco} 1.75rem 1.75rem` }}
      >
        <img
          src={src}
          alt={alt}
          width={1024}
          height={Math.round((1024 * h) / w)}
          style={{ aspectRatio: `${w} / ${h}`, objectPosition }}
          className="block h-auto w-full object-cover"
        />
      </div>

      <figcaption className="relative mt-5 text-center font-serif text-2xl italic text-primary">
        Wendy Padilla <span className="not-italic text-lg">❤️</span>
        <span className="mt-1 block font-sans text-[0.65rem] not-italic uppercase tracking-[0.28em] text-muted-foreground">
          Kaizen · <span lang="ja">改善</span>
        </span>
      </figcaption>
    </figure>
  );
}
