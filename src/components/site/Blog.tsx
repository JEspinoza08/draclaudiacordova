import { motion } from "motion/react";
import { ArrowUpRight, Clock } from "lucide-react";

const posts = [
  {
    tag: "Metabolismo",
    title: "¿Por qué no bajas de peso?",
    desc: "Los factores hormonales y metabólicos que muchas veces se pasan por alto al intentar perder peso.",
    time: "5 min",
  },
  {
    tag: "Tiroides",
    title: "Síntomas del hipotiroidismo",
    desc: "Cómo identificarlos a tiempo y qué pruebas son realmente necesarias para un diagnóstico preciso.",
    time: "6 min",
  },
  {
    tag: "Insulina",
    title: "Qué es la resistencia a la insulina",
    desc: "Una condición silenciosa que precede a la diabetes y cómo revertirla con un abordaje integral.",
    time: "7 min",
  },
  {
    tag: "Bienestar",
    title: "Cómo afecta el metabolismo a tu energía",
    desc: "El rol de las hormonas tiroideas, el cortisol y la insulina en tu día a día.",
    time: "4 min",
  },
];

export function Blog() {
  return (
    <section id="blog" className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-xl">
            <p className="text-xs uppercase tracking-[0.22em] text-gold mb-4">Blog · Educación médica</p>
            <h2 className="font-serif text-3xl lg:text-5xl text-ink leading-tight">
              Información que <em className="italic">transforma</em>.
            </h2>
          </div>
          <a href="#" className="text-sm text-ink underline underline-offset-4 hover:text-gold transition-colors">
            Ver todos los artículos
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {posts.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group rounded-3xl overflow-hidden border border-border/70 bg-background hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <div className="aspect-[4/3] bg-soft-gradient relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,oklch(0.88_0.05_70/0.5),transparent_60%)]" />
                <span className="absolute top-4 left-4 text-[10px] uppercase tracking-widest bg-background/80 backdrop-blur px-3 py-1.5 rounded-full text-ink">
                  {p.tag}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-serif text-lg text-ink leading-snug group-hover:text-gold transition-colors">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                <div className="mt-5 flex items-center justify-between text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5"><Clock size={12} /> {p.time} lectura</span>
                  <ArrowUpRight size={16} className="text-ink group-hover:text-gold transition-colors" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}