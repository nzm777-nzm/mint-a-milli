import { useState } from "react";
import { Gift, Send, Coins, Heart } from "lucide-react";

import {
  formatMillis,
  formatCurrency,
} from "../utils/goldCalculation";

export default function GiftGold({
  milliBalance,
  goldRate,
  giftGold,
}) {
  const [recipient, setRecipient] = useState("");
  const [giftAmount, setGiftAmount] = useState("");

  const numericAmount = Number(giftAmount);
  const giftUnits = Math.round(numericAmount * 100);

  const isValidGift =
    recipient.trim() !== "" &&
    /^\d+(\.\d{1,2})?$/.test(giftAmount.trim()) &&
    Number.isFinite(numericAmount) &&
    giftUnits > 0 &&
    giftUnits <= milliBalance;

  const estimatedValue = isValidGift
    ? Math.round((giftUnits * goldRate) / 1000)
    : 0;

  function handleGift(event) {
    event.preventDefault();

    if (!isValidGift) return;

    const completed = giftGold(recipient, giftAmount);

    if (completed) {
      setRecipient("");
      setGiftAmount("");
    }
  }

  return (
    <section className="bg-white rounded-2xl border border-stone-200 p-5 sm:p-6 shadow-sm">

      {/* Header */}
      <div className="flex items-center gap-3 mb-6">

        <div className="p-3 rounded-xl bg-rose-50">
          <Gift size={22} className="text-rose-500" />
        </div>

        <div>
          <h2 className="text-xl font-bold text-charcoal">
            Gift Gold
          </h2>

          <p className="text-sm text-stone-500">
            Make someone's moment golden.
          </p>
        </div>

      </div>

      {/* Available Gold */}
      <div className="bg-gold-light/40 border border-gold/20 rounded-xl p-4 flex items-center justify-between gap-3">

        <div>
          <p className="text-sm text-stone-600">
            Available to gift
          </p>

          <h3 className="text-2xl font-bold text-gold-dark mt-1">
            {formatMillis(milliBalance)} Millis
          </h3>
        </div>

        <Coins size={28} className="text-gold-dark" />

      </div>

      <form onSubmit={handleGift} className="mt-6 space-y-5">

        {/* Recipient */}
        <div>
          <label
            htmlFor="recipient"
            className="block text-sm font-medium text-stone-700 mb-2"
          >
            Recipient's name
          </label>

          <input
            id="recipient"
            type="text"
            value={recipient}
            maxLength={60}
            onChange={(e) => setRecipient(e.target.value)}
            placeholder="Enter friend's name"
            className="w-full border border-stone-300 rounded-xl p-3.5 outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
          />
        </div>

        {/* Gift Amount */}
        <div>
          <label
            htmlFor="gift-amount"
            className="block text-sm font-medium text-stone-700 mb-2"
          >
            Gold amount
          </label>

          <div className="flex items-center border border-stone-300 rounded-xl px-4 focus-within:border-gold focus-within:ring-2 focus-within:ring-gold/20">

            <input
              id="gift-amount"
              type="number"
              min="0.01"
              step="0.01"
              value={giftAmount}
              onChange={(e) => setGiftAmount(e.target.value)}
              placeholder="0.00"
              className="w-full min-w-0 py-4 text-xl font-semibold outline-none bg-transparent"
            />

            <span className="text-sm text-stone-500">
              Millis
            </span>

          </div>

          <div className="flex justify-between mt-2 text-xs text-stone-500">

            <span>Minimum 0.01 Milli</span>

            <button
              type="button"
              disabled={milliBalance === 0}
              onClick={() =>
                setGiftAmount(formatMillis(milliBalance))
              }
              className="font-semibold text-gold-dark disabled:opacity-40"
            >
              Gift maximum
            </button>

          </div>

          {giftUnits > milliBalance && (
            <p className="mt-2 text-xs text-red-600">
              Insufficient Milli balance.
            </p>
          )}

        </div>

        {/* Gift Value */}
        <div className="bg-ivory rounded-xl p-4">

          <p className="text-sm text-stone-500">
            Estimated gift value
          </p>

          <h3 className="mt-1 text-xl font-bold text-gold-dark">
            {formatCurrency(estimatedValue)}
          </h3>

          <p className="mt-2 text-xs text-stone-400">
            Based on the current simulated gold rate.
          </p>

        </div>

        {/* Gift Button */}
        <button
          type="submit"
          disabled={!isValidGift}
          className="w-full flex items-center justify-center gap-2 bg-charcoal text-white py-3.5 rounded-xl font-semibold hover:bg-stone-800 transition-colors disabled:opacity-40"
        >
          <Send size={18} />
          Send Gold Gift
        </button>

      </form>

      {/* Empty Wallet Message */}
      {milliBalance === 0 && (
        <p className="mt-4 text-sm text-amber-700 bg-amber-50 p-3 rounded-lg">
          Purchase some gold to send your first gift.
        </p>
      )}

      <div className="mt-5 flex items-center gap-2 text-xs text-stone-400">
        <Heart size={15} className="text-rose-400 shrink-0" />
        A little gold can make a big memory.
      </div>

    </section>
  );
}