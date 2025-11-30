export function Hero() {
  return (
    <section
      id="inicio"
      className="section-spacing container-custom flex flex-col items-center justify-center min-h-[60vh] gap-8"
    >
      <div className="text-center space-y-4">
        <h1 className="heading-xl text-balance">Eduardo Marinho</h1>
        <p className="text-lg md:text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
          Transformando ideias em experiências digitais.
        </p>
      </div>

      <a
        href="#projetos"
        className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full hover:opacity-90 transition-opacity"
      >
        Ver Meus Projetos
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </a>
    </section>
  )
}
