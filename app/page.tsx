import { CVHeader } from "@/components/cv/header"
import { Objetivo } from "@/components/cv/objetivo"
import { Formacao } from "@/components/cv/formacao"
import { Experiencias } from "@/components/cv/experiencias"
import { Habilidades } from "@/components/cv/habilidades"
import { CVSidebar } from "@/components/cv/sidebar"

export default function Home() {
  return (
    <main className="relative mx-auto flex min-h-screen max-w-7xl flex-col lg:flex-row">
      {/* Decorative background grid */}
      <div className="pointer-events-none fixed inset-0 grid-bg opacity-20" />

      {/* Conteudo principal */}
      <div className="relative flex flex-1 flex-col gap-10 px-6 py-10 sm:px-10 md:px-16 lg:py-16">
        {/* Top decorative accent */}
        <div className="pointer-events-none absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

        <CVHeader />
        <Objetivo />
        <Formacao />
        <Experiencias />
        <Habilidades />

        {/* Bottom decorative accent */}
        <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      </div>

      {/* Sidebar direita */}
      <div className="relative w-full border-l border-border/50 lg:w-72 xl:w-80">
        <CVSidebar />
      </div>
    </main>
  )
}
