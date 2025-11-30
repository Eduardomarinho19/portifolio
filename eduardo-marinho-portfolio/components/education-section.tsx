export function EducationSection() {
  const education = [
    {
      title: "Técnico em Desenvolvimento de Sistemas",
      institution: "ETEC",
      period: "2023 - 2025",
      description:
        "Curso focado em desenvolvimento de software, abordando lógica de programação, banco de dados, programação orientada a objetos e desenvolvimento web e mobile.",
    },
  ]

  const certifications = [
    {
      title: "Conceitos Básicos de Redes",
      issuer: "Cisco Networking Academy",
      year: "2025",
    },
    {
      title: "Introdução a Cibersegurança",
      issuer: "Cisco Networking Academy",
      year: "2025",
    },
  ]

  return (
    <section id="formacao" className="section-spacing container-custom">
      <div className="space-y-16">
        <div>
          <h2 className="heading-lg mb-8">Formação Acadêmica</h2>
          <div className="space-y-4">
            {education.map((edu) => (
              <div key={edu.title} className="border-l-2 border-primary pl-6 py-2">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="heading-md">{edu.title}</h3>
                  <span className="text-sm text-muted-foreground">{edu.period}</span>
                </div>
                <p className="text-muted-foreground mb-2">{edu.institution}</p>
                <p className="text-sm text-muted-foreground">{edu.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="heading-lg mb-8">Certificações</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {certifications.map((cert) => (
              <div key={cert.title} className="bg-card p-6 rounded-lg border border-border">
                <div className="flex gap-3 mb-3">
                  <span className="text-2xl">🏆</span>
                  <div>
                    <h3 className="font-semibold">{cert.title}</h3>
                    <p className="text-sm text-blue-500">{cert.issuer}</p>
                    <p className="text-xs text-muted-foreground mt-1">{cert.year}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
