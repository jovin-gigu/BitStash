🚀 BitStash
===========

BitStash is a small, friendly tool for converting between sats, Bitcoin (BTC),
and fiat currencies using live Bitcoin prices.


✨ FEATURES
----------

• 🔁 Convert sats ↔ BTC ↔ fiat  
• 🌍 Live BTC pricing (CoinGecko)  
• 🧮 Exact math (1 BTC = 100,000,000 sats)  
• 🖥️ Works in terminal, frontend, and API  
• 🔄 One-click invert conversion direction  
• ⏱️ Always returns UTC timestamps  


📌 EXAMPLE (DIRECT TOOLHOUSE COMMAND)
--------------------------

  1,000 sats ≈ $0.6914 USD
  CoinGecko • 2026-02-07 13:27 UTC

Clean. Readable. Terminal-friendly.


🧠 HOW IT WORKS
---------------

All conversions flow through Bitcoin:

  Fiat → BTC → Sats

This keeps results predictable and avoids rounding errors.


🧩 USAGE MODES
--------------

DIRECT / INTERACTIVE
• Plain text input
• Human-readable output

FRONTEND
• Structured, UI-ready JSON
• Timestamp returned in UTC

API
• JSON in
• JSON out
• No extra text


⏰ TIMEZONES
------------

• BitStash always returns timestamps in UTC
• Frontends can display:
  - UTC
  - Local Time
  - US ET (Eastern Time, auto EST/EDT)


🎨 FRONTEND FRIENDLY
--------------------

Designed to pair nicely with modern UIs:
• Tailwind CSS
• Card-based layout
• Smart inputs & dropdowns
• Invert button
• Timezone switch
• Copy-to-clipboard actions


🛠️ UNDER THE HOOD
------------------

• Live pricing via CoinGecko public API
• High-precision decimal math
• Deterministic, stateless conversions
• Graceful fallback if live rates fail


📄 LICENSE
----------

MIT
