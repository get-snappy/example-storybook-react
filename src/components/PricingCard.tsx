export interface PricingCardProps {
  tier: string;
  price: string;
  description: string;
  features: string[];
  highlighted?: boolean;
}

export function PricingCard({
  tier,
  price,
  description,
  features,
  highlighted = false,
}: PricingCardProps) {
  return (
    <div
      className={`max-w-sm rounded-2xl border p-6 shadow-sm ${
        highlighted
          ? 'border-indigo-500 bg-indigo-50/40 ring-2 ring-indigo-500/20 dark:bg-indigo-950/40 dark:text-slate-100'
          : 'border-slate-200 bg-white text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100'
      }`}
    >
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">{tier}</h3>
        {highlighted && (
          <span className="rounded-full bg-indigo-600 px-2.5 py-0.5 text-xs font-semibold text-white">
            Most Popular
          </span>
        )}
      </div>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{description}</p>
      <p className="mt-5 flex items-baseline gap-1">
        <span className="text-4xl font-bold tracking-tight">{price}</span>
        <span className="text-sm text-slate-500 dark:text-slate-400">/month</span>
      </p>
      <ul className="mt-6 space-y-2.5 text-sm">
        {features.map((feature) => (
          <li key={feature} className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-indigo-600" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <button
        type="button"
        className={`mt-6 w-full rounded-lg px-4 py-2 text-sm font-semibold ${
          highlighted
            ? 'bg-indigo-600 text-white'
            : 'border border-slate-300 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'
        }`}
      >
        Choose {tier}
      </button>
    </div>
  );
}
