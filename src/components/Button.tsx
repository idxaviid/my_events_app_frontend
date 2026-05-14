import clsx from "clsx";

const buttonClasses = {
  base: "rounded-lg cursor-pointer disabled:opacity-50 font-medium transition-all duration-200",
  variants: {
    primary:
      "bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40",
    secondary:
      "bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10 hover:text-white backdrop-blur-sm",
  },
  sizes: {
    default: "px-4 py-2",
    small: "px-3 py-1 text-sm",
  },
};

export function Button({
  children,
  icon,
  variant = "primary",
  size = "default",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  icon?: React.ReactNode;
  variant?: "primary" | "secondary";
  size?: "default" | "small";
}) {
  return (
    <button
      className={clsx(
        buttonClasses.base,
        buttonClasses.variants[variant],
        buttonClasses.sizes[size],
        icon && "flex items-center gap-2"
      )}
      {...props}
    >
      {icon}
      {children}
    </button>
  );
}