export function LoadingMessage({ message }: { message: string }) {
  return (
    <div className="flex justify-center py-10">
      <div className="animate-pulse text-violet-400">{message}</div>
    </div>
  );
}