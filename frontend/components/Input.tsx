export default function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input className="w-full rounded-xl border px-3 py-2 outline-none focus:ring" {...props} />;
}
