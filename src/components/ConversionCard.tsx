import { useState } from "react";
import { motion } from "framer-motion";
import { RefreshCw, Copy, Check } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { CurrencySelector } from "@/components/CurrencySelector";
import { TimezoneSelector } from "@/components/TimezoneSelector";
import { useConversionStore } from "@/store/useConversionStore";
import { useBtcPrice } from "@/hooks/useBtcPrice";
import { COMMON_CURRENCIES } from "@/types";
import {
  parseCurrencyInput,
  formatAmount,
  formatCurrency,
  convertCryptoToFiat,
} from "@/lib/conversion";
import { formatDateAndTime } from "@/lib/timezone";
import logoImage from "@/assets/logo.png";

export function ConversionCard() {
  const {
    amount,
    fromUnit,
    toCurrency,
    selectedTimezone,
    setAmount,
    setFromUnit,
    setToCurrency,
    setSelectedTimezone,
    swapDirection,
  } = useConversionStore();

  const { data: priceData, isLoading } = useBtcPrice(toCurrency);
  const [copiedStates, setCopiedStates] = useState<Record<string, boolean>>({});

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // Allow only numbers and one decimal point
    if (value === "" || /^\d*\.?\d*$/.test(value)) {
      setAmount(value);
    }
  };

  const handleCopy = async (value: string, key: string) => {
    await navigator.clipboard.writeText(value);
    setCopiedStates((prev) => ({ ...prev, [key]: true }));
    setTimeout(() => {
      setCopiedStates((prev) => ({ ...prev, [key]: false }));
    }, 2000);
  };

  const numericAmount = parseCurrencyInput(amount);
  const currencyInfo = COMMON_CURRENCIES.find((c) => c.value === toCurrency);
  const convertedValue = priceData
    ? convertCryptoToFiat(numericAmount, fromUnit, priceData.price)
    : 0;

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-lg overflow-hidden">
      <CardHeader className="pb-6 bg-card">
        <div className="flex items-center gap-4 -mx-6 -mt-6 px-6 py-6 bg-card">
          <img src={logoImage} alt="BitStash logo" className="w-20 h-20 rounded-full" />
          <div>
            <h1 className="text-2xl font-bold tracking-tight">BitStash</h1>
            <p className="text-muted-foreground text-sm mt-1">
              BTC, sats, and fiat conversion
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Input Section */}
        <div className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="amount" className="text-label">
              Amount
            </label>
            <Input
              id="amount"
              type="text"
              inputMode="decimal"
              value={amount}
              onChange={handleAmountChange}
              placeholder="Enter amount"
              className="text-lg h-12"
            />
          </div>

          {/* Unit and Currency Selectors with Swap Button */}
          <div className="flex items-end gap-10 justify-center">
            <div className="space-y-2">
              <label className="text-label">From</label>
              <Select value={fromUnit} onValueChange={(v) => setFromUnit(v as "sats" | "btc")}>
                <SelectTrigger className="h-11">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sats">Sats</SelectItem>
                  <SelectItem value="btc">BTC</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <motion.div whileTap={{ rotate: 180 }} transition={{ duration: 0.3 }}>
              <Button
                variant="outline"
                size="icon"
                onClick={swapDirection}
                className="h-11 w-11 rounded-full"
                aria-label="Swap direction"
              >
                <RefreshCw className="h-4 w-4" />
              </Button>
            </motion.div>

            <div className="space-y-3">
              <label className="text-label">To</label>
              <CurrencySelector value={toCurrency} onValueChange={setToCurrency} />
            </div>
          </div>
        </div>

        {/* Conversion Result */}
        <div className="pt-6 border-t space-y-4">
          {isLoading ? (
            <div className="space-y-3">
              <Skeleton className="h-12 w-3/4" />
              <Skeleton className="h-5 w-1/2" />
            </div>
          ) : (
            <>
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <div className="text-display text-foreground">
                    {currencyInfo && formatCurrency(convertedValue, toCurrency, currencyInfo.symbol)}
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() =>
                      handleCopy(
                        currencyInfo
                          ? formatCurrency(convertedValue, toCurrency, currencyInfo.symbol)
                          : "",
                        "fiat"
                      )
                    }
                    className="h-9 w-9"
                  >
                    {copiedStates.fiat ? (
                      <Check className="h-4 w-4 text-accent" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>

              {/* Alternate Values */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="bg-muted/50 rounded-lg p-3 space-y-1">
                  <div className="text-xs text-muted-foreground">In Sats</div>
                  <div className="flex items-center justify-between">
                    <div className="font-mono text-sm">
                      {formatAmount(
                        fromUnit === "sats" ? numericAmount : numericAmount * 100_000_000,
                        "sats"
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() =>
                        handleCopy(
                          formatAmount(
                            fromUnit === "sats" ? numericAmount : numericAmount * 100_000_000,
                            "sats"
                          ),
                          "sats"
                        )
                      }
                      className="h-6 w-6"
                    >
                      {copiedStates.sats ? (
                        <Check className="h-3 w-3 text-accent" />
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                    </Button>
                  </div>
                </div>

                <div className="bg-muted/50 rounded-lg p-3 space-y-1">
                  <div className="text-xs text-muted-foreground">In BTC</div>
                  <div className="flex items-center justify-between">
                    <div className="font-mono text-sm">
                      {formatAmount(
                        fromUnit === "btc" ? numericAmount : numericAmount / 100_000_000,
                        "btc"
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() =>
                        handleCopy(
                          formatAmount(
                            fromUnit === "btc" ? numericAmount : numericAmount / 100_000_000,
                            "btc"
                          ),
                          "btc"
                        )
                      }
                      className="h-6 w-6"
                    >
                      {copiedStates.btc ? (
                        <Check className="h-3 w-3 text-accent" />
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Time Info and Timezone Selector */}
        <div className="pt-4 border-t">
          <div className="flex items-end justify-between gap-4">
            {/* Left: Source Info */}
            <div className="space-y-1">
              <div className="text-base italic">
                1 BTC ≈ {currencyInfo?.symbol}
                {priceData?.price.toLocaleString("en-US")}
              </div>
              <div className="text-base italic">{priceData?.source}</div>
            </div>

            {/* Right: Timestamp and Timezone Selector */}
            <div className="flex items-end gap-4">
              <div className="space-y-1">
                {priceData && (() => {
                  const { date, time } = formatDateAndTime(priceData.timestamp, selectedTimezone);
                  return (
                    <>
                      <div className="text-base italic text-right">{date}</div>
                      <div className="text-base italic text-right">{time}</div>
                    </>
                  );
                })()}
              </div>

              <div className="min-w-[200px]">
                <TimezoneSelector value={selectedTimezone} onValueChange={setSelectedTimezone} />
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
