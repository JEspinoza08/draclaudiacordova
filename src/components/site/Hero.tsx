import { motion } from "motion/react";
import { Calendar, MessageCircle, Sparkles } from "lucide-react";
import heroImg from "../../assets/hero-doctor.jpg";

export function Hero() {
  return (
    <section id="inicio" className="relative pt-32 lg:pt-40 pb-20 lg:pb-28 overflow-hidden bg-hero-gradient">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 -left-20 w-[420px] h-[420px] rounded-full bg-accent/40 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[520px] h-[520px] rounded-full bg-beige-deep/40 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 backdrop-blur px-4 py-1.5 mb-7">
            <Sparkles size={14} className="text-gold" />
            <span className="text-xs tracking-[0.18em] uppercase text-muted-foreground">Endocrinóloga · Perú</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-ink">
            Especialista en <em className="italic text-gradient-gold">Endocrinología</em>, Metabolismo y Nutrición
          </h1>

          <p className="mt-6 text-base lg:text-lg text-muted-foreground max-w-xl leading-relaxed">
            Un enfoque integral y humano para tu salud hormonal y metabólica. Atención personalizada basada en evidencia, pensada para acompañarte en cada etapa.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#contacto"
              className="inline-flex items-center gap-2 rounded-full bg-ink text-background px-6 py-3.5 text-sm hover:bg-ink/90 transition-all hover:shadow-xl hover:-translate-y-0.5"
            >
              <Calendar size={16} /> Agendar cita
            </a>
            <a
              href="https://wa.me/51904453503"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-background border border-border px-6 py-3.5 text-sm text-ink hover:bg-accent/40 transition-all"
            >
              <MessageCircle size={16} /> Escríbeme por WhatsApp
            </a>
          </div>

          <dl className="mt-12 grid grid-cols-3 gap-6 max-w-md">
            {[
              { k: "10+", v: "Años de experiencia" },
              { k: "5k+", v: "Pacientes atendidos" },
              { k: "100%", v: "Atención personalizada" },
            ].map((s) => (
              <div key={s.v}>
                <dt className="font-serif text-2xl text-ink">{s.k}</dt>
                <dd className="text-xs text-muted-foreground mt-1 leading-snug">{s.v}</dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.1 }}
          className="relative"
        >
          <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-[0_30px_80px_-20px_rgba(60,40,20,0.25)]">
            <img
              src={heroImg}
              alt="Dra. Claudia Córdova, endocrinóloga"
              width={1080}
              height={1350}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/20 via-transparent to-transparent" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="absolute -bottom-6 -left-6 bg-background rounded-2xl shadow-xl p-5 border border-border max-w-[230px]"
          >
            <p className="text-xs uppercase tracking-widest text-gold">Certificación</p>
            <p className="font-serif text-base text-ink mt-1 leading-snug">Colegio Médico del Perú · SOPEEM</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}