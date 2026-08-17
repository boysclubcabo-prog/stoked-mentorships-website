export default function PhotoPlaceholder({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`relative flex items-center justify-center bg-gradient-to-br from-blue/80 via-ink to-olive/70 text-cream/70 ${className}`}
    >
      <span className="tracked-label text-xs text-center px-4">{label}</span>
    </div>
  );
}
