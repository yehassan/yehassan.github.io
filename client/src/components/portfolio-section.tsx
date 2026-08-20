import hudlsbradar from "@assets/images/hudlsbradar.png";
import hudliq from "@assets/images/hudliq.png";
import controlcastdiagram from "@assets/images/controlcastdiagram.png";

const projects = [
  {
    title: "Global Football Event Data Generation Platform",
    description: "Led development of Global football event data generation app that provides all event data for Hudl Statsbomb.",
    tags: ["Data Product", "AI/ML"],
    metricValue: "$9M",
    metricUnit: "ARR",
    status: "Live",
    statusClass: "text-green-700",
    image: hudlsbradar
  },
  {
    title: "American Football Event Data Generation Platform",
    description: "Led development of American football event data generation app that provides all FBS, FCS, and NFL event data for HudlIQ.",
    tags: ["Data Product", "AI/ML"],
    metricValue: "$2M",
    metricUnit: "ARR",
    status: "Live",
    statusClass: "text-green-700",
    image: hudliq
  },
  {
    title: "Digital Out-of-Home Advertising Marketplace",
    description: "Co-founded, bootstrapped, and led product on a marketplace platform connecting 100+ digital out of home screens with 2000+ customers. Shutdown after four years.",
    tags: ["E-commerce", "Marketplace"],
    metricValue: "$250K",
    metricUnit: "GMV",
    status: "Sunset",
    statusClass: "text-slate-500",
    image: controlcastdiagram
  }
];

export default function PortfolioSection() {
  return (
    <section className="py-24 bg-white" id="portfolio">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 fade-in">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary mb-3">Portfolio</p>
          <h2 className="text-3xl md:text-5xl font-bold text-ink mb-4 tracking-tight">Things I've built</h2>
          <p className="text-ink/70 text-lg max-w-2xl mx-auto">
            Products that made money, moved markets, or taught me an expensive lesson.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group bg-paper rounded-3xl border border-mint overflow-hidden hover-scale fade-in flex flex-col"
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={project.image}
                  alt={`${project.title} interface`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-aqua/20 mix-blend-multiply" />
                <span className={`sticker absolute top-3 right-3 rotate-2 inline-flex items-center rounded-full bg-white px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider ${project.statusClass}`}>
                  {project.status}
                </span>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <div className="text-3xl font-bold text-primary mb-1">
                  {project.metricValue} <span className="text-lg font-semibold">{project.metricUnit}</span>
                </div>
                <h3 className="text-lg font-bold text-ink mb-2 leading-snug">{project.title}</h3>
                <p className="text-sm text-ink/70 leading-relaxed mb-4 flex-1">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-mint/70 text-secondary px-2.5 py-1 rounded-full text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
