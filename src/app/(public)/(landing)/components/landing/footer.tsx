import { Instagram, Twitter } from "lucide-react";

const footerLinks = {
  Produto: [
    { label: "Funcionalidades", href: "#funcionalidades" },
    { label: "Planos", href: "#planos" },
    { label: "Integração WhatsApp", href: "#funcionalidades" },
    { label: "IA e Relatórios", href: "#funcionalidades" },
  ],
  Estúdio: [
    { label: "Sobre Nós", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Carreiras", href: "#" },
    { label: "Contato", href: "#" },
  ],
  Suporte: [
    { label: "Central de Ajuda", href: "#" },
    { label: "FAQ", href: "#faq" },
    { label: "Status do Sistema", href: "#" },
    { label: "Termos de Uso", href: "#" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-border/30 bg-secondary/20">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-primary-foreground">
                  <path
                    d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className="font-(family-name:--font-unbounded) text-xl font-bold tracking-tight text-foreground">
                Artattoo
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              O sistema completo de agendamento e gestão para tatuadores e
              estúdios. Organize e escale seu negócio com inteligência
              artificial.
            </p>
            {/* Social */}
            <div className="mt-6 flex gap-4">
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-border/50 text-muted-foreground transition-all duration-300 hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-border/50 text-muted-foreground transition-all duration-300 hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
                aria-label="Twitter"
              >
                <Twitter className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <p className="text-sm font-semibold text-foreground">{title}</p>
              <ul className="mt-4 flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors duration-300 hover:text-primary"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border/30 pt-8 md:flex-row">
          <p className="text-xs text-muted-foreground">
            2026 Artattoo. Todos os direitos reservados.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-muted-foreground transition-colors hover:text-primary">
              Privacidade
            </a>
            <a href="#" className="text-xs text-muted-foreground transition-colors hover:text-primary">
              Termos
            </a>
            <a href="#" className="text-xs text-muted-foreground transition-colors hover:text-primary">
              Cookies
            </a>
          </div>
        </div>
      </div>

      {/* Giant brand watermark */}
      <div className="overflow-hidden border-t border-border/20 py-8">
        <p className="text-center font-(family-name:--font-unbounded) text-6xl font-black tracking-tighter text-foreground/3 md:text-8xl lg:text-9xl">
          ARTATTOO
        </p>
      </div>
    </footer>
  );
}
