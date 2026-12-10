import { Wallet as WalletIcon, Coins } from "lucide-react";

import {
  formatCurrency,
  formatMillis,
} from "../utils/goldCalculation";

export default function Wallet({
  cashBalance,
  milliBalance,
  goldRate,
}) {
  const estimatedGoldValue = Math.round(
    (milliBalance * goldRate) / 1000
  );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

      {/* Cash Wallet */}
      <div className="relative overflow-hidden rounded-2xl bg-charcoal p-6 text-white">

        <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-white/5" />

        <div className="relative">
          <div className="flex items-center justify-between">
            <span className="text-sm text-stone-300">
              Available cash
            </span>

            <div className="p-3 rounded-xl bg-white/10">
              <WalletIcon size={22} />
            </div>
          </div>

          <h2 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight">
            {formatCurrency(cashBalance)}
          </h2>

          <p className="mt-3 text-sm text-stone-400">
            Available for gold purchases
          </p>
        </div>

      </div>

      {/* Gold Wallet */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#FFF7DA] to-[#E9CB76] p-6 border border-[#E6D298]">

        <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-white/20" />

        <div className="relative">
          <div className="flex items-center justify-between">

            <span className="text-sm font-medium text-[#80601B]">
              Your gold balance
            </span>

            <div className="p-3 rounded-xl bg-white/50">
              <Coins size={22} className="text-[#80601B]" />
            </div>

          </div>

          <h2 className="mt-4 text-3xl sm:text-4xl font-semibold text-[#59400D]">
            {formatMillis(milliBalance)}

            <span className="text-lg font-medium ml-2">
              Millis
            </span>
          </h2>

          <p className="mt-3 text-sm text-[#80601B]">
            Estimated value: {formatCurrency(estimatedGoldValue)}
          </p>

        </div>
      </div>

    </div>
  );
}