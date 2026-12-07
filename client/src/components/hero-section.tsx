import { ChevronDown } from "lucide-react";
import heroImage from "@assets/images/heroyahia.jpg";

export default function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="mesh min-h-screen flex items-center relative overflow-hidden pt-28 pb-24" id="hero">
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-14 items-center">
          <div className="fade-in">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-primary mb-6">
              Cairo, Egypt · open to Dubai, Abu Dhabi, Riyadh
            </p>

            <h1
              className="font-bold text-ink leading-[0.95] tracking-[-0.03em] mb-4"
              style={{ fontSize: 'clamp(3.25rem, 10vw, 7.5rem)' }}
            >
              Yahia<br />Hassan
            </h1>

            <p className="font-hand text-2xl md:text-3xl text-accent -rotate-2 inline-block mb-6">
              senior product manager, recovering founder
            </p>

            <p className="text-lg md:text-xl leading-relaxed text-ink/80 max-w-xl mb-10">
              I turn ambiguous, operationally messy problems into products that ship — then keep them honest on quality, cost and delivery.
            </p>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => scrollToSection('career')}
                className="rounded-full border-2 border-ink/15 bg-white/70 px-5 py-2.5 text-sm font-semibold text-ink hover:border-ink/40 transition-colors"
              >
                Where I ship
              </button>
              <button
                onClick={() => scrollToSection('portfolio')}
                className="rounded-full border-2 border-ink/15 bg-white/70 px-5 py-2.5 text-sm font-semibold text-ink hover:border-ink/40 transition-colors"
              >
                What I've built
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="rounded-full border-2 border-ink/15 bg-white/70 px-5 py-2.5 text-sm font-semibold text-ink hover:border-ink/40 transition-colors"
              >
                How I got here
              </button>
            </div>
          </div>

          <div className="fade-in justify-self-center">
            <div className="sticker rounded-3xl rotate-2 bg-white p-3 w-56 sm:w-72 md:w-80 hover:rotate-0 transition-transform duration-300 mx-auto lg:mx-0">
              <img
                src={heroImage}
                alt="Yahia Hassan Professional Photo"
                className="rounded-2xl w-full object-cover aspect-[4/5]"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-primary animate-bounce">
        <ChevronDown className="h-8 w-8" />
      </div>
    </section>
  );
}
