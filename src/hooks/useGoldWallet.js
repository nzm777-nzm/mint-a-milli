import { useState, useEffect, useRef } from "react";

import {
    MIN_PURCHASE,
    INITIAL_CASH,
    INITIAL_GOLD,
    RATE_UPDATE_INTERVAL,
    RATE_LOCK_DURATION,
    PAYMENT_DELAY,
    PAYMENT_FAILURE_RATE,
    generateGoldRate,
    generateTransactionId,
    calculateMillis,
    toPaise,
    formatMillis,
} from "../utils/goldCalculation";

export default function useGoldWallet() {
    // Wallet state
    const [wallet, setWallet] = useState({
        cash: INITIAL_CASH,
        gold: INITIAL_GOLD,
        ledger: [],
    });

    // Synchronous wallet reference
    const walletRef = useRef(wallet);

    // Update wallet state and reference together
    function updateWallet(updater) {
        const nextWallet = updater(walletRef.current);

        walletRef.current = nextWallet;
        setWallet(nextWallet);
    }

    // Live gold rate
    const [goldRate, setGoldRate] = useState(7200);

    // Purchase state
    const [amount, setAmount] = useState("");
    const [quote, setQuote] = useState(null);
    const [countdown, setCountdown] = useState(0);
    const [isProcessing, setIsProcessing] = useState(false);

    // User feedback
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Prevent duplicate payments
    const paymentGuard = useRef(false);
    const paymentTimer = useRef(null);
    const quoteRef = useRef(null);

    // Create ledger entry
    function createEntry(type, details = {}) {
        return {
            id: generateTransactionId(),
            type,
            timestamp: Date.now(),
            ...details,
        };
    }

    // Update live gold rate every 3 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setGoldRate(generateGoldRate());
        }, RATE_UPDATE_INTERVAL);

        return () => clearInterval(interval);
    }, []);

    // Rate lock countdown
    useEffect(() => {
        if (!quote || isProcessing) return;

        const interval = setInterval(() => {
            // Ignore outdated quote timers
            if (
                quoteRef.current?.id !== quote.id ||
                paymentGuard.current
            ) {
                return;
            }

            const remaining = Math.max(
                0,
                Math.ceil((quote.expiresAt - Date.now()) / 1000)
            );

            setCountdown(remaining);

            if (remaining === 0) {
                quoteRef.current = null;

                setQuote(null);
                setSuccess("");
                setError(
                    "Rate lock expired. Please request a fresh quote."
                );
            }
        }, 100);

        return () => clearInterval(interval);
    }, [quote, isProcessing]);

    // Clean up payment timer on unmount
    useEffect(() => {
        return () => clearTimeout(paymentTimer.current);
    }, []);

    // Lock current gold rate
    function lockRate() {
        if (paymentGuard.current || quoteRef.current) return;

        setError("");
        setSuccess("");

        const numericAmount = Number(amount);
        const amountPaise = toPaise(amount);

        if (
            !/^\d+(\.\d{1,2})?$/.test(String(amount).trim()) ||
            !Number.isFinite(numericAmount) ||
            !Number.isSafeInteger(amountPaise) ||
            numericAmount < MIN_PURCHASE
        ) {
            setError(
                "Enter at least ₹100 with a maximum of 2 decimal places."
            );
            return;
        }

        if (amountPaise > walletRef.current.cash) {
            setError("Insufficient cash balance.");
            return;
        }

        const newQuote = {
            id: generateTransactionId(),
            amount: amountPaise,
            rate: goldRate,
            millis: calculateMillis(amountPaise, goldRate),
            expiresAt: Date.now() + RATE_LOCK_DURATION,
        };

        quoteRef.current = newQuote;

        setQuote(newQuote);
        setCountdown(RATE_LOCK_DURATION / 1000);

        const entry = createEntry("LOCKED", {
            quoteId: newQuote.id,
            amount: newQuote.amount,
            rate: newQuote.rate,
            millis: newQuote.millis,
        });

        updateWallet((previous) => ({
            ...previous,
            ledger: [entry, ...previous.ledger],
        }));
    }

    // Cancel locked quote
    function cancelQuote() {
        if (paymentGuard.current) return;

        quoteRef.current = null;

        setQuote(null);
        setCountdown(0);
        setError("");
        setSuccess("");
    }

    // Confirm and simulate payment
    function confirmPayment() {
        if (paymentGuard.current) return;

        const activeQuote = quoteRef.current;

        if (!activeQuote) {
            setError("Please lock a gold rate first.");
            return;
        }

        // Validate actual expiration time
        if (Date.now() >= activeQuote.expiresAt) {
            quoteRef.current = null;

            setQuote(null);
            setCountdown(0);
            setSuccess("");
            setError(
                "Quote expired. Please request a fresh rate."
            );

            return;
        }

        if (activeQuote.amount > walletRef.current.cash) {
            setError("Insufficient cash balance.");
            return;
        }

        // Synchronous guard prevents rapid double-clicks
        paymentGuard.current = true;

        setIsProcessing(true);
        setError("");
        setSuccess("");

        // Preserve the accepted rate during processing
        const paymentQuote = { ...activeQuote };

        paymentTimer.current = setTimeout(() => {
            const hasFailed =
                Math.random() < PAYMENT_FAILURE_RATE;

            setError("");
            setSuccess("");

            if (hasFailed) {
                const entry = createEntry("FAILED", {
                    quoteId: paymentQuote.id,
                    amount: paymentQuote.amount,
                    rate: paymentQuote.rate,
                    millis: paymentQuote.millis,
                    reason: "Simulated bank or UPI failure",
                });

                // Failed payments do not modify balances
                updateWallet((previous) => ({
                    ...previous,
                    ledger: [entry, ...previous.ledger],
                }));

                setError(
                    "Payment failed. No money was deducted. Please try again."
                );
            } else {
                const entry = createEntry("PAID", {
                    quoteId: paymentQuote.id,
                    amount: paymentQuote.amount,
                    rate: paymentQuote.rate,
                    millis: paymentQuote.millis,
                });

                // Update cash, gold and ledger together
                updateWallet((previous) => ({
                    cash: previous.cash - paymentQuote.amount,
                    gold: previous.gold + paymentQuote.millis,
                    ledger: [entry, ...previous.ledger],
                }));

                setSuccess(
                    `Purchase successful! ${formatMillis(
                        paymentQuote.millis
                    )} Millis added to your wallet.`
                );

                setAmount("");
            }

            // Reset payment state
            quoteRef.current = null;

            setQuote(null);
            setCountdown(0);
            setIsProcessing(false);

            paymentGuard.current = false;
            paymentTimer.current = null;
        }, PAYMENT_DELAY);
    }

    // Gift gold to a friend
    function giftGold(recipient, giftAmount) {
        setError("");
        setSuccess("");

        const name = recipient.trim();
        const numericAmount = Number(giftAmount);

        if (!name) {
            setError("Please enter the recipient's name.");
            return false;
        }

        if (
            !/^\d+(\.\d{1,2})?$/.test(String(giftAmount).trim()) ||
            !Number.isFinite(numericAmount) ||
            numericAmount <= 0
        ) {
            setError(
                "Enter a valid gift amount with up to 2 decimal places."
            );

            return false;
        }

        const giftUnits = Math.round(numericAmount * 100);

        // Validate against the latest available balance
        if (
            !Number.isSafeInteger(giftUnits) ||
            giftUnits <= 0 ||
            giftUnits > walletRef.current.gold
        ) {
            setError("Insufficient Milli balance.");
            return false;
        }

        const entry = createEntry("GIFTED", {
            recipient: name,
            millis: giftUnits,
        });

        // Deduct gold synchronously to prevent overdrafts
        updateWallet((previous) => ({
            ...previous,
            gold: previous.gold - giftUnits,
            ledger: [entry, ...previous.ledger],
        }));

        setSuccess(
            `Successfully gifted ${formatMillis(
                giftUnits
            )} Millis to ${name}!`
        );

        return true;
    }

    // Calculate total purchased gold
    const totalBought = wallet.ledger
        .filter((entry) => entry.type === "PAID")
        .reduce((total, entry) => total + entry.millis, 0);

    // Calculate total gifted gold
    const totalGifted = wallet.ledger
        .filter((entry) => entry.type === "GIFTED")
        .reduce((total, entry) => total + entry.millis, 0);

    // Smart ledger audit
    const auditPassed =
        totalBought - totalGifted === wallet.gold;

    // Expose state and functions to UI components
    return {
        cashBalance: wallet.cash,
        milliBalance: wallet.gold,
        ledger: wallet.ledger,

        goldRate,
        amount,
        setAmount,

        quote,
        countdown,
        isProcessing,

        error,
        success,

        totalBought,
        totalGifted,
        auditPassed,

        lockRate,
        cancelQuote,
        confirmPayment,
        giftGold,
    };
}