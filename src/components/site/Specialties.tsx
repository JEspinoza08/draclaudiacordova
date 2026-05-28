import { motion } from "motion/react";
import { Activity, Droplets, Scale, Apple, Zap, Flower2, Sparkles, Gauge } from "lucide-react";

const items = [
  { icon: Droplets, title: "Diabetes", desc: "Diagnóstico, control y educación para vivir mejor con diabetes tipo 1, 2 y gestacional." },
  { icon: Activity, title: "Tiroides", desc: "Manejo de hipotiroidismo, hipertiroidismo, nódulos y tiroiditis." },
  { icon: Scale, title: "Obesidad", desc: "Tratamiento integral basado en evidencia para pérdida de peso sostenible." },
  { icon: Apple, title: "Nutrición clínica", desc: "Planes alimentarios personalizados para cada etapa y condición médica." },
  { icon: Zap, title: "Resistencia a la insulina", desc: "Detección temprana y plan combinado para revertir la resistencia." },
  { icon: Flower2, title: "Salud hormonal femenina", desc: "Equilibrio hormonal en distintas etapas: pubertad, fertilidad y menopausia." },
  { icon: Sparkles, title: "SOP", desc: "Manejo integral del Síndrome de Ovario Poliquístico." },
  { icon: Gauge, title: "Metabolismo", desc: "Optimización metabólica para energía, peso y bienestar a largo plazo." },
];

export function Specialties() {
  return (
    <section id="especialidades" className="py-24 lg:py-32 bg-soft-gradient">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl mb-14">
          <p className="text-xs uppercase tracking-[0.22em] text-gold mb-4">Especialidades</p>
          <h2 className="font-serif text-3xl lg:text-5xl text-ink leading-tight">
            Atención experta en cada <em className="italic">dimensión</em> de tu salud.
          </h2>
          <p className="mt-5 text-muted-foreground">
            Tratamientos respaldados por evidencia, con un enfoque integral y personalizado.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group relative rounded-3xl bg-background p-7 border border-border/70 hover:border-gold/40 hover:shadow-[0_20px_50px_-25px_rgba(120,90,40,0.25)] transition-all hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-2xl bg-accent/50 flex items-center justify-center mb-5 group-hover:bg-gold/20 transition-colors">
                <it.icon size={22} className="text-ink" />
              </div>
              <h3 className="font-serif text-xl text-ink">{it.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{it.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}