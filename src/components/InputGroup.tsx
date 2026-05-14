import type { ChangeEvent } from "react";

interface InputGroupProps {
  name: string;
  label: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  error?: string;
  type?: string;
  isTextArea?: boolean;
  rows?: number;
  className?: string;
}

export function InputGroup({
  name,
  label,
  value,
  onChange,
  error,
  type = "text",
  isTextArea = false,
  rows = 3,
  className = "",
}: InputGroupProps) {
  const InputType = isTextArea ? "textarea" : "input";

  return (
    <div className={className}>
      <label
        htmlFor={name}
        className="mb-2 block text-sm font-medium text-slate-300"
      >
        {label}
      </label>
      <InputType
        autoComplete="off"
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        rows={isTextArea ? rows : undefined}
        type={isTextArea ? undefined : type}
        className={`w-full rounded-lg border bg-white/5 px-3 py-2 text-white placeholder-slate-500 backdrop-blur-sm transition-colors focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20 ${error ? "border-red-500/50" : "border-white/10"
          }`}
      />
      {error && <p className="mt-1 text-sm text-red-400">{error}</p>}
    </div>
  );
}