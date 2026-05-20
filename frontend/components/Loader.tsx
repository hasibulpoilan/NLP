export default function Loader() {
  return (
    <div className="flex items-center gap-3">
      <span className="h-3 w-3 rounded-full bg-accent animate-bounce [animation-delay:-0.3s]" />
      <span className="h-3 w-3 rounded-full bg-accent animate-bounce [animation-delay:-0.15s]" />
      <span className="h-3 w-3 rounded-full bg-accent animate-bounce" />
      <p className="text-sm text-muted">Analyzing similarity...</p>
    </div>
  );
}
