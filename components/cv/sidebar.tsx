import Image from "next/image"

function SidebarSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse-glow" />
        <h3 className="font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-primary">
          {title}
        </h3>
      </div>
      {children}
    </div>
  )
}

export function CVSidebar() {
  return (
    <aside className="flex flex-col items-center gap-10 bg-sidebar-bg px-6 py-12 text-sidebar-fg lg:px-8 relative">
      {/* Decorative grid overlay */}
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

      {/* Profile photo */}
      <div className="relative animate-float">
        <div className="absolute -inset-1 rounded-2xl bg-primary/20 blur-md" />
        <div className="relative h-48 w-48 overflow-hidden rounded-2xl border border-primary/30 lg:h-52 lg:w-52">
          <Image
            src="/images/profile.jpg"
            alt="Foto de perfil de Felipe Ferrari Sumida"
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>

      <div className="relative z-10 flex flex-col gap-8 text-center">
        <SidebarSection title="Sobre mim">
          <p className="text-sm leading-relaxed text-sidebar-fg/80">
            Estudante de Engenharia de Software na FIAP, apaixonado por
            tecnologia e desenvolvimento de software. Busco constantemente
            aprender novas tecnologias e aprimorar minhas habilidades.
          </p>
        </SidebarSection>

        <SidebarSection title="Idiomas">
          <ul className="flex flex-col gap-2 text-sm text-sidebar-fg/80">
            <li className="flex items-center justify-center gap-2">
              <span className="font-mono text-[10px] text-primary/60">{"["}</span>
              {"Portugu\u00eas - Nativo"}
              <span className="font-mono text-[10px] text-primary/60">{"]"}</span>
            </li>
            <li className="flex items-center justify-center gap-2">
              <span className="font-mono text-[10px] text-primary/60">{"["}</span>
              {"Ingl\u00eas - Intermedi\u00e1rio"}
              <span className="font-mono text-[10px] text-primary/60">{"]"}</span>
            </li>
          </ul>
        </SidebarSection>

        <SidebarSection title="Interesses">
          <ul className="flex flex-col gap-2 text-sm text-sidebar-fg/80">
            <li>Desenvolvimento Web</li>
            <li>{"Intelig\u00eancia Artificial"}</li>
            <li>{"Programa\u00e7\u00e3o Competitiva"}</li>
          </ul>
        </SidebarSection>
      </div>

      {/* Bottom decorative line */}
      <div className="relative z-10 mt-auto w-full">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        <p className="mt-3 text-center font-mono text-[10px] text-primary/40 tracking-widest">
          {'v2026.03'}
        </p>
      </div>
    </aside>
  )
}
