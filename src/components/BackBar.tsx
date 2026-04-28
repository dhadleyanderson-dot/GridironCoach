interface Props {
  title: string;
  onBack: () => void;
  subtitle?: string;
}

export default function BackBar({ title, onBack, subtitle }: Props) {
  return (
    <div className="flex items-center gap-3 px-5 py-3">
      <button
        onClick={onBack}
        className="w-9 h-9 rounded-full bg-ink-100 hover:bg-ink-200 grid place-items-center text-ink-700"
        aria-label="Back"
      >
        ‹
      </button>
      <div>
        <h1 className="text-[22px] font-bold leading-tight">{title}</h1>
        {subtitle && <p className="text-sm text-ink-500">{subtitle}</p>}
      </div>
    </div>
  );
}
