import { clsx } from "clsx";
export default function Button(
  { children, className, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { className?: string }
) {
  return (
    <button
      className={clsx("rounded-xl px-4 py-2 bg-black text-white hover:opacity-90 disabled:opacity-50", className)}
      {...props}
    >{children}</button>
  );
}
