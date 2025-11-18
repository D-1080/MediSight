export default function ForbiddenPage() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white/10 p-6 rounded-2xl text-center space-y-2">
        <h1 className="text-lg font-semibold">Access denied</h1>
        <p className="text-xs text-slate-400">
          You do not have permission to view this page.
        </p>
      </div>
    </div>
  );
}
