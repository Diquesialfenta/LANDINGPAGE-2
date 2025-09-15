import { Outlet, Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Mail, ArrowRight, Shield, LineChart, Globe2 } from "lucide-react";

const navLinks = [
  { label: "Características", href: "#caracteristicas", type: "anchor" as const },
  { label: "Precios", href: "/precios", type: "route" as const },
  { label: "Clientes", href: "#clientes", type: "anchor" as const },
  { label: "Contacto", href: "#contacto", type: "anchor" as const },
];

function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isHome = location.pathname === "/";

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all ${
        scrolled ? "backdrop-blur supports-[backdrop-filter]:bg-white/70 border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="inline-flex size-8 items-center justify-center rounded-md bg-gradient-to-br from-primary to-indigo-500 text-white">
            <Mail className="size-4" />
          </span>
          <span className="text-lg font-extrabold tracking-tight">AndesMail</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((l) =>
            l.type === "route" ? (
              <Link
                key={l.label}
                to={l.href}
                className="text-sm text-foreground/70 transition hover:text-foreground"
              >
                {l.label}
              </Link>
            ) : (
              <a
                key={l.label}
                href={l.href}
                className="text-sm text-foreground/70 transition hover:text-foreground"
              >
                {l.label}
              </a>
            ),
          )}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <Button variant="ghost" asChild>
            <a href="#contacto">Habla con ventas</a>
          </Button>
          <Button className="group">
            Probar gratis
            <ArrowRight className="ml-1 transition-transform group-hover:translate-x-0.5" />
          </Button>
        </div>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="inline-flex size-8 items-center justify-center rounded-md bg-gradient-to-br from-primary to-indigo-500 text-white">
                <Mail className="size-4" />
              </span>
              <span className="text-lg font-extrabold tracking-tight">AndesMail</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Email marketing profesional y envíos masivos en Perú con
              entregabilidad de clase mundial.
            </p>
            <div className="flex gap-3 text-muted-foreground">
              <Shield className="size-4" />
              <LineChart className="size-4" />
              <Globe2 className="size-4" />
            </div>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold">Producto</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#caracteristicas" className="hover:text-foreground">Características</a></li>
              <li><Link to="/precios" className="hover:text-foreground">Precios</Link></li>
              <li><a href="#clientes" className="hover:text-foreground">Clientes</a></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold">Recursos</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#faq" className="hover:text-foreground">Preguntas frecuentes</a></li>
              <li><a href="#contacto" className="hover:text-foreground">Contacto</a></li>
            </ul>
          </div>

          <div className="md:justify-self-end">
            <h4 className="mb-3 text-sm font-semibold">Comienza hoy</h4>
            <p className="mb-3 text-sm text-muted-foreground">
              Crea una cuenta y envía tu primera campaña en minutos.
            </p>
            <Button size="lg">Crear cuenta</Button>
          </div>
        </div>

        <div className="mt-10 flex flex-col-reverse items-center justify-between gap-4 border-t pt-6 text-xs text-muted-foreground md:flex-row">
          <p>© {new Date().getFullYear()} AndesMail. Todos los derechos reservados.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-foreground">Privacidad</a>
            <a href="#" className="hover:text-foreground">Términos</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function SiteLayout() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-white">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-20 bg-mesh-soft" />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 gradient-surface" />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-grid opacity-30 mask-edge-fade animate-grid-pan will-change-transform" />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-noise" />
      <SiteHeader />
      <main>
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  );
}
