import { CVSection } from "./section"

const habilidades = [
  "Python",
  "JavaScript",
  "React",
  "Node.js",
  "Git / GitHub",
  "HTML / CSS",
]

export function Habilidades() {
  return (
    <CVSection title="Habilidades">
      <div className="flex flex-wrap gap-2">
        {habilidades.map((habilidade) => (
          <span
            key={habilidade}
            className="glass-card rounded-md px-3 py-1.5 font-mono text-xs text-primary transition-all hover:glow-border-subtle hover:text-foreground"
          >
            {habilidade}
          </span>
        ))}
      </div>
    </CVSection>
  )
}
