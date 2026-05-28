import { useState } from "react";
import { motion } from "motion/react";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";

export function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contacto" className="py-24 lg:py-32 bg-soft-gradient">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl mb-14">
          <p className="text-xs uppercase tracking-[0.22em] text-gold mb-4">Contacto</p>
          <h2 className="font-serif text-3xl lg:text-5xl text-ink leading-tight">
            Agenda tu <em className="italic">cita</em>.
          </h2>
          <p className="mt-5 text-muted-foreground">
            Estoy aquí para acompañarte. Escríbeme y coordinamos tu evaluación.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            onSubmit={(e) => { e.preventDefault(); setSent(true); }}
            className="rounded-3xl bg-background p-8 lg:p-10 border border-border/70 shadow-[0_20px_50px_-25px_rgba(120,90,40,0.2)]"
          >
            <div className="space-y-5">
              <div>
                <label className="text-xs uppercase tracking-widest text-muted-foreground">Nombre completo</label>
                <input required maxLength={100} className="mt-2 w-full rounded-xl bg-secondary/60 border border-border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold/40" />
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs uppercase tracking-widest text-muted-foreground">Correo</label>
                  <input required type="email" maxLength={255} className="mt-2 w-full rounded-xl bg-secondary/60 border border-border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold/40" />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-widest text-muted-foreground">Teléfono</label>
                  <input maxLength={20} className="mt-2 w-full rounded-xl bg-secondary/60 border border-border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold/40" />
                </div>
              </div>
              <div>
                <label className="text-xs uppercase tracking-widest text-muted-foreground">Mensaje</label>
                <textarea required rows={4} maxLength={1000} className="mt-2 w-full rounded-xl bg-secondary/60 border border-border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold/40 resize-none" />
              </div>
              <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-ink text-background px-6 py-3.5 text-sm hover:bg-ink/90 transition-all">
                <Send size={16} /> Enviar mensaje
              </button>
              {sent && <p className="text-sm text-gold">¡Gracias! Me comunicaré contigo pronto.</p>}
            </div>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-5"
          >
            <div className="rounded-3xl bg-background p-7 border border-border/70 space-y-5">
              {[
                { icon: MapPin, t: "Consultorio", v: "Lima, Perú" },
                { icon: Phone, t: "WhatsApp", v: "+51 904 453 503" },
                { icon: Mail, t: "Correo", v: "contacto@draclaudiacordova.pe" },
                { icon: Clock, t: "Horarios", v: "Lunes a sábado · 9:00 - 19:00" },
              ].map((c) => (
                <div key={c.t} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-accent/50 flex items-center justify-center shrink-0">
                    <c.icon size={18} className="text-ink" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-muted-foreground">{c.t}</p>
                    <p className="text-sm text-ink mt-0.5">{c.v}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-3xl overflow-hidden border border-border/70 aspect-[4/3]">
              <iframe
                title="Ubicación consultorio"
                src="https://www.google.com/maps?q=Lima,Peru&output=embed"
                className="w-full h-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}