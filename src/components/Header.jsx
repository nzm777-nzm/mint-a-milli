import { Coins, ShieldCheck, ShieldAlert } from "lucide-react";

export default function Header({ auditPassed }) {
  return (
    <header className="sticky top-0 z-50 border-b border-stone-200 bg-white/95 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-3">

        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-gold flex items-center justify-center">
            <Coins size={24} className="text-white" />
          </div>

          <div>
            <h1 className="text-xl font-bold tracking-tight text-charcoal">
              mint<span className="text-gold-dark">amilli</span>
            </h1>

            <p className="text-xs text-stone-500">
              Small gold. Big moments.
            </p>
          </div>
        </div>

        {/* Live Audit Badge */}
        <div
          role="status"
          className={`flex items-center gap-2 px-3 py-2 rounded-full border text-xs sm:text-sm font-medium ${
            auditPassed
              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
              : "bg-red-50 text-red-700 border-red-200"
          }`}
        >
          {auditPassed ? (
            <ShieldCheck size={17} />
          ) : (
            <ShieldAlert size={17} />
          )}

          <span>
            Audit: {auditPassed ? "Passed" : "Failed"}
          </span>
        </div>

      </div>
    </header>
  );
}