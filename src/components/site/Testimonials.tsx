import { motion } from "motion/react";
import { Quote, Star } from "lucide-react";

const reviews = [
  {
    name: "María Fernanda P.",
    role: "Paciente · Lima",
    text: "La Dra. Claudia cambió mi vida. Logré entender mi tiroides y por fin estoy en equilibrio. Su atención es muy humana y profesional.",
  },
  {
    name: "Lucía R.",
    role: "Paciente · Trujillo",
    text: "Tras años con resistencia a la insulina sin diagnóstico, ella supo escucharme y guiarme. Hoy tengo energía y bajé de peso de forma saludable.",
  },
  {
    name: "Carolina M.",
    role: "Paciente · Arequipa",
    text: "Excelente especialista. Me explicó todo con paciencia y diseñó un plan realista. Recomiendo su consulta sin dudar.",
  },
];

export function Testimonials() {
  return (
    <section id="testimonios" className="py-24 lg:py-32 bg-soft-gradient">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <p className="text-xs uppercase tracking-[0.22em] text-gold mb-4">Testimonios</p>
          <h2 className="font-serif text-3xl lg:text-5xl text-ink leading-tight">
            La voz de mis <em className="italic">pacientes</em>.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <motion.figure
              key={r.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="rounded-3xl bg-background p-8 border border-border/70 shadow-[0_10px_40px_-20px_rgba(120,90,40,0.15)] flex flex-col"
            >
              <Quote size={28} className="text-gold/60" />
              <blockquote className="mt-4 text-ink leading-relaxed font-serif text-lg italic">
                "{r.text}"
              </blockquote>
              <div className="mt-6 flex items-center gap-1 text-gold">
                {Array.from({ length: 5 }).map((_, k) => <Star key={k} size={14} fill="currentColor" />)}
              </div>
              <figcaption className="mt-5 pt-5 border-t border-border">
                <p className="text-sm font-medium text-ink">{r.name}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{r.role}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}