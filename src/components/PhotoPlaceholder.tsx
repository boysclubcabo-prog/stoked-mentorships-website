export default function PhotoPlaceholder({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`relative flex items-center justify-center bg-ink/[0.04] border border-line text-ink/35 ${className}`}
    >
      <span className="tracked-label text-[10px] text-center px-4">{label}</span>
    </div>
  );
}
