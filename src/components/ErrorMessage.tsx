export function ErrorMessage({ error }: { error: Error | null | string }) {
  if (!error) return null;
  return (
    <div className="mb-4 rounded-lg border border-red-500/30 bg-red-950 p-3 text-red-400">
      {error instanceof Error ? error.message : error}
    </div>
  );
}