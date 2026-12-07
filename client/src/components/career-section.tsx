import hudlprint from "@assets/images/hudlprint.png";
import wuzzuflogo from "@assets/images/wuzzuflogo.png";
import controlcastlogo1 from "@assets/images/controlcastlogo1.png";

type Metric = { value: string; label: string };

const experiences: {
  headline: string;
  title: string;
  company: string;
  period: string;
  description: string;
  skills: string[];
  image: string;
  metrics: Metric[];
}[] = [
  {
    headline: "Owning the platforms behind the data",
    title: "Senior Product Manager",
    company: "Hudl (from Hudl StatsBomb)",
    period: "2020 – Present",
    description: "Own the roadmap for the two data platforms whose output feeds the customer-facing products and APIs. Led the 2025 migration of all post-match soccer collection — every collector and QA analyst retrained, delivery and quality unchanged — then consolidated duplicate collection across two product lines. Before that, created the American football product from zero: the data specification, the rule engine that governs legal collection sequences, and the validation engine behind it.",
    skills: ["Platform Strategy", "Data Quality", "Migrations", "AI/ML Integration"],
    image: hudlprint,
    metrics: [
      { value: "$11M", label: "ARR in products these platforms feed" },
      { value: "$700K", label: "a year removed in collection cost" },
      { value: "300+", label: "competitions migrated, no customer-visible change" },
      { value: "60→95%", label: "data accuracy on the American football product" },
    ]
  },
  {
    headline: "Shipping a learning marketplace for MENA",
    title: "Product Manager & Head of New Business Lines",
    company: "WUZZUF",
    period: "2019 – 2020",
    description: "Assessed eight possible new business lines against company capability, market and feasibility, with financial models for each and input from every department head — then led the chosen one, a courses platform, from zero to soft launch.",
    skills: ["Market Research", "Business Cases", "0-to-1", "Cross-functional Leadership"],
    image: wuzzuflogo,
    metrics: []
  },
  {
    headline: "The founder scar — 0 to 1, bootstrapped",
    title: "Co-founder & Head of Product",
    company: "Controlcast",
    period: "2017 – 2022",
    description: "Co-founded a self-service digital out-of-home platform where any advertiser could book screens themselves: 200 buses on Amman's municipal routes, Carrefour stores and Careem cars, with Pepsi, Arab Bank and Royal Jordanian as clients. Designed every screen in the product; there was no designer. Raised a $200K SAFE. Company ceased operations in 2022.",
    skills: ["0-to-1", "Product Design", "Commercial", "Entrepreneurial Leadership"],
    image: controlcastlogo1,
    metrics: [
      { value: "2,000+", label: "advertisers served" },
      { value: "$250K", label: "annual transaction value" },
      { value: "100+", label: "screens on the network" },
    ]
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

              {experience.metrics.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-4 mb-6 border-t border-mint pt-5">
                  {experience.metrics.map((metric) => (
                    <div key={metric.label}>
                      <div className="text-2xl font-bold text-primary leading-none">{metric.value}</div>
                      <div className="text-xs text-muted-foreground mt-1.5 leading-snug">{metric.label}</div>
                    </div>
                  ))}
                </div>
              )}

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
