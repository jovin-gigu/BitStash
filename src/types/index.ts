export type Unit = "sats" | "btc";
export type Currency = string; // ISO currency code

export interface ConversionResult {
  value: number;
  formattedValue: string;
  rate: number;
  timestamp: string; // UTC ISO string
  source: string;
}

export interface ConversionRequest {
  amount: number;
  fromUnit: Unit;
  toCurrency: Currency;
}

export type Timezone = "UTC" | "Local" | string; // IANA timezone

export const COMMON_TIMEZONES: { value: Timezone; label: string }[] = [
  { value: "UTC", label: "UTC" },
  { value: "Local", label: "Local Time" },
  // Americas
  { value: "America/New_York", label: "US Eastern (ET)" },
  { value: "America/Chicago", label: "US Central (CT)" },
  { value: "America/Denver", label: "US Mountain (MT)" },
  { value: "America/Los_Angeles", label: "US Pacific (PT)" },
  { value: "America/Anchorage", label: "Alaska (AKT)" },
  { value: "Pacific/Honolulu", label: "Hawaii (HST)" },
  { value: "America/Toronto", label: "Toronto (ET)" },
  { value: "America/Vancouver", label: "Vancouver (PT)" },
  { value: "America/Mexico_City", label: "Mexico City (CST)" },
  { value: "America/Sao_Paulo", label: "São Paulo (BRT)" },
  { value: "America/Buenos_Aires", label: "Buenos Aires (ART)" },
  { value: "America/Santiago", label: "Santiago (CLT)" },
  { value: "America/Bogota", label: "Bogotá (COT)" },
  { value: "America/Lima", label: "Lima (PET)" },
  // Europe
  { value: "Europe/London", label: "London (GMT/BST)" },
  { value: "Europe/Paris", label: "Paris (CET/CEST)" },
  { value: "Europe/Berlin", label: "Berlin (CET/CEST)" },
  { value: "Europe/Amsterdam", label: "Amsterdam (CET/CEST)" },
  { value: "Europe/Brussels", label: "Brussels (CET/CEST)" },
  { value: "Europe/Madrid", label: "Madrid (CET/CEST)" },
  { value: "Europe/Rome", label: "Rome (CET/CEST)" },
  { value: "Europe/Zurich", label: "Zurich (CET/CEST)" },
  { value: "Europe/Vienna", label: "Vienna (CET/CEST)" },
  { value: "Europe/Stockholm", label: "Stockholm (CET/CEST)" },
  { value: "Europe/Copenhagen", label: "Copenhagen (CET/CEST)" },
  { value: "Europe/Oslo", label: "Oslo (CET/CEST)" },
  { value: "Europe/Helsinki", label: "Helsinki (EET/EEST)" },
  { value: "Europe/Warsaw", label: "Warsaw (CET/CEST)" },
  { value: "Europe/Prague", label: "Prague (CET/CEST)" },
  { value: "Europe/Budapest", label: "Budapest (CET/CEST)" },
  { value: "Europe/Athens", label: "Athens (EET/EEST)" },
  { value: "Europe/Istanbul", label: "Istanbul (TRT)" },
  { value: "Europe/Moscow", label: "Moscow (MSK)" },
  { value: "Europe/Kyiv", label: "Kyiv (EET/EEST)" },
  { value: "Europe/Bucharest", label: "Bucharest (EET/EEST)" },
  { value: "Europe/Lisbon", label: "Lisbon (WET/WEST)" },
  { value: "Europe/Dublin", label: "Dublin (GMT/IST)" },
  // Asia
  { value: "Asia/Dubai", label: "Dubai (GST)" },
  { value: "Asia/Riyadh", label: "Riyadh (AST)" },
  { value: "Asia/Tel_Aviv", label: "Tel Aviv (IST)" },
  { value: "Asia/Kolkata", label: "India (IST)" },
  { value: "Asia/Karachi", label: "Karachi (PKT)" },
  { value: "Asia/Dhaka", label: "Dhaka (BST)" },
  { value: "Asia/Bangkok", label: "Bangkok (ICT)" },
  { value: "Asia/Singapore", label: "Singapore (SGT)" },
  { value: "Asia/Hong_Kong", label: "Hong Kong (HKT)" },
  { value: "Asia/Shanghai", label: "Shanghai (CST)" },
  { value: "Asia/Taipei", label: "Taipei (CST)" },
  { value: "Asia/Tokyo", label: "Tokyo (JST)" },
  { value: "Asia/Seoul", label: "Seoul (KST)" },
  { value: "Asia/Jakarta", label: "Jakarta (WIB)" },
  { value: "Asia/Manila", label: "Manila (PST)" },
  { value: "Asia/Kuala_Lumpur", label: "Kuala Lumpur (MYT)" },
  { value: "Asia/Ho_Chi_Minh", label: "Ho Chi Minh (ICT)" },
  // Oceania
  { value: "Australia/Sydney", label: "Sydney (AEDT/AEST)" },
  { value: "Australia/Melbourne", label: "Melbourne (AEDT/AEST)" },
  { value: "Australia/Brisbane", label: "Brisbane (AEST)" },
  { value: "Australia/Perth", label: "Perth (AWST)" },
  { value: "Pacific/Auckland", label: "Auckland (NZDT/NZST)" },
  { value: "Pacific/Fiji", label: "Fiji (FJT)" },
  // Africa
  { value: "Africa/Cairo", label: "Cairo (EET)" },
  { value: "Africa/Johannesburg", label: "Johannesburg (SAST)" },
  { value: "Africa/Lagos", label: "Lagos (WAT)" },
  { value: "Africa/Nairobi", label: "Nairobi (EAT)" },
  { value: "Africa/Casablanca", label: "Casablanca (WET)" },
];

export const COMMON_CURRENCIES: { value: Currency; label: string; symbol: string }[] = [
  { value: "USD", label: "US Dollar", symbol: "$" },
  { value: "EUR", label: "Euro", symbol: "€" },
  { value: "GBP", label: "British Pound", symbol: "£" },
  { value: "JPY", label: "Japanese Yen", symbol: "¥" },
  { value: "CNY", label: "Chinese Yuan", symbol: "¥" },
  { value: "AUD", label: "Australian Dollar", symbol: "A$" },
  { value: "CAD", label: "Canadian Dollar", symbol: "C$" },
  { value: "CHF", label: "Swiss Franc", symbol: "CHF" },
  { value: "INR", label: "Indian Rupee", symbol: "₹" },
  { value: "KRW", label: "South Korean Won", symbol: "₩" },
  { value: "BRL", label: "Brazilian Real", symbol: "R$" },
  { value: "MXN", label: "Mexican Peso", symbol: "$" },
  { value: "RUB", label: "Russian Ruble", symbol: "₽" },
  { value: "ZAR", label: "South African Rand", symbol: "R" },
  { value: "SGD", label: "Singapore Dollar", symbol: "S$" },
  { value: "HKD", label: "Hong Kong Dollar", symbol: "HK$" },
  { value: "SEK", label: "Swedish Krona", symbol: "kr" },
  { value: "NOK", label: "Norwegian Krone", symbol: "kr" },
  { value: "DKK", label: "Danish Krone", symbol: "kr" },
  { value: "NZD", label: "New Zealand Dollar", symbol: "NZ$" },
  { value: "PLN", label: "Polish Złoty", symbol: "zł" },
  { value: "THB", label: "Thai Baht", symbol: "฿" },
  { value: "TRY", label: "Turkish Lira", symbol: "₺" },
  { value: "IDR", label: "Indonesian Rupiah", symbol: "Rp" },
  { value: "MYR", label: "Malaysian Ringgit", symbol: "RM" },
  { value: "PHP", label: "Philippine Peso", symbol: "₱" },
  { value: "CZK", label: "Czech Koruna", symbol: "Kč" },
  { value: "ILS", label: "Israeli Shekel", symbol: "₪" },
  { value: "AED", label: "UAE Dirham", symbol: "د.إ" },
  { value: "SAR", label: "Saudi Riyal", symbol: "﷼" },
  { value: "ARS", label: "Argentine Peso", symbol: "$" },
  { value: "CLP", label: "Chilean Peso", symbol: "$" },
  { value: "COP", label: "Colombian Peso", symbol: "$" },
  { value: "VND", label: "Vietnamese Dong", symbol: "₫" },
  { value: "EGP", label: "Egyptian Pound", symbol: "E£" },
  { value: "NGN", label: "Nigerian Naira", symbol: "₦" },
  { value: "PKR", label: "Pakistani Rupee", symbol: "₨" },
  { value: "BDT", label: "Bangladeshi Taka", symbol: "৳" },
  { value: "UAH", label: "Ukrainian Hryvnia", symbol: "₴" },
  { value: "RON", label: "Romanian Leu", symbol: "lei" },
  { value: "HUF", label: "Hungarian Forint", symbol: "Ft" },
  { value: "KES", label: "Kenyan Shilling", symbol: "KSh" },
  { value: "PEN", label: "Peruvian Sol", symbol: "S/" },
];
