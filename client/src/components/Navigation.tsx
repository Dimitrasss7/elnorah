import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import logoImg from "@assets/IMG_4795_1766680566794.JPG";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Философия", href: "#philosophy" },
    { label: "Об авторе", href: "#about" },
    { label: "Отзывы", href: "#testimonials" },
    { label: "Контакты", href: "#contact" },
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b border-transparent",
        scrolled ? "bg-black/80 backdrop-blur-md border-white/10 py-3" : "bg-transparent py-6"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative overflow-hidden rounded-full border border-primary/30 w-10 h-10 md:w-12 md:h-12 transition-transform duration-500 group-hover:scale-105 group-hover:border-primary">
            <img src={logoImg} alt="ELNORAH Logo" className="w-full h-full object-cover" />
          </div>
          <span className="text-xl md:text-2xl font-serif font-bold tracking-widest text-primary gold-text">
            ELNORAH
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleScrollTo(e, link.href)}
              className="text-sm font-medium tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://elnorah.getcourse.ru/kurs"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2 rounded-full border border-primary/50 text-primary hover:bg-primary hover:text-black transition-all duration-300 text-sm font-medium tracking-wide uppercase"
          >
            Курсы
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-foreground p-2"
        >
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "fixed inset-0 bg-black/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center gap-8 transition-all duration-500 md:hidden",
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      >
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            onClick={(e) => handleScrollTo(e, link.href)}
            className="text-2xl font-serif text-foreground/80 hover:text-primary transition-colors"
          >
            {link.label}
          </a>
        ))}
        <a
          href="https://elnorah.getcourse.ru/kurs"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 px-8 py-3 rounded-full bg-primary text-black font-bold tracking-widest uppercase hover:bg-primary/90 transition-all"
        >
          Курсы
        </a>
      </div>
    </nav>
  );
}
