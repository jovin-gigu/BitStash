import type { Unit } from "@/types";

const SATS_PER_BTC = 100_000_000;

export function formatAmount(amount: number, unit: Unit): string {
  if (unit === "btc") {
    return amount.toLocaleString("en-US", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 8,
    });
  }
  // sats
  return amount.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
}

export function formatCurrency(amount: number, _currency: string, symbol: string): string {
  const formatted = amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 4,
  });
  return `${symbol}${formatted}`;
}

export function parseCurrencyInput(input: string): number {
  // Remove all non-numeric characters except decimal point
  const cleaned = input.replace(/[^0-9.]/g, "");
  return parseFloat(cleaned) || 0;
}

export function convertToSats(amount: number, unit: Unit): number {
  if (unit === "btc") {
    return amount * SATS_PER_BTC;
  }
  return amount;
}

export function convertToBtc(amount: number, unit: Unit): number {
  if (unit === "sats") {
    return amount / SATS_PER_BTC;
  }
  return amount;
}

export function convertCryptoToFiat(
  amount: number,
  unit: Unit,
  btcPriceInFiat: number
): number {
  const btcAmount = convertToBtc(amount, unit);
  return btcAmount * btcPriceInFiat;
}

export function convertFiatToCrypto(
  fiatAmount: number,
  unit: Unit,
  btcPriceInFiat: number
): number {
  const btcAmount = fiatAmount / btcPriceInFiat;
  if (unit === "sats") {
    return btcAmount * SATS_PER_BTC;
  }
  return btcAmount;
}
