import PricingPreview from "@/components/marketing/PricingPreview";

export default function Precios() {
  return (
    <div className="pt-8">
      <div className="container text-center">
        <h1 className="text-4xl font-extrabold tracking-tight">Planes y precios</h1>
        <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
          Elige el plan que mejor se adapte a tu volumen actual. Puedes escalar cuando lo necesites.
        </p>
      </div>
      <PricingPreview />
      <div className="container pb-16 text-center">
        <p className="text-sm text-muted-foreground">
          ¿Necesitas más de 200k envíos/mes? Contáctanos para un plan a medida.
        </p>
        <a href="/#contacto" className="mt-2 inline-block text-sm text-primary underline-offset-4 hover:underline">
          Hablar con ventas
        </a>
      </div>
    </div>
  );
}
