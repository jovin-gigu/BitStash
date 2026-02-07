# 🚀 BitStash

BitStash is a modern, user-friendly tool for converting between sats, Bitcoin (BTC), and fiat currencies using live Bitcoin prices.

## ✨ Features

- 🔁 Convert sats ↔ BTC ↔ fiat
- 🌍 Live BTC pricing (CoinGecko API integration ready)
- 🧮 Exact math (1 BTC = 100,000,000 sats)
- 🎨 Modern fintech aesthetic with clean, minimal design
- 🔄 One-click swap conversion direction with smooth animation
- ⏱️ Timezone selector (UTC / Local / common IANA zones)
- 📋 Copy-to-clipboard for sats, BTC, and fiat values
- 💅 Responsive card-based layout for desktop and mobile
- ⚡ Real-time conversion updates
- 🌙 Dark mode support (via shadcn theme)

## 🛠️ Tech Stack

- **Framework:** Vite + React 19 + TypeScript
- **UI Library:** shadcn (with Tailwind CSS v4)
- **State Management:** Zustand
- **Data Fetching:** TanStack Query
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Date/Time:** date-fns & date-fns-tz
- **Package Manager:** npm

## 🚀 Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm (or bun/pnpm/yarn)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd BitStash
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to [http://localhost:5173](http://localhost:5173)

### Build for Production

```bash
npm run build
npm run preview
```

## 📖 Usage

### Basic Conversion

1. Enter an amount in the input field
2. Select your source unit (Sats or BTC)
3. Select your target currency (USD, EUR, GBP, etc.)
4. View the converted value instantly

### Swap Direction

Click the circular refresh button between dropdowns to swap between Sats ↔ BTC conversion.

### Copy Values

Click the copy icon next to any value to copy it to your clipboard:
- Main fiat conversion result
- Sats equivalent
- BTC equivalent

### Timezone Display

Use the timezone selector at the bottom to display the price timestamp in:
- UTC
- Your local timezone
- Common timezones (US ET, US PT, London, Paris, Tokyo, etc.)

## 🏗️ Project Structure

```
src/
├── components/
│   ├── ui/              # shadcn components (card, input, select, button, skeleton)
│   └── ConversionCard.tsx  # Main conversion interface
├── hooks/
│   └── useBtcPrice.ts   # TanStack Query hook for BTC prices
├── lib/
│   ├── conversion.ts    # Conversion logic and formatting
│   ├── timezone.ts      # Timezone formatting utilities
│   └── utils.ts         # shadcn utilities
├── store/
│   └── useConversionStore.ts  # Zustand state management
├── types/
│   └── index.ts         # TypeScript type definitions
├── App.tsx              # Main app component
├── main.tsx             # App entry point with providers
└── index.css            # Global styles and Tailwind theme
```

## 🎨 Design

The UI follows a modern fintech aesthetic with:

- **Color Palette:** Neutral grays with a soft blue accent (oklch(0.65 0.15 220))
- **Typography:** System fonts with clean hierarchy
- **Layout:** Centered card with soft shadows and 12px border radius
- **Spacing:** Consistent padding and gaps throughout
- **Interactions:** Smooth hover states and copy feedback animations

## 🔌 API Integration

The current implementation uses mock data for demonstration. To integrate with a real BitStash API:

1. Update `src/hooks/useBtcPrice.ts`:
```typescript
async function fetchBtcPrice(currency: Currency): Promise<BtcPriceResponse> {
  const response = await fetch(`/api/convert?currency=${currency}`);
  return response.json();
}
```

2. Configure your API endpoint in environment variables

## 🧪 Development

### Code Quality

The project uses:
- TypeScript strict mode with comprehensive type safety
- ESLint for code linting
- Tailwind CSS v4 with native CSS layers
- Modular component architecture

### Adding New Currencies

Edit `src/types/index.ts` to add currencies to `COMMON_CURRENCIES`:

```typescript
{ value: "CAD", label: "Canadian Dollar", symbol: "C$" }
```

### Adding New Timezones

Edit `src/types/index.ts` to add timezones to `COMMON_TIMEZONES`:

```typescript
{ value: "America/Chicago", label: "US Central (CT)" }
```

## 📱 Responsive Design

The application is fully responsive:
- Desktop: Centered card with max-width
- Mobile: Full-width card with comfortable padding
- All touch targets meet accessibility standards

## 🌐 Browser Support

- Modern evergreen browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📄 License

MIT

## 🙏 Acknowledgments

- Bitcoin price data from CoinGecko
- UI components from shadcn
- Icons from Lucide

---

Built with ❤️ for the Bitcoin community
