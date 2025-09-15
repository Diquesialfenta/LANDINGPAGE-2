import { motion } from "framer-motion";

const stats = [
  { value: "99.2%", label: "entregabilidad promedio" },
  { value: "+12M", label: "emails/mes enviados" },
  { value: "3x", label: "ROI promedio de clientes" },
  { value: "<4min", label: "tiempo de configuración" },
];

export default function Stats() {
  return (
    <section className="py-12 cv-auto">
      <div className="container">
        <div className="grid gap-6 rounded-2xl border bg-white/70 p-6 shadow-sm ring-1 ring-black/5 backdrop-blur md:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="text-center"
            >
              <div className="bg-gradient-to-br from-primary to-indigo-500 bg-clip-text text-3xl font-extrabold text-transparent md:text-4xl">
                {s.value}
              </div>
              <div className="mt-1 text-xs uppercase tracking-wide text-muted-foreground">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
