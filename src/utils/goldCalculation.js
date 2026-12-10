// Application constants
export const MIN_PURCHASE = 100;
export const INITIAL_CASH = 500000; // ₹5,000 in paise
export const INITIAL_GOLD = 0;

export const MIN_GOLD_RATE = 7180;
export const MAX_GOLD_RATE = 7220;

export const RATE_UPDATE_INTERVAL = 3000;
export const RATE_LOCK_DURATION = 10000;
export const PAYMENT_DELAY = 12000;
export const PAYMENT_FAILURE_RATE = 0.3;

// Internal gold precision
export const GOLD_PRECISION = 100;

// Generate a simulated live gold rate
export function generateGoldRate() {
  return Math.floor(
    Math.random() * (MAX_GOLD_RATE - MIN_GOLD_RATE + 1)
  ) + MIN_GOLD_RATE;
}

// Convert rupees to paise
export function toPaise(amount) {
  return Math.round(Number(amount) * 100);
}

// Calculate gold in integer hundredths of a Milli
export function calculateMillis(amountPaise, goldRate) {
  return Math.floor((amountPaise * 1000) / goldRate);
}

// Format cash balance in Indian currency
export function formatCurrency(amountPaise) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
  }).format(amountPaise / 100);
}

// Format gold balance to two decimal places
export function formatMillis(units) {
  return (units / GOLD_PRECISION).toFixed(2);
}

// Generate a unique transaction ID
export function generateTransactionId() {
  return crypto.randomUUID();
}

// Format transaction timestamp
export function formatTime(timestamp) {
  return new Date(timestamp).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });
}