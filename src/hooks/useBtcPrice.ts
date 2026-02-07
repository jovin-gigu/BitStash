import { useQuery } from "@tanstack/react-query";
import type { Currency } from "@/types";

interface BtcPriceResponse {
  price: number;
  timestamp: string;
  source: string;
}

// Mock API - In production, this would call the BitStash API
async function fetchBtcPrice(currency: Currency): Promise<BtcPriceResponse> {
  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 500));

  // Mock prices (as of the example in README)
  const mockPrices: Record<string, number> = {
    USD: 69140,
    EUR: 63500,
    GBP: 54200,
    JPY: 10250000,
    CNY: 502000,
    AUD: 106000,
    CAD: 96000,
    CHF: 61000,
    INR: 5850000,
    KRW: 93500000,
  };

  return {
    price: mockPrices[currency] || mockPrices.USD,
    timestamp: new Date().toISOString(),
    source: "CoinGecko",
  };
}

export function useBtcPrice(currency: Currency) {
  return useQuery({
    queryKey: ["btc-price", currency],
    queryFn: () => fetchBtcPrice(currency),
    refetchInterval: 60000, // Refetch every minute
    staleTime: 30000, // Consider data stale after 30 seconds
  });
}
