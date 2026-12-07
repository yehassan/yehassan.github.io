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
            <p className="text-xl leading-relaxed text-ink/85 mb-6">
              Ten years in, the path still looks non-linear: a family market-research firm run with my father, quality and
              reporting systems on a $45B infrastructure programme in Doha, a 0→1 ad-tech startup I co-founded, four months
              at dubizzle shipping Pay &amp; Ship, and now the data platforms behind Hudl's football products.
            </p>

            <p className="text-lg leading-relaxed text-ink/75 mb-8">
              What connects them is the same instinct — take something ambiguous and operationally messy, work out what
              actually matters, and ship something people use. I started as a founder, so I read product decisions as
              business decisions, and I go deep enough to prototype the risky parts myself.
            </p>

            <blockquote className="font-hand text-3xl md:text-4xl text-secondary leading-tight -rotate-1 max-w-md">
              "make the messy thing work, then make it trustworthy"
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
