import { Instagram, Facebook, Youtube, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-ink text-background/85 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center font-serif text-background">C</div>
              <div>
                <p className="font-serif text-lg text-background">Dra. Claudia Córdova</p>
                <p className="text-xs uppercase tracking-[0.18em] text-background/60">Endocrinología · Nutrición</p>
              </div>
            </div>
            <p className="mt-5 text-sm max-w-md leading-relaxed text-background/70">
              Atención médica premium en endocrinología, metabolismo y nutrición clínica en Perú. Tu bienestar hormonal, en buenas manos.
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-background/50 mb-4">Navegación</p>
            <ul className="space-y-2 text-sm">
              <li><a href="#sobre-mi" className="hover:text-background transition-colors">Sobre mí</a></li>
              <li><a href="#especialidades" className="hover:text-background transition-colors">Especialidades</a></li>
              <li><a href="#blog" className="hover:text-background transition-colors">Blog</a></li>
              <li><a href="#contacto" className="hover:text-background transition-colors">Contacto</a></li>
            </ul>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-background/50 mb-4">Síguenos</p>
            <div className="flex gap-3">
              {[Instagram, Facebook, Youtube, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-background/10 hover:bg-gold hover:text-ink flex items-center justify-center transition-all">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-background/10 flex flex-col sm:flex-row justify-between gap-3 text-xs text-background/50">
          <p>© {new Date().getFullYear()} Dra. Claudia Córdova. Todos los derechos reservados.</p>
          <p>Diseño premium · Hecho con cuidado en Perú</p>
        </div>
      </div>
    </footer>
  );
}