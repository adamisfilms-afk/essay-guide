const STATS = [
  { value: "8,000+", label: "Downloads" },
  { value: "100,000+", label: "YouTube views" },
  { value: "100+", label: "5-star reviews" },
];

export function StatsRow() {
  return (
    <section data-ga-section="stats" className="border-y border-line bg-surface-2">
      <div className="mx-auto grid max-w-[1120px] grid-cols-1 gap-6 px-4 py-10 sm:px-6 sm:grid-cols-3">
        {STATS.map((stat) => (
          <div key={stat.label} className="flex flex-col items-center gap-1 text-center">
            <span className="text-3xl font-extrabold text-brand-700 sm:text-4xl">
              {stat.value}
            </span>
            <span className="text-sm text-ink-600">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
