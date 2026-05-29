# KoinX – Tax Loss Harvesting Tool

A responsive, production-grade React application for crypto tax loss harvesting, built as part of the KoinX Frontend Intern Assignment.

---

## 🚀 Live Demo

Deploy to [Vercel](https://vercel.com) or [Netlify](https://netlify.com) by connecting this repo. One-click deploy — no extra config needed.

---

## ✨ Features

- **Pre-Harvesting Card** — short-term & long-term profits, losses, net gains, realised capital gains
- **After Harvesting Card** — real-time updates as holdings are selected/deselected
- **Savings Message** — "You're going to save ₹X" shown only when savings exist
- **Holdings Table** — sortable, with select-all, per-row checkboxes, dynamic "Amount to Sell"
- **View All** — shows 5 rows initially, expandable
- **Skeleton Loaders + Error States** — polished loading and error UX
- **Fully Responsive** — mobile, tablet, desktop

---

## 🛠️ Tech Stack

| Layer | Choice |
|---|---|
| Framework | React 18 (Create React App) |
| State Management | React Context API |
| Styling | Modular CSS per component |
| API Mocking | Promise-based with simulated delay |
| Fonts | Google Fonts – Sora |

---

## 📂 Folder Structure

```
src/
├── api/
│   └── mockApi.js           # Mock Capital Gains + Holdings APIs
├── components/
│   ├── CapitalGainsCard.js  # Pre/Post harvesting card
│   ├── CapitalGainsCard.css
│   ├── HoldingsTable.js     # Interactive holdings table
│   ├── HoldingsTable.css
│   ├── InfoBanner.js        # Dismissible info banner
│   └── InfoBanner.css
├── context/
│   └── AppContext.js        # Global state + business logic
├── App.js
├── App.css
└── index.js
```

---

## ⚙️ Setup & Running Locally

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/koinx-tax-harvesting.git
cd koinx-tax-harvesting

# 2. Install dependencies
npm install

# 3. Start development server
npm start
# Opens at http://localhost:3000

# 4. Production build
npm run build
```

---

## 🔌 Mock APIs

Both APIs live in `src/api/mockApi.js` as async functions with 600–800ms delay.

**Capital Gains API** response:
```json
{
  "capitalGains": {
    "stcg": { "profits": 3000, "losses": 2300 },
    "ltcg": { "profits": 2000, "losses": 1000 }
  }
}
```

**Holdings API** returns 8 holdings with: `coin`, `coinName`, `logo`, `totalHoldings`, `averageBuyPrice`, `currentPrice`, `stcg { gain, balance }`, `ltcg { gain, balance }`

---

## 🧠 Business Logic

For each **selected** holding:
- `gain > 0` → added to profits
- `gain < 0` → absolute value added to losses

**Net Capital Gains** = profits − losses (per term)  
**Realised Capital Gains** = stcgNet + ltcgNet  
**Savings** = shown only when pre > post realised gains

---

## 📌 Assumptions

1. API "losses" are stored as positive numbers; displayed as negative in UI.
2. `stcg.balance` / `ltcg.balance` = quantity held in each bucket.
3. "Amount to Sell" uses `totalHoldings` when a row is selected.
4. Coin logos from CoinGecko CDN; fallback initial letter shown if unavailable.

---

## 🚢 Deploy to Vercel

```bash
npm i -g vercel && vercel --prod
```
