import hudlsbradar from "@assets/images/hudlsbradar.png";
import hudliq from "@assets/images/hudliq.png";
import controlcastdiagram from "@assets/images/controlcastdiagram.png";
import playbookpad from "@assets/images/playbookpad.png";
import clefreplay from "@assets/images/clefreplay.jpg";

interface Project {
  title: string;
  description: string;
  tags: string[];
  metricValue: string;
  metricUnit: string;
  status: string;
  statusClass: string;
  image: string;
  href?: string;
}

const projects: Project[] = [
  {
    title: "Global Football Event Data Generation Platform",
    description: "Own the roadmap for the global football data platform behind Hudl StatsBomb. In 2025 led its migration to a new stack — 300+ competitions moved, no change to what customers receive, ~$300K a year saved.",
    tags: ["Data Product", "AI/ML"],
    metricValue: "$9M",
    metricUnit: "ARR",
    status: "Live",
    statusClass: "text-green-700",
    image: hudlsbradar
  },
  {
    title: "American Football Event Data Generation Platform",
    description: "Built the data-collection platform behind Hudl's American football product from zero — the data specification, the rule engine and the validation engine collectors use. Took data accuracy from 60% to 95%, then split delivery into two stages so the bulk lands the morning after a game.",
    tags: ["Data Product", "AI/ML"],
    metricValue: "$2M",
    metricUnit: "ARR",
    status: "Live",
    statusClass: "text-green-700",
    image: hudliq
  },
  {
    title: "Digital Out-of-Home Advertising Marketplace",
    description: "Co-founded and led product on a self-service platform connecting advertisers to 100+ screens — 200 buses, Carrefour, Careem cars. 2,000+ customers, $250K annual transaction value, $200K SAFE raised. Closed in 2022.",
    tags: ["E-commerce", "Marketplace"],
    metricValue: "$250K",
    metricUnit: "GMV",
    status: "Sunset",
    statusClass: "text-slate-500",
    image: controlcastdiagram
  },
  {
    title: "Playbook Pad",
    description: "Side project: sketch an American football play and get a broadcast-quality animated diagram back. Built and shipped end to end — spec, app, tests, deployment.",
    tags: ["Side Project", "Product Design"],
    metricValue: "0→1",
    metricUnit: "solo build",
    status: "Live",
    statusClass: "text-green-700",
    image: playbookpad,
    href: "https://playbookpad.com/"
  },
  {
    title: "Detecting broadcast replays",
    description: "Feasibility study: can a general multimodal decision model spot replays from the pixels alone — the failure mode that corrupts tracking data? Ran Cloudflare's Clef over 4,813 frame groups of one match; 46 of 49 detected intervals confirmed, two alternative approaches documented as failures.",
    tags: ["Applied AI", "Research"],
    metricValue: "46/49",
    metricUnit: "intervals",
    status: "Study",
    statusClass: "text-slate-500",
    image: clefreplay,
    href: "/clef/"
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
                <h3 className="text-lg font-bold text-ink mb-2 leading-snug">
                  {project.href ? (
                    <a href={project.href} target="_blank" rel="noopener noreferrer" className="hover:text-primary underline decoration-accent/60 decoration-2 underline-offset-2">
                      {project.title} ↗
                    </a>
                  ) : project.title}
                </h3>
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
