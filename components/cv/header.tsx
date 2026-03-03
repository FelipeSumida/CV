"use client"

import { Mail, Phone, MapPin, Linkedin, Terminal } from "lucide-react"

export function CVHeader() {
  return (
    <header className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 font-mono text-xs text-primary">
          <Terminal className="h-3.5 w-3.5" />
          <span className="animate-pulse-glow">{'// inicializando perfil...'}</span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-foreground font-serif md:text-5xl lg:text-6xl">
          <span className="glow-text text-primary">Felipe</span>{" "}
          <span className="text-foreground">Ferrari</span>
          <br />
          <span className="text-foreground">Sumida</span>
        </h1>
        <div className="flex items-center gap-3">
          <span className="h-px flex-1 bg-gradient-to-r from-primary/80 to-transparent" />
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            Engenharia de Software
          </p>
          <span className="h-px flex-1 bg-gradient-to-l from-primary/80 to-transparent" />
        </div>
      </div>

      <div className="glass-card glow-border-subtle flex flex-col gap-3 rounded-lg p-4 text-sm text-muted-foreground sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-3">
        <a
          href="tel:+5511999999999"
          className="flex items-center gap-2 transition-colors hover:text-primary"
        >
          <Phone className="h-4 w-4 shrink-0 text-primary" />
          <span className="font-mono text-xs">(11) 93449-4099</span>
        </a>
        <a
          href="mailto:ffsumida@gmail.com"
          className="flex items-center gap-2 transition-colors hover:text-primary"
        >
          <Mail className="h-4 w-4 shrink-0 text-primary" />
          <span className="font-mono text-xs">ffsumida@gmail.com</span>
        </a>
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 shrink-0 text-primary" />
          <span className="font-mono text-xs">{"S\u00e3o Paulo, SP"}</span>
        </div>
        <a
          href="https://www.linkedin.com/in/felipe-sumida-21771426a/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 transition-colors hover:text-primary"
        >
          <Linkedin className="h-4 w-4 shrink-0 text-primary" />
          <span className="font-mono text-xs">linkedin.com/in/felipe-sumida</span>
        </a>
      </div>
    </header>
  )
}
