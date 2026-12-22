/**
 * Placeholder temporal del Inicio (/).
 * En el siguiente paso se reemplaza por el hero, vista previa del gauge y CTAs
 * definidos en el diseño de Quantia.
 */
export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center gap-4 px-6 text-center">
      <span className="rounded-full bg-brand-soft px-4 py-1 text-sm font-semibold text-brand">
        Quantia · Equipo 32
      </span>
      <h1 className="text-4xl font-bold tracking-tight text-ink">
        Entiende tu dinero. Mejora tu salud financiera.
      </h1>
      <p className="max-w-xl text-base text-ink-muted">
        Base del frontend lista: Next.js + TypeScript + Tailwind + Redux Toolkit / RTK Query.
        Aquí se construirá el Inicio del MVP.
      </p>
    </main>
  );
}
