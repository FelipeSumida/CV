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
    <>
      <CVSection title="Experiência Profissional">
        <div className="space-y-2">
          <h3 className="font-semibold text-foreground">
            Assistente Técnico I | Desenvolvedor Full Stack
          </h3>

          <p className="font-mono text-xs text-primary">
            DER-SP — Departamento de Estradas de Rodagem
          </p>

          <p className="text-xs text-muted-foreground">
            Junho de 2026 - Dezembro de 2026 (6 meses)
          </p>

          <p className="text-sm text-muted-foreground">
            Atuação na Diretoria de Planejamento, desenvolvendo
            soluções tecnológicas para digitalização, integração
            de dados e automação de processos internos.
          </p>

          <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
            <li>
              Desenvolvimento de aplicações Full Stack utilizando
              C#, ASP.NET Core, React, Next.js e TypeScript.
            </li>
            <li>
              Desenvolvimento e manutenção de APIs REST e
              integração com bancos de dados SQL Server.
            </li>
            <li>
              Desenvolvimento de sistema corporativo para
              gerenciamento de processos de licenciamento ambiental.
            </li>
            <li>
              Desenvolvimento de widgets personalizados para
              ArcGIS Experience Builder, com integração de
              transmissões de câmeras em tempo real.
            </li>
            <li>
              Modelagem de bancos de dados relacionais e
              arquitetura de software em camadas.
            </li>
            <li>
              Versionamento de código com Git e GitHub,
              manutenção e publicação de aplicações em
              ambientes corporativos.
            </li>
          </ul>
        </div>
      </CVSection>

      <CVSection title="Cursos e Certificações">
        <CursoItem
          titulo="Design Thinking - Processo de Inovação"
          plataforma="Nano Course - FIAP"
          descricao="Curso completo de Design Thinking."
        />
        <CursoItem
          titulo="Formação Social e Sustentabilidade"
          plataforma="Nano Course - FIAP"
          descricao="Formação sobre responsabilidade social e sustentabilidade."
        />
        <CursoItem
          titulo="Resolvendo Problemas com Matemática"
          plataforma="Nano Course - FIAP"
          descricao="Resolução de problemas com base em fundamentos matemáticos."
        />
        <CursoItem
          titulo="iOS"
          plataforma="Nano Course - FIAP"
          descricao="Curso completo sobre desenvolvimento iOS."
        />
      </CVSection>
    </>
  )
}
