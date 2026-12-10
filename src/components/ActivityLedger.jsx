import {
  History,
  LockKeyhole,
  CheckCircle2,
  XCircle,
  Gift,
  ShieldCheck,
  ShieldAlert,
  ClipboardList,
} from "lucide-react";

import {
  formatCurrency,
  formatMillis,
  formatTime,
} from "../utils/goldCalculation";

const transactionStyles = {
  LOCKED: {
    icon: LockKeyhole,
    color: "text-amber-700 bg-amber-50",
    badge: "bg-amber-50 text-amber-700 border-amber-200",
    title: "Gold rate locked",
  },

  PAID: {
    icon: CheckCircle2,
    color: "text-emerald-700 bg-emerald-50",
    badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
    title: "Gold purchase successful",
  },

  FAILED: {
    icon: XCircle,
    color: "text-red-700 bg-red-50",
    badge: "bg-red-50 text-red-700 border-red-200",
    title: "Payment failed",
  },

  GIFTED: {
    icon: Gift,
    color: "text-rose-700 bg-rose-50",
    badge: "bg-rose-50 text-rose-700 border-rose-200",
    title: "Gold gifted",
  },
};

export default function ActivityLedger({
  ledger,
  totalBought,
  totalGifted,
  milliBalance,
  auditPassed,
}) {
  return (
    <section className="bg-white rounded-2xl border border-stone-200 p-5 sm:p-6 shadow-sm">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">

        <div className="flex items-center gap-3">

          <div className="p-3 rounded-xl bg-stone-100">
            <History size={22} className="text-stone-700" />
          </div>

          <div>
            <h2 className="text-xl font-bold text-charcoal">
              Activity Ledger
            </h2>

            <p className="text-sm text-stone-500">
              Track every golden moment.
            </p>
          </div>

        </div>

        <span className="text-xs font-medium bg-stone-100 text-stone-600 px-3 py-1.5 rounded-full">
          {ledger.length} events
        </span>

      </div>

      {/* Audit Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">

        <div className="bg-emerald-50 rounded-xl p-4">
          <p className="text-xs text-emerald-700">
            Total Millis bought
          </p>

          <h3 className="mt-2 text-xl font-bold text-emerald-800">
            +{formatMillis(totalBought)}
          </h3>
        </div>

        <div className="bg-rose-50 rounded-xl p-4">
          <p className="text-xs text-rose-700">
            Total Millis gifted
          </p>

          <h3 className="mt-2 text-xl font-bold text-rose-800">
            −{formatMillis(totalGifted)}
          </h3>
        </div>

        <div className="bg-gold-light/40 rounded-xl p-4">
          <p className="text-xs text-gold-dark">
            Current Milli balance
          </p>

          <h3 className="mt-2 text-xl font-bold text-gold-dark">
            {formatMillis(milliBalance)}
          </h3>
        </div>

      </div>

      {/* Smart Audit Check */}
      <div
        role="status"
        className={`mt-4 p-4 rounded-xl border flex items-start gap-3 ${
          auditPassed
            ? "bg-emerald-50 border-emerald-200 text-emerald-800"
            : "bg-red-50 border-red-200 text-red-800"
        }`}
      >

        {auditPassed ? (
          <ShieldCheck size={24} className="shrink-0" />
        ) : (
          <ShieldAlert size={24} className="shrink-0" />
        )}

        <div>
          <h3 className="font-semibold">
            Smart Audit Check: {auditPassed ? "Passed" : "Failed"}
          </h3>

          <p className="mt-1 text-sm">
            {formatMillis(totalBought)} −{" "}
            {formatMillis(totalGifted)}{" "}
            {auditPassed ? "=" : "≠"}{" "}
            {formatMillis(milliBalance)} Millis
          </p>

          <p className="mt-1 text-xs">
            {auditPassed
              ? "Your gold balance matches the transaction ledger."
              : "A mismatch has been detected in your gold balance."}
          </p>
        </div>

      </div>

      {/* Transaction History */}
      <div className="mt-6">

        <h3 className="font-semibold text-stone-700 mb-4">
          Recent activity
        </h3>

        {ledger.length === 0 ? (
          <div className="py-12 text-center border border-dashed border-stone-200 rounded-xl">

            <ClipboardList
              size={38}
              className="mx-auto text-stone-300"
            />

            <h4 className="mt-3 font-semibold text-stone-600">
              No activity yet
            </h4>

            <p className="mt-1 text-sm text-stone-400">
              Your purchases and gifts will appear here.
            </p>

          </div>
        ) : (
          <div className="divide-y divide-stone-100 max-h-[480px] overflow-y-auto">

            {ledger.map((entry) => {
              const style = transactionStyles[entry.type];
              const Icon = style.icon;

              return (
                <div
                  key={entry.id}
                  className="flex flex-wrap sm:flex-nowrap items-center gap-3 py-4"
                >

                  {/* Transaction Icon */}
                  <div className={`p-3 rounded-xl ${style.color}`}>
                    <Icon size={20} />
                  </div>

                  {/* Transaction Details */}
                  <div className="flex-1 min-w-0">

                    <h4 className="text-sm font-semibold text-charcoal">
                      {style.title}
                    </h4>

                    <p className="text-xs text-stone-500 mt-1">
                      {entry.type === "GIFTED"
                        ? `Sent to ${entry.recipient}`
                        : `${formatCurrency(entry.amount)} at ${formatCurrency(entry.rate * 100)}/g`}
                    </p>

                    {entry.type === "FAILED" && (
                      <p className="text-xs text-red-500 mt-1">
                        No money deducted
                      </p>
                    )}

                    <p className="text-xs text-stone-400 mt-1">
                      {formatTime(entry.timestamp)}
                    </p>

                  </div>

                  {/* Amount and Status */}
                  <div className="text-right ml-auto">

                    <p
                      className={`text-sm font-bold ${
                        entry.type === "PAID"
                          ? "text-emerald-700"
                          : entry.type === "GIFTED"
                          ? "text-rose-700"
                          : "text-stone-500"
                      }`}
                    >
                      {entry.type === "PAID"
                        ? "+"
                        : entry.type === "GIFTED"
                        ? "−"
                        : ""}

                      {formatMillis(entry.millis)} Millis
                    </p>

                    <span className={`inline-block mt-1 px-2 py-0.5 text-[10px] font-bold rounded-full border ${style.badge}`}>
                      {entry.type}
                    </span>

                  </div>

                </div>
              );
            })}

          </div>
        )}

      </div>

    </section>
  );
}