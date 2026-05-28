import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus } from "lucide-react";

const faqs = [
  {
    q: "¿Cuándo debo acudir a un endocrinólogo?",
    a: "Si presentas fatiga persistente, cambios de peso sin causa, alteraciones menstruales, problemas tiroideos, diabetes, prediabetes o resistencia a la insulina, una valoración endocrinológica te ayudará a recibir un diagnóstico claro.",
  },
  {
    q: "¿Cómo es la primera consulta?",
    a: "Realizamos una entrevista detallada, evaluación clínica y revisión de exámenes previos. Diseñamos un plan personalizado y, si se requiere, te indico estudios complementarios.",
  },
  {
    q: "¿Atiendes consultas virtuales?",
    a: "Sí, ofrezco teleconsulta para pacientes en cualquier ciudad del Perú y el extranjero, con la misma calidad de atención que la consulta presencial.",
  },
  {
    q: "¿Qué métodos de pago aceptas?",
    a: "Aceptamos efectivo, tarjeta, transferencia y Yape/Plin. También trabajamos con algunos seguros médicos.",
  },
  {
    q: "¿Cuánto dura una consulta?",
    a: "La primera consulta dura aproximadamente 45 a 60 minutos, para realizar una evaluación integral y resolver tus dudas.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-24 lg:py-32 bg-background">
      <div className="max-w-4xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-14">
          <p className="text-xs uppercase tracking-[0.22em] text-gold mb-4">Preguntas frecuentes</p>
          <h2 className="font-serif text-3xl lg:text-5xl text-ink leading-tight">
            Resolvemos tus <em className="italic">dudas</em>.
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="rounded-2xl border border-border bg-background overflow-hidden">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif text-lg text-ink">{f.q}</span>
                  <motion.div animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.3 }}>
                    <Plus size={20} className="text-gold shrink-0" />
                  </motion.div>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-sm text-muted-foreground leading-relaxed">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}