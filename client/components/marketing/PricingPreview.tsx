import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

function PlanCard({ name, price, features, highlighted }: { name: string; price: string; features: string[]; highlighted?: boolean }) {
  return (
    <div className={`relative rounded-2xl border bg-white p-6 shadow-sm ring-1 ring-black/5 ${highlighted ? "border-primary/30" : ""}`}>
      {highlighted && (
        <span className="absolute -top-2 left-1/2 -translate-x-1/2 rounded-full bg-primary px-2 py-0.5 text-xs font-medium text-primary-foreground">
          Popular
        </span>
      )}
      <h3 className="text-lg font-semibold">{name}</h3>
      <div className="mt-2 flex items-end gap-1">
        <span className="text-3xl font-extrabold">{price}</span>
        <span className="text-sm text-muted-foreground">/mes</span>
      </div>
      <ul className="mt-4 space-y-2 text-sm">
        {features.map((f) => (
          <li key={f} className="flex items-center gap-2">
            <Check className="size-4 text-primary" /> {f}
          </li>
        ))}
      </ul>
      <Button className="mt-6 w-full">Elegir plan</Button>
    </div>
  );
}

export default function PricingPreview() {
  return (
    <section id="precios" className="py-16 md:py-24">
      <div className="container">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="text-3xl font-bold md:text-4xl">Precios simples</h2>
          <p className="mt-3 text-muted-foreground">Planes en soles peruanos (S/), crece cuando lo necesites.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <PlanCard
            name="Emprendedor"
            price="S/ 79"
            features={["Hasta 10k envíos/mes", "Editor drag & drop", "Reportes básicos", "Soporte estándar"]}
          />
          <PlanCard
            name="Empresarial"
            price="S/ 399"
            features={["Hasta 200k envíos/mes", "Automatizaciones", "IP dedicada", "Soporte prioritario"]}
            highlighted
          />
        </div>
      </div>
    </section>
  );
}
