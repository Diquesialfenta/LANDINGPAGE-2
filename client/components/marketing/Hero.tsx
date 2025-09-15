import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MailCheck, Sparkles, ArrowRight } from "lucide-react";

export default function Hero() {
  const { scrollYProgress } = useScroll();
  const yA = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const yB = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const yC = useTransform(scrollYProgress, [0, 1], [0, -20]);
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-hero animate-gradient" />
        <div className="absolute inset-0 bg-rings-soft opacity-30 mask-radial" />
        <div className="absolute inset-0 bg-grid opacity-20 mask-radial" />
        <div className="absolute inset-0 bg-noise" />
        <motion.div style={{ y: yA }} className="absolute left-[-20%] top-[-10%] h-72 w-72 rounded-full bg-primary/20 blur-3xl filter md:h-[28rem] md:w-[28rem] animate-blob" />
        <motion.div style={{ y: yB }} className="absolute right-[-10%] top-[10%] h-72 w-72 rounded-full bg-accent/20 blur-3xl filter md:h-[28rem] md:w-[28rem] animate-blob [animation-delay:2s]" />
        <motion.div style={{ y: yC }} className="absolute bottom-[-20%] left-[30%] h-72 w-72 rounded-full bg-indigo-400/20 blur-3xl filter md:h-[28rem] md:w-[28rem] animate-blob [animation-delay:4s]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      </div>

      <div className="container relative py-20 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border bg-white/70 px-3 py-1 text-xs text-muted-foreground shadow-sm backdrop-blur">
            <Sparkles className="size-3 text-primary" />
            <span>Correos masivos en Perú con entregabilidad elite</span>
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight md:text-6xl">
            Email marketing profesional que impulsa ventas
          </h1>
          <p className="mt-4 text-lg text-muted-foreground md:text-xl">
            Crea campañas hermosas, automatiza flujos y llega a la bandeja de
            entrada de tus clientes peruanos con precisión.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button size="lg" className="group hover-shine">
              Comenzar gratis
              <ArrowRight className="ml-1 transition-transform group-hover:translate-x-0.5" />
            </Button>
            <Button size="lg" variant="ghost" asChild className="hover-shine">
              <a href="#caracteristicas">Ver características</a>
            </Button>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mx-auto mt-12 max-w-4xl rounded-2xl border bg-white/70 p-6 shadow-lg ring-1 ring-black/5 backdrop-blur md:p-8"
          >
            <div className="grid items-center gap-6 md:grid-cols-2">
              <div className="space-y-3 text-left">
                <div className="inline-flex items-center gap-2 rounded-md bg-primary/10 px-2 py-1 text-xs font-medium text-primary">
                  <MailCheck className="size-3" /> Tasa de entrega 99.2%
                </div>
                <h3 className="text-xl font-semibold">Plantillas listas para convertir</h3>
                <p className="text-sm text-muted-foreground">
                  Diseños optimizados para e-commerce, educación, y servicios.
                  Construye y envía en minutos.
                </p>
              </div>
              <div className="relative">
                <div className="absolute -inset-2 rounded-xl bg-gradient-to-tr from-primary/20 to-indigo-400/20 blur" />
                <div className="relative overflow-hidden rounded-xl border bg-gradient-to-br from-white to-slate-50 shadow-sm">
                  <div className="h-40 w-full bg-[linear-gradient(120deg,rgba(99,102,241,.15),rgba(244,63,94,.15))]" />
                  <div className="space-y-3 p-4">
                    <div className="h-4 w-1/3 rounded bg-slate-200" />
                    <div className="h-3 w-2/3 rounded bg-slate-100" />
                    <div className="h-3 w-1/2 rounded bg-slate-100" />
                    <div className="h-10 w-full rounded bg-gradient-to-r from-slate-100 via-slate-200 to-slate-100 bg-[length:700px_100%] animate-shimmer" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
