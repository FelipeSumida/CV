import { CVSection } from "./section"

interface CursoItemProps {
  titulo: string
  plataforma: string
  descricao?: string
}

function CursoItem({ titulo, plataforma, descricao }: CursoItemProps) {
  return (
    <div className="glass-card group relative flex flex-col gap-2 rounded-lg p-4 transition-all hover:glow-border-subtle">
      <div className="absolute left-0 top-0 h-full w-0.5 rounded-full bg-primary/60 transition-all group-hover:bg-primary" />
      <div className="flex items-center gap-2 pl-3">
        <p className="text-sm font-semibold text-foreground">
          {titulo}
        </p>
        <span className="font-mono text-xs text-primary/70">@</span>
        <span className="font-mono text-xs text-primary">{plataforma}</span>
      </div>
      {descricao && (
        <p className="pl-3 text-sm text-muted-foreground">{descricao}</p>
      )}
    </div>
  )
}

export function Experiencias() {
  return (
    <CVSection title={"Experi\u00eancias e Cursos"}>
      <CursoItem
        titulo={"Design Thinking - Processo de Inova\u00e7\u00e3o"}
        plataforma="Nano Course - Fiap"
        descricao={"Curso completo de Design Thinking."}
      />
      <CursoItem
        titulo="Formação Social e Sustentabilidade"
        plataforma="Nano Course - Fiap"
        descricao={"Formação completa sobre responsabilidade social e sustentabilidade."}
      />
      <CursoItem
        titulo="Resolvendo Problemas com Matemática"
        plataforma="Nano Course - Fiap"
        descricao={"Curso completo sobre resolução de problemas com base em fundamentos matemáticos."}
      />
      <CursoItem
        titulo="iOS"
        plataforma="Nano Course - Fiap"
        descricao={"Curso completo sobre desenvolvimento iOS."}
      />
      <CursoItem
        titulo="Banco de Dados Oracle"
        plataforma="Nano Course - Fiap"
        descricao={"Estou finalizando este curso de Banco de Dados Oracle."}
      />
    </CVSection>
  )
}
