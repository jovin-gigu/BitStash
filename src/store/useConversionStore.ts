import { create } from "zustand";
import type { Unit, Currency, Timezone } from "@/types";

interface ConversionState {
  amount: string;
  fromUnit: Unit;
  toCurrency: Currency;
  selectedTimezone: Timezone;
  setAmount: (amount: string) => void;
  setFromUnit: (unit: Unit) => void;
  setToCurrency: (currency: Currency) => void;
  setSelectedTimezone: (timezone: Timezone) => void;
  swapDirection: () => void;
}

export const useConversionStore = create<ConversionState>((set) => ({
  amount: "1000",
  fromUnit: "sats",
  toCurrency: "USD",
  selectedTimezone: "UTC",
  setAmount: (amount) => set({ amount }),
  setFromUnit: (fromUnit) => set({ fromUnit }),
  setToCurrency: (toCurrency) => set({ toCurrency }),
  setSelectedTimezone: (selectedTimezone) => set({ selectedTimezone }),
  swapDirection: () =>
    set((state) => ({
      fromUnit: state.fromUnit === "sats" ? "btc" : "sats",
    })),
}));
