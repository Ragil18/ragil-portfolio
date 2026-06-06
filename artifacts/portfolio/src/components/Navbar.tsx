import { useState, useEffect } from "react";
import { Link } from "wouter";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Simple scroll spy
      const sections = ["hero", "about", "projects", "skills", "experience", "contact"];
      for (const section of sections.reverse()) {
        const el = document.getElementById(section);
        if (el && window.scrollY >= el.offsetTop - 200) {
          setActiveSection(section);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({ top: el.offsetTop - 80, behavior: "smooth" });
    }
  };

  const navLinks = [
    { id: "about", label: "// ABOUT" },
    { id: "projects", label: "// PROJECTS" },
    { id: "skills", label: "// SKILLS" },
    { id: "experience", label: "// EXPERIENCE" },
    { id: "contact", label: "// CONTACT" },
  ];

  return (
    <nav 
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b border-transparent",
        scrolled ? "bg-background/80 backdrop-blur-md border-border/50 py-3" : "bg-transparent py-5"
      )}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div 
          className="font-mono font-bold text-xl tracking-tighter cursor-pointer text-primary"
          onClick={() => scrollTo("hero")}
        >
          RAGIL<span className="text-foreground">.OS</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className={cn(
                "font-mono text-xs tracking-widest transition-colors hover:text-primary",
                activeSection === link.id ? "text-primary font-bold" : "text-muted-foreground"
              )}
            >
              {link.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
