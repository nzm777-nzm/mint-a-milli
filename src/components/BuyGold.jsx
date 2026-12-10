import {
    ShoppingBag,
    LockKeyhole,
    Clock3,
    LoaderCircle,
    ShieldCheck,
    ArrowRight,
    X,
    Info,
} from "lucide-react";

import {
    formatCurrency,
    formatMillis,
    calculateMillis,
    toPaise,
    MIN_PURCHASE,
} from "../utils/goldCalculation";

export default function BuyGold({
    amount,
    setAmount,
    goldRate,
    cashBalance,
    quote,
    countdown,
    isProcessing,
    lockRate,
    cancelQuote,
    confirmPayment,
}) {
    const quickAmounts = [100, 500, 1000, 2000];

    const amountPaise = toPaise(amount);

    const isValidAmount =
        /^\d+(\.\d{1,2})?$/.test(String(amount).trim()) &&
        Number.isFinite(amountPaise) &&
        amountPaise >= MIN_PURCHASE * 100 &&
        amountPaise <= cashBalance;

    const estimatedMillis = isValidAmount
        ? calculateMillis(amountPaise, goldRate)
        : 0;

    return (
        <section className="bg-white rounded-2xl border border-stone-200 p-5 sm:p-6 shadow-sm">

            {/* Section Header */}
            <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-gold-light">
                    <ShoppingBag size={22} className="text-gold-dark" />
                </div>

                <div>
                    <h2 className="text-xl font-bold text-charcoal">
                        Buy Gold
                    </h2>

                    <p className="text-sm text-stone-500">
                        Start small. Grow your gold.
                    </p>
                </div>
            </div>

            {!quote ? (
                <>
                    {/* Amount Input */}
                    <label
                        htmlFor="purchase-amount"
                        className="block text-sm font-medium text-stone-700 mb-2"
                    >
                        Enter purchase amount
                    </label>

                    <div className="flex items-center border border-stone-300 rounded-xl px-4 focus-within:border-gold focus-within:ring-2 focus-within:ring-gold/20">

                        <span className="text-xl text-stone-500">₹</span>

                        <input
                            id="purchase-amount"
                            type="number"
                            min="100"
                            step="0.01"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            placeholder="100"
                            className="w-full p-4 text-2xl font-semibold outline-none bg-transparent"
                        />

                    </div>

                    <div className="flex justify-between mt-2 text-xs text-stone-500">
                        <span>Minimum ₹100</span>

                        <span>
                            Available: {formatCurrency(cashBalance)}
                        </span>
                    </div>

                    {/* Quick Purchase Amounts */}
                    <div className="grid grid-cols-4 gap-2 mt-5">

                        {quickAmounts.map((value) => (
                            <button
                                key={value}
                                type="button"
                                disabled={value * 100 > cashBalance}
                                onClick={() => setAmount(String(value))}
                                className={`py-2.5 rounded-lg border text-sm font-medium transition-colors disabled:opacity-40 ${Number(amount) === value
                                        ? "bg-gold-light border-gold text-gold-dark"
                                        : "border-stone-200 hover:border-gold hover:bg-gold-light/30"
                                    }`}
                            >
                                ₹{value.toLocaleString("en-IN")}
                            </button>
                        ))}

                    </div>

                    {/* Estimated Gold */}
                    <div className="mt-6 bg-ivory rounded-xl p-4">

                        <p className="text-sm text-stone-500">
                            Estimated gold received
                        </p>

                        <div className="mt-1 text-2xl font-bold text-gold-dark tabular-nums">
                            {formatMillis(estimatedMillis)} Millis
                        </div>

                        <p className="text-xs text-stone-400 mt-2">
                            Based on the current simulated gold rate
                        </p>

                    </div>

                    {/* Proceed Button */}
                    <button
                        type="button"
                        disabled={!isValidAmount || isProcessing}
                        onClick={lockRate}
                        className="mt-6 w-full flex items-center justify-center gap-2 bg-charcoal text-white py-3.5 rounded-xl font-semibold hover:bg-stone-800 transition-colors disabled:opacity-40"
                    >
                        Proceed to Pay
                        <ArrowRight size={18} />
                    </button>

                    {amount !== "" && !isValidAmount && (
                        <p className="text-xs text-red-600 mt-2">
                            {amountPaise > cashBalance
                                ? "Insufficient cash balance."
                                : "Enter a valid amount of at least ₹100."}
                        </p>
                    )}

                </>
            ) : (
                <>
                    {/* Rate Lock Status */}
                    <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">

                        <div className="flex items-center justify-between gap-3">

                            <div className="flex items-center gap-2 text-amber-800">
                                <LockKeyhole size={18} />

                                <span className="font-semibold text-sm">
                                    {isProcessing
                                        ? "Rate secured"
                                        : "Gold rate locked"}
                                </span>
                            </div>

                            {!isProcessing && (
                                <div
                                    className={`flex items-center gap-1 font-bold tabular-nums ${countdown <= 3
                                            ? "text-red-600"
                                            : "text-amber-700"
                                        }`}
                                >
                                    <Clock3 size={17} />
                                    {countdown}s
                                </div>
                            )}

                        </div>

                        {/* Countdown Progress Bar */}
                        {!isProcessing && (
                            <div className="mt-3 h-2 bg-amber-100 rounded-full overflow-hidden">
                                <div
                                    className={`h-full rounded-full transition-all duration-300 ${countdown <= 3
                                            ? "bg-red-500"
                                            : "bg-gold"
                                        }`}
                                    style={{
                                        width: `${(countdown / 10) * 100}%`,
                                    }}
                                />
                            </div>
                        )}

                        <p className="text-xs text-amber-700 mt-3">
                            {isProcessing
                                ? "Your accepted rate is protected during payment."
                                : "Confirm payment before the countdown expires."}
                        </p>

                    </div>

                    {/* Transparent Purchase Summary */}
                    <div className="mt-5 border border-stone-200 rounded-xl p-4">

                        <div className="flex items-center gap-2 mb-4">
                            <ShieldCheck
                                size={18}
                                className="text-emerald-600"
                            />

                            <h3 className="font-semibold">
                                Transparent purchase summary
                            </h3>
                        </div>

                        <div className="space-y-3 text-sm">

                            <div className="flex justify-between">
                                <span className="text-stone-500">
                                    Purchase amount
                                </span>

                                <span className="font-medium">
                                    {formatCurrency(quote.amount)}
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-stone-500">
                                    Locked gold rate
                                </span>

                                <span className="font-medium">
                                    {formatCurrency(quote.rate * 100)}/g
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-stone-500">
                                    Gold received
                                </span>

                                <span className="font-semibold text-gold-dark">
                                    {formatMillis(quote.millis)} Millis
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-stone-500">
                                    Simulated fees
                                </span>

                                <span className="font-medium text-emerald-600">
                                    ₹0.00
                                </span>
                            </div>

                            <div className="border-t border-stone-200 pt-3 flex justify-between">

                                <span className="font-semibold">
                                    Total payable
                                </span>

                                <span className="text-lg font-bold">
                                    {formatCurrency(quote.amount)}
                                </span>

                            </div>

                        </div>
                    </div>

                    {/* Payment Processing */}
                    {isProcessing ? (
                        <div
                            role="status"
                            className="mt-5 bg-stone-50 border border-stone-200 rounded-xl p-5 text-center"
                        >

                            <LoaderCircle
                                size={32}
                                className="animate-spin mx-auto text-gold-dark"
                            />

                            <h3 className="font-semibold mt-3">
                                Processing your payment...
                            </h3>

                            <p className="text-sm text-stone-500 mt-2">
                                Simulating bank / UPI verification.
                                This takes approximately 12 seconds.
                            </p>

                            <p className="text-xs text-stone-400 mt-2">
                                Please do not refresh the page.
                            </p>

                        </div>
                    ) : (
                        <div className="mt-5 flex gap-3">

                            <button
                                type="button"
                                onClick={cancelQuote}
                                className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-stone-300 hover:bg-stone-50 transition-colors"
                            >
                                <X size={17} />
                                Cancel
                            </button>

                            <button
                                type="button"
                                onClick={confirmPayment}
                                disabled={countdown <= 0}
                                className="flex-1 flex items-center justify-center gap-2 bg-charcoal text-white py-3 rounded-xl font-semibold hover:bg-stone-800 transition-colors disabled:opacity-40"
                            >
                                <LockKeyhole size={17} />
                                Confirm Pay
                            </button>

                        </div>
                    )}

                </>
            )}

            {/* Simulation Disclaimer */}
            <div className="mt-5 flex items-start gap-2 text-xs text-stone-400">

                <Info size={15} className="shrink-0" />

                <p>
                    This is a demonstration. No real money or gold is
                    transferred. Actual taxes and charges are not included.
                </p>

            </div>

        </section>
    );
}