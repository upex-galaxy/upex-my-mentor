import Link from "next/link";
import Image from "next/image";
import { Github, Linkedin, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer data-testid="footer" className="border-t bg-muted/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div data-testid="brand_section" className="space-y-4">
            <div data-testid="logo_link" className="flex items-center space-x-2">
              <Image
                src="/web-app-manifest-192x192.png"
                alt="MyMentor Logo"
                width={32}
                height={32}
                className="h-8 w-8 object-contain"
              />
              <span className="font-[family-name:var(--font-poppins)] font-bold text-lg gradient-text-simple tracking-tight">
                MyMentor
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Conectando talento tech con mentores expertos para acelerar tu
              crecimiento profesional.
            </p>
          </div>

          {/* Platform */}
          <div data-testid="platform_section">
            <h3 className="font-semibold mb-4">Plataforma</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/mentors"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Explorar Mentores
                </Link>
              </li>
              <li>
                <Link
                  href="/how-it-works"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Cómo Funciona
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Precios
                </Link>
              </li>
              <li>
                <Link
                  href="/become-mentor"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Conviértete en Mentor
                </Link>
              </li>
              <li>
                <Link
                  href="/qa"
                  data-testid="footer_qa_guide_link"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Guía QA
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div data-testid="company_section">
            <h3 className="font-semibold mb-4">Compañía</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/about"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Sobre Nosotros
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Contacto
                </Link>
              </li>
              <li>
                <Link
                  href="/careers"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Carreras
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Social */}
          <div data-testid="legal_section">
            <h3 className="font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm mb-6">
              <li>
                <Link
                  href="/privacy"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Privacidad
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Términos
                </Link>
              </li>
            </ul>
            <div data-testid="social_links" className="flex space-x-4">
              <a
                href="https://twitter.com"
                data-testid="twitter_link"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com"
                data-testid="linkedin_link"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="https://github.com"
                data-testid="github_link"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} MyMentor. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
