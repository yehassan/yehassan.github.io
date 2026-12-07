import { FaLinkedin } from "react-icons/fa";

export default function ContactSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="mesh-dark text-white pt-24 pb-8" id="contact">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center fade-in">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-aqua mb-4">Say hi</p>
          <h2
            className="font-bold mb-6 tracking-tight"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}
          >
            Let's build something.
          </h2>
          <p className="text-white/75 text-lg max-w-xl mx-auto mb-10">
            Always open to product management, innovation, and unlikely ideas.
          </p>

          <a
            href="https://www.linkedin.com/in/yahiaelshall/"
            target="_blank"
            rel="noopener noreferrer"
            className="sticker inline-flex items-center gap-2.5 rounded-full bg-accent text-ink px-8 py-4 text-lg font-bold hover:-translate-y-0.5 transition-transform"
          >
            <FaLinkedin className="h-5 w-5" />
            Say hi on LinkedIn
          </a>
        </div>

        <div className="mt-16 fade-in max-w-md mx-auto">
          <div className="rounded-3xl bg-white/10 p-5 md:p-6">
            <h3 className="text-xl font-semibold mb-1">Stay updated</h3>
            <p className="text-white/70 text-sm mb-4">
              Product notes from the trenches — straight to your inbox.
            </p>
            <div className="bg-white rounded-2xl p-2">
              <iframe
                src="https://yahiahassan.substack.com/embed"
                width="100%"
                height="320"
                style={{ border: 'none', background: 'white' }}
                frameBorder="0"
                scrolling="no"
                title="Newsletter subscription"
              ></iframe>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-white/15 pt-6 pb-2 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/60 text-sm">© 2026 Yahia Hassan</p>

          <div className="flex items-center gap-6">
            <button onClick={() => scrollToSection('career')} className="text-white/60 hover:text-aqua text-sm transition-colors">
              Work
            </button>
            <button onClick={() => scrollToSection('about')} className="text-white/60 hover:text-aqua text-sm transition-colors">
              Story
            </button>
            <button onClick={() => scrollToSection('portfolio')} className="text-white/60 hover:text-aqua text-sm transition-colors">
              Projects
            </button>
          </div>

          <p className="font-hand text-xl text-aqua/80 -rotate-2">
            built with too many iterations
          </p>
        </div>
      </div>
    </section>
  );
}
