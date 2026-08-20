import myJourney from "@assets/images/myjourney.png";

export default function AboutSection() {
  return (
    <section className="py-24 bg-mint/35" id="about">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 fade-in">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary mb-3">Story</p>
          <h2 className="text-3xl md:text-5xl font-bold text-ink mb-4 tracking-tight">How I got here</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="fade-in">
            <img
              src={myJourney}
              alt="A winding path showing my journey"
              className="rounded-3xl shadow-[0_20px_50px_-24px_rgba(8,51,47,0.25)] w-full h-auto"
            />
            <p className="font-hand text-2xl text-primary -rotate-2 mt-4 text-center">
              the scenic route →
            </p>
          </div>

          <div className="fade-in">
            <p className="text-xl leading-relaxed text-ink/85 mb-8">
              My path to product management has been non-linear. From managing quality systems on a $45 billion infrastructure project, to co-founding an ad-tech startup, to building AI-assisted sports data generation platforms, each experience taught me that the best products emerge from truly understanding both user needs and business realities.
            </p>

            <blockquote className="font-hand text-3xl md:text-4xl text-secondary leading-tight -rotate-1 max-w-md">
              "the best products emerge from truly understanding users and business realities"
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
