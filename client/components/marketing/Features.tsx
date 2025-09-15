import { motion } from "framer-motion";
import { ShieldCheck, Rocket, BarChart3, Globe2, Zap, Users } from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Alta entregabilidad",
    desc: "Infraestructura dedicada con warmup y reputación en Perú.",
  },
  {
    icon: Rocket,
    title: "Automatizaciones",
    desc: "Flujos basados en eventos: bienvenida, carritos, retención.",
  },
  { icon: BarChart3, title: "Reportes en tiempo real", desc: "Aperturas, clics, rebotes y UTM por campaña." },
  { icon: Users, title: "Segmentación avanzada", desc: "Crea audiencias por comportamiento y atributos." },
  { icon: Zap, title: "Editor drag & drop", desc: "Plantillas modernas optimizadas para conversión." },
  { icon: Globe2, title: "Soporte local", desc: "Equipo en Perú y mejores prácticas para tus envíos." },
];

export default function Features() {
  return (
    <section id="caracteristicas" className="relative py-16 md:py-24 cv-auto">
      <div className="container">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="text-3xl font-bold md:text-4xl">Todo lo que necesitas</h2>
          <p className="mt-3 text-muted-foreground">
            Herramientas profesionales para enviar correos masivos que generan resultados.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -4, scale: 1.01 }}
              className="group relative overflow-hidden rounded-2xl border bg-white p-6 shadow-sm ring-1 ring-black/5 transition will-change-transform hover:shadow-lg"
            >
              <div className="mb-4 inline-flex items-center justify-center rounded-md bg-primary/10 p-2 text-primary">
                <f.icon className="size-5" />
              </div>
              <h3 className="text-lg font-semibold">{f.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
              <div className="pointer-events-none absolute -right-10 -top-10 size-24 rounded-full bg-primary/5 blur-2xl transition group-hover:bg-primary/10" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
