export default function ForbiddenPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex items-center justify-center">
      <div className="bg-white/5 rounded-2xl border border-white/10 px-8 py-6 max-w-sm text-center space-y-2">
        <h1 className="text-lg font-semibold">Access denied</h1>
        <p className="text-xs text-slate-300">
          Your account does not have permission to view this page.
        </p>
      </div>
    </div>
  );
}
