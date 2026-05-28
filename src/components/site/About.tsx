import { motion } from "motion/react";
import { Heart, Stethoscope, Leaf } from "lucide-react";
import aboutImg from "../../assets/about-doctor.jpg";

const focos = [
  "Obesidad",
  "Diabetes",
  "Trastornos tiroideos",
  "Salud hormonal",
  "Metabolismo",
  "Resistencia a la insulina",
];

export function About() {
  return (
    <section id="sobre-mi" className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="aspect-[4/5] rounded-[2rem] overflow-hidden bg-soft-gradient">
            <img
              src={aboutImg}
              alt="Dra. Claudia Córdova en consulta"
              width={1024}
              height={1280}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 right-6 bg-background rounded-2xl shadow-xl p-5 border border-border flex items-center gap-3">
            <Heart size={20} className="text-gold" />
            <p className="text-sm text-ink font-medium">Atención humana y cercana</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs uppercase tracking-[0.22em] text-gold mb-4">Sobre mí</p>
          <h2 className="font-serif text-3xl lg:text-5xl text-ink leading-tight">
            Medicina <em className="italic">humana</em>, ciencia y confianza.
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            Soy la Dra. Claudia Córdova, médica endocrinóloga con un enfoque integral en metabolismo y nutrición clínica. Mi propósito es acompañarte con escucha, evidencia y un plan diseñado a tu medida para transformar tu salud hormonal y metabólica.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Cada paciente recibe un seguimiento cercano, educación clara y herramientas reales para lograr resultados sostenibles.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3">
            {focos.map((f) => (
              <div key={f} className="flex items-center gap-3 rounded-xl bg-accent/30 px-4 py-3">
                <Leaf size={16} className="text-gold shrink-0" />
                <span className="text-sm text-ink">{f}</span>
              </div>
            ))}
          </div>

          <div className="mt-10 flex items-center gap-4 p-5 rounded-2xl border border-border bg-secondary/50">
            <Stethoscope size={28} className="text-ink shrink-0" />
            <p className="text-sm text-muted-foreground">
              Formación con certificación nacional e internacional en endocrinología, diabetes y nutrición clínica.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}