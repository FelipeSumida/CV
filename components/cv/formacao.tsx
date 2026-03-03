import { CVSection } from "./section"

interface FormacaoItemProps {
  instituicao: string
  curso: string
  inicio: string
  conclusao: string
}

function FormacaoItem({ instituicao, curso, inicio, conclusao }: FormacaoItemProps) {
  return (
    <div className="glass-card group relative flex flex-col gap-2 rounded-lg p-4 transition-all hover:glow-border-subtle">
      <div className="absolute left-0 top-0 h-full w-0.5 rounded-full bg-primary/60 transition-all group-hover:bg-primary" />
      <p className="pl-3 text-sm font-semibold text-foreground">{instituicao}</p>
      <div className="flex flex-col gap-1 pl-3">
        <p className="text-sm text-muted-foreground">{curso}</p>
        <p className="font-mono text-xs text-muted-foreground/70">
          <span className="text-primary/70">{">"}</span> {"In\u00edcio em"} {inicio}
          <br />
          <span className="text-primary/70">{">"}</span> {"Conclus\u00e3o em"} {conclusao}
        </p>
      </div>
    </div>
  )
}

export function Formacao() {
  return (
    <CVSection title={"Forma\u00e7\u00e3o"}>
      <FormacaoItem
        instituicao={"Col\u00e9gio Madre Paula Montalt"}
        curso="Ensino Medio"
        inicio="01/2022"
        conclusao="12/2024"
      />
      <FormacaoItem
        instituicao="FIAP"
        curso={"Cursando Engenharia de Software"}
        inicio="01/2025"
        conclusao="12/2028"
      />
    </CVSection>
  )
}
