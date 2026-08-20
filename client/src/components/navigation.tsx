import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsMenuOpen(false);
  };

  const navLinkClass = "px-3 py-1.5 rounded-full text-sm font-medium text-ink/70 hover:text-ink hover:bg-mint/60 transition-colors";

  return (
    <nav className="fixed top-3 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8">
      <div className={`relative max-w-6xl mx-auto flex items-center justify-between h-14 pl-6 pr-2 rounded-full border-2 backdrop-blur-md transition-all duration-300 ${
        isScrolled ? 'border-mint bg-paper/85 shadow-[0_10px_30px_-12px_rgba(8,51,47,0.25)]' : 'border-transparent bg-paper/70'
      }`}>
        <button
          onClick={() => scrollToSection('hero')}
          className="text-lg font-semibold text-ink"
        >
          Yahia Hassan
        </button>

        <div className="hidden md:flex items-center gap-1">
          <button onClick={() => scrollToSection('career')} className={navLinkClass}>
            Work
          </button>
          <button onClick={() => scrollToSection('about')} className={navLinkClass}>
            Story
          </button>
          <button onClick={() => scrollToSection('portfolio')} className={navLinkClass}>
            Projects
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="ml-2 bg-accent text-ink px-4 py-1.5 rounded-full text-sm font-semibold hover:brightness-105 transition-all"
          >
            Say hi!
          </button>
        </div>

        <div className="md:hidden">
          <button
            type="button"
            className="text-ink hover:text-primary focus:outline-none p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 right-0 bg-paper rounded-3xl border-2 border-mint shadow-xl p-3 flex flex-col gap-1">
            <button onClick={() => scrollToSection('career')} className="text-ink/80 hover:text-ink hover:bg-mint/60 px-4 py-3 rounded-full text-base font-medium text-left transition-colors">
              Work
            </button>
            <button onClick={() => scrollToSection('about')} className="text-ink/80 hover:text-ink hover:bg-mint/60 px-4 py-3 rounded-full text-base font-medium text-left transition-colors">
              Story
            </button>
            <button onClick={() => scrollToSection('portfolio')} className="text-ink/80 hover:text-ink hover:bg-mint/60 px-4 py-3 rounded-full text-base font-medium text-left transition-colors">
              Projects
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="mt-1 bg-accent text-ink px-4 py-3 rounded-full text-base font-semibold text-center hover:brightness-105 transition-all"
            >
              Say hi!
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
