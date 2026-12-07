const stats = [
  { value: "$11M", unit: "ARR", caption: "in products fed by the platforms I own" },
  { value: "$700K", unit: "/yr", caption: "collection cost removed, 2025–26" },
  { value: "300+", unit: "", caption: "competitions migrated with no customer-visible change" },
  { value: "60→95%", unit: "", caption: "data accuracy on the American football product" },
];

function StatItem({ value, unit, caption }: { value: string; unit: string; caption: string }) {
  return (
    <div className="flex flex-col gap-1 px-8 shrink-0">
      <span className="text-3xl font-bold text-aqua">
        {value} {unit && <span className="text-lg font-semibold">{unit}</span>}
      </span>
      <span className="text-sm text-mint/70 leading-snug max-w-[16rem]">{caption}</span>
    </div>
  );
}

export default function StatsStrip() {
  return (
    <section className="bg-secondary py-12 md:py-14 overflow-hidden" aria-label="Career highlights">
      <div className="hidden md:grid max-w-6xl mx-auto grid-cols-4 divide-x divide-white/10 px-4 sm:px-6 lg:px-8">
        {stats.map((stat) => (
          <StatItem key={stat.caption} {...stat} />
        ))}
      </div>

      <div className="md:hidden marquee">
        <div className="marquee-track py-1">
          {[...stats, ...stats].map((stat, i) => (
            <StatItem key={`${stat.caption}-${i}`} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
