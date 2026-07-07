export default function PlaceholderImage({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`flex items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10 border border-border text-center px-4 ${className}`}
    >
      <div>
        <p className="text-sm font-medium text-muted">Photo coming soon</p>
        <p className="text-xs text-muted/70 mt-1">{label}</p>
      </div>
    </div>
  );
}
