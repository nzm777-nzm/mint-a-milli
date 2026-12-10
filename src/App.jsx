import { CheckCircle2, AlertCircle } from "lucide-react";

import Header from "./components/Header";
import Wallet from "./components/Wallet";
import GoldTicker from "./components/GoldTicker";
import BuyGold from "./components/BuyGold";
import GiftGold from "./components/GiftGold";
import ActivityLedger from "./components/ActivityLedger";

import useGoldWallet from "./hooks/useGoldWallet";

function App() {
  const wallet = useGoldWallet();

  return (
    <div className="min-h-screen bg-ivory">

      <Header auditPassed={wallet.auditPassed} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-5">

        {/* Welcome Section */}
        <section>

          <div className="inline-flex items-center gap-2 bg-gold-light/50 text-gold-dark px-3 py-1 rounded-full text-xs font-semibold mb-3">
            YOUR DIGITAL GOLD WALLET
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-charcoal">
            Make every Milli count.
          </h2>

          <p className="mt-2 text-stone-500 text-sm sm:text-base">
            Buy, own and gift 22K gold, one Milli at a time.
          </p>

        </section>

        {/* Wallet */}
        <Wallet
          cashBalance={wallet.cashBalance}
          milliBalance={wallet.milliBalance}
          goldRate={wallet.goldRate}
        />

        {/* Live Gold Price */}
        <GoldTicker goldRate={wallet.goldRate} />

        {/* Error Feedback */}
        {wallet.error && (
          <div
            role="alert"
            className="flex items-center gap-3 bg-red-50 border border-red-200 text-red-700 rounded-xl p-4"
          >
            <AlertCircle size={20} className="shrink-0" />

            <p className="text-sm font-medium">
              {wallet.error}
            </p>
          </div>
        )}

        {/* Success Feedback */}
        {wallet.success && (
          <div
            role="status"
            className="flex items-center gap-3 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl p-4"
          >
            <CheckCircle2 size={20} className="shrink-0" />

            <p className="text-sm font-medium">
              {wallet.success}
            </p>
          </div>
        )}

        {/* Buy and Gift Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">

          <BuyGold
            amount={wallet.amount}
            setAmount={wallet.setAmount}
            goldRate={wallet.goldRate}
            cashBalance={wallet.cashBalance}
            quote={wallet.quote}
            countdown={wallet.countdown}
            isProcessing={wallet.isProcessing}
            lockRate={wallet.lockRate}
            cancelQuote={wallet.cancelQuote}
            confirmPayment={wallet.confirmPayment}
          />

          <GiftGold
            milliBalance={wallet.milliBalance}
            goldRate={wallet.goldRate}
            giftGold={wallet.giftGold}
          />

        </div>

        {/* Activity Ledger */}
        <ActivityLedger
          ledger={wallet.ledger}
          totalBought={wallet.totalBought}
          totalGifted={wallet.totalGifted}
          milliBalance={wallet.milliBalance}
          auditPassed={wallet.auditPassed}
        />

      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-4 py-6 text-center text-xs text-stone-400">
        Mint a Milli · Interview Project · Simulated Transactions Only
      </footer>

    </div>
  );
}

export default App;