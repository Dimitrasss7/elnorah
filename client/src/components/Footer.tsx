import logoImg from "@assets/IMG_4795_1766680566794.JPG";
import { Youtube, Instagram, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black/40 border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-4 mb-4">
              <img 
                src={logoImg} 
                alt="Logo" 
                className="w-12 h-12 rounded-full border border-primary/20" 
              />
              <span className="text-2xl font-serif font-bold text-primary">ELNORAH</span>
            </div>
            <p className="text-muted-foreground text-sm max-w-xs">
              Путь к осознанию себя через магию, таро и глубокие медитации. Открой свою истинную силу.
            </p>
          </div>

          <div className="flex gap-6">
            {[
              { icon: Youtube, href: "#", label: "YouTube" },
              { icon: Instagram, href: "#", label: "Instagram" },
              { icon: MessageCircle, href: "#", label: "Telegram" },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all duration-300"
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground/60">
          <p>© {new Date().getFullYear()} ELNORAH. Все права защищены.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary transition-colors">Политика конфиденциальности</a>
            <a href="#" className="hover:text-primary transition-colors">Договор оферты</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
