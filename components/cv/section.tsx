import { ChevronRight } from "lucide-react"

interface CVSectionProps {
  title: string
  children: React.ReactNode
}

export function CVSection({ title, children }: CVSectionProps) {
  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <ChevronRight className="h-4 w-4 text-primary" />
        <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-primary">
          {title}
        </h2>
        <span className="h-px flex-1 bg-gradient-to-r from-border to-transparent" />
      </div>
      <div className="flex flex-col gap-4 pl-1">{children}</div>
    </section>
  )
}
