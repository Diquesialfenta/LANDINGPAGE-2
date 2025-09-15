import Hero from "@/components/marketing/Hero";
import Features from "@/components/marketing/Features";
import Stats from "@/components/marketing/Stats";
import PricingPreview from "@/components/marketing/PricingPreview";
import FAQ from "@/components/marketing/FAQ";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export default function Index() {
  return (
    <>
      <Hero />
      <Stats />

      <section id="clientes" className="py-10">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-medium text-muted-foreground">Marcas en Perú confían en nosotros</p>
          </div>
          <div className="mx-auto mt-6 grid max-w-4xl grid-cols-2 items-center gap-6 opacity-70 sm:grid-cols-3 md:grid-cols-6">
            <div className="h-10 rounded bg-slate-200" />
            <div className="h-10 rounded bg-slate-200" />
            <div className="h-10 rounded bg-slate-200" />
            <div className="h-10 rounded bg-slate-200" />
            <div className="h-10 rounded bg-slate-200" />
            <div className="h-10 rounded bg-slate-200" />
          </div>
        </div>
      </section>

      <Features />
      <PricingPreview />
      <FAQ />

      <section id="contacto" className="relative py-16">
        <div className="container">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold md:text-4xl">Conversemos</h2>
              <p className="mt-3 text-muted-foreground">
                Cuéntanos sobre tus objetivos de email marketing. Nuestro equipo en Perú te ayudará a diseñar una estrategia ganadora.
              </p>
              <div className="mt-6 rounded-2xl border bg-gradient-to-br from-primary/5 to-indigo-500/5 p-6">
                <p className="text-sm">
                  Horario de atención: Lunes a Viernes 9:00–18:00 GMT-5
                </p>
                <p className="mt-1 text-sm text-muted-foreground">Tiempo de respuesta promedio &lt; 1 hora</p>
              </div>
            </div>
            <form className="rounded-2xl border bg-white p-6 shadow-sm ring-1 ring-black/5">
              <div className="grid gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">Nombre</Label>
                  <Input id="name" placeholder="Tu nombre" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email">Correo</Label>
                  <Input id="email" type="email" placeholder="tu@empresa.com" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="msg">Mensaje</Label>
                  <Textarea id="msg" placeholder="Cuéntanos sobre tu proyecto" className="min-h-28" />
                </div>
                <Button type="submit">Enviar mensaje</Button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
