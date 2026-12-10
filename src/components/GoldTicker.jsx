import { TrendingUp, Radio, Info } from "lucide-react";

import { formatCurrency } from "../utils/goldCalculation";

export default function GoldTicker({ goldRate }) {
  return (
    <section className="bg-white rounded-2xl border border-stone-200 p-5 sm:p-6 shadow-sm">

      <div className="flex flex-wrap items-center justify-between gap-5">

        {/* Gold Rate Information */}
        <div className="flex items-center gap-4">

          <div className="w-12 h-12 rounded-xl bg-gold-light flex items-center justify-center">
            <TrendingUp size={24} className="text-gold-dark" />
          </div>

          <div>
            <div className="flex items-center gap-2">

              <h2 className="text-sm font-medium text-stone-500">
                Live 22K Gold Rate
              </h2>

              <span className="flex items-center gap-1 text-xs font-semibold text-emerald-600">
                <Radio size={13} className="animate-pulse" />
                LIVE
              </span>

            </div>

            <div className="mt-1 flex items-baseline gap-1">
              <span className="text-2xl sm:text-3xl font-bold text-charcoal tabular-nums">
                {formatCurrency(goldRate * 100)}
              </span>

              <span className="text-sm text-stone-500">
                / gram
              </span>
            </div>

          </div>
        </div>

        {/* Update Information */}
        <div className="text-left sm:text-right">
          <p className="text-sm font-medium text-stone-600">
            Updates every 3 seconds
          </p>

          <p className="mt-1 text-xs text-stone-400">
            Simulated market price
          </p>
        </div>

      </div>

      <div className="mt-5 pt-4 border-t border-stone-100 flex items-center gap-2 text-xs text-stone-500">
        <Info size={15} className="shrink-0" />
        1 Milli = 1 mg of 22K gold. Start purchasing from ₹100.
      </div>

    </section>
  );
}