import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function FAQ() {
  return (
    <section id="faq" className="py-16 md:py-24">
      <div className="container">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="text-3xl font-bold md:text-4xl">Preguntas frecuentes</h2>
          <p className="mt-3 text-muted-foreground">Todo lo que necesitas saber antes de empezar.</p>
        </div>
        <div className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>¿Puedo usar mi propio dominio para enviar?</AccordionTrigger>
              <AccordionContent>
                Sí. Configuramos DKIM, SPF y DMARC para tu dominio y mejor entregabilidad. Te guiamos paso a paso.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>¿Cómo se calculan los precios?</AccordionTrigger>
              <AccordionContent>
                Pagas según el volumen de correos enviados mensualmente. Puedes cambiar de plan en cualquier momento.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>¿Tienen soporte local en Perú?</AccordionTrigger>
              <AccordionContent>
                Sí. Contamos con equipo en Perú para ayudarte con onboarding, buenas prácticas y estrategias de envío.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger>¿Puedo automatizar mis campañas?</AccordionTrigger>
              <AccordionContent>
                Dispones de flujos automatizados basados en eventos como bienvenida, carritos abandonados, retención y más.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </section>
  );
}
