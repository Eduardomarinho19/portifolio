export function SkillsSection() {
  const skills = [
    { name: "HTML5", icon: "🔤" },
    { name: "CSS3", icon: "🎨" },
    { name: "JavaScript", icon: "⚡" },
    { name: "TypeScript", icon: "📘" },
    { name: "React", icon: "⚛️" },
    { name: "Next.js", icon: "▲" },
    { name: "Node.js", icon: "🟢" },
    { name: "Firebase", icon: "🔥" },
    { name: "Python", icon: "🐍" },
    { name: "PHP", icon: "🐘" },
    { name: "MySQL", icon: "🗄️" },
  ]

  return (
    <section id="habilidades" className="section-spacing container-custom">
      <h2 className="heading-lg text-center mb-12">Habilidades</h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="flex flex-col items-center gap-3 p-4 rounded-lg hover:bg-secondary transition-colors"
          >
            <span className="text-4xl">{skill.icon}</span>
            <p className="text-sm font-medium text-center">{skill.name}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
