import hudlprint from "@assets/images/hudlprint.png";
import wuzzuflogo from "@assets/images/wuzzuflogo.png";
import controlcastlogo1 from "@assets/images/controlcastlogo1.png";

const experiences = [
  {
    headline: "Teaching machines to watch football",
    title: "Senior Product Manager",
    company: "Hudl (from Hudl Statsbomb)",
    period: "2020 – Present",
    description: "Leading product development on a sports data generation platform that powers a $9M ARR analytics product. Built the platform for American football event data generation that powers a $2M ARR analytics product. Reduced data generation time by 50%.",
    skills: ["Product Strategy", "Agile Development", "Product Design", "AI/ML Integration"],
    image: hudlprint
  },
  {
    headline: "Shipping a learning marketplace for MENA",
    title: "Product Manager & Head of New Business Lines",
    company: "WUZZUF",
    period: "2019 – 2020",
    description: "Delivered the beta of WUZZUF Learning, an online learning marketplace serving 100K+ users in MENA.",
    skills: ["Market Research", "Go-to-Market", "Cross-functional Leadership", "User Research"],
    image: wuzzuflogo
  },
  {
    headline: "The founder scar — 0 to 1, bootstrapped",
    title: "Co-founder & Head of Product",
    company: "Controlcast",
    period: "2017 – 2019",
    description: "Started product management career launching ad-tech startup from 0 to 1 doing an average of $250K+ GMV per year, bootstrapped.",
    skills: ["0-to-1", "Entrepreneurial Leadership", "Business & Product Strategy", "Product Design"],
    image: controlcastlogo1
  }
];

export default function CareerSection() {
  return (
    <section className="mesh py-24" id="career">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 fade-in">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary mb-3">Career</p>
          <h2 className="text-3xl md:text-5xl font-bold text-ink mb-4 tracking-tight">Where I ship impact</h2>
          <p className="text-ink/70 text-lg max-w-2xl mx-auto">
            A non-linear track through infrastructure, startups, and sports data — every stop taught me something I still use.
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((experience) => (
            <div
              key={experience.company}
              className="bg-white rounded-3xl border border-mint shadow-[0_20px_50px_-24px_rgba(8,51,47,0.18)] p-8 hover-scale fade-in"
            >
              <div className="flex flex-col sm:flex-row sm:items-start gap-5 mb-5">
                <div className="sticker shrink-0 w-16 h-16 rounded-2xl bg-white flex items-center justify-center p-2 self-start">
                  <img
                    src={experience.image}
                    alt={`${experience.company} logo`}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-ink">{experience.headline}</h3>
                  <p className="text-primary font-semibold text-sm mt-1.5">
                    {experience.title} · {experience.company}
                  </p>
                  <p className="text-muted-foreground text-sm mt-0.5">{experience.period}</p>
                </div>
              </div>

              <p className="text-ink/75 leading-relaxed mb-5 max-w-3xl">
                {experience.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {experience.skills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-mint/70 text-secondary px-3 py-1 rounded-full text-xs font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
