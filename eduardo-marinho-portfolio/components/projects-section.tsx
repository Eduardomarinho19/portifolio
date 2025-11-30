export function ProjectsSection() {
  const projects = [
    {
      title: "Simpliza - TCC",
      description:
        "Projeto de conclusão de curso com funcionalidades de cadastro de ganhos e gastos, histórico financeiro mensal, gráficos comparativos e cálculo simplificado do DAS. Tecnologias utilizadas: React Native, Expo, JavaScript, Android e EAS Build.",
      image: "/images/captura-20de-20tela-202025-11-29-20222755.png",
      link: "https://github.com/Eduardomarinho19",
    },
  ]

  return (
    <section id="projetos" className="section-spacing container-custom">
      <h2 className="heading-lg text-center mb-12">Meus Projetos</h2>

      <div className="grid gap-8">
        {projects.map((project) => (
          <div
            key={project.title}
            className="bg-card rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex justify-center items-center bg-secondary py-8 px-6">
              <img
                src={project.image || "/placeholder.svg"}
                alt={project.title}
                className="max-w-sm w-full h-auto object-contain"
              />
            </div>
            <div className="p-6">
              <h3 className="heading-md mb-2">{project.title}</h3>
              <p className="text-muted-foreground mb-4">{project.description}</p>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary hover:underline"
              >
                Ver no GitHub
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.658 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                  />
                </svg>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
