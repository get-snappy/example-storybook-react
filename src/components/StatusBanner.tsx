export interface StatusBannerProps {
  tone: 'info' | 'success' | 'warning';
  title: string;
  message: string;
  showTimestamp?: boolean;
}

const TONE_STYLES: Record<StatusBannerProps['tone'], string> = {
  info: 'border-sky-200 bg-sky-50 text-sky-900',
  success: 'border-emerald-200 bg-emerald-50 text-emerald-900',
  warning: 'border-amber-200 bg-amber-50 text-amber-900',
};

export function StatusBanner({ tone, title, message, showTimestamp = false }: StatusBannerProps) {
  return (
    <div className={`max-w-xl rounded-xl border p-4 ${TONE_STYLES[tone]}`}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h4 className="text-sm font-semibold">{title}</h4>
          <p className="mt-1 text-sm opacity-90">{message}</p>
        </div>
        {showTimestamp && (
          <span
            data-testid="live-timestamp"
            className="shrink-0 rounded bg-white/70 px-2 py-0.5 font-mono text-xs"
          >
            {new Date().toISOString()}
          </span>
        )}
      </div>
    </div>
  );
}
