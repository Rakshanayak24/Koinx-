const delay = (ms) => new Promise((res) => setTimeout(res, ms));

export const fetchCapitalGains = async () => {
  await delay(600);
  return {
    capitalGains: {
      stcg: {
        profits: 3000,
        losses: 2300,
      },
      ltcg: {
        profits: 2000,
        losses: 1000,
      },
    },
  };
};

export const fetchHoldings = async () => {
  await delay(800);
  return {
    holdings: [
      {
        coin: "BTC",
        coinName: "Bitcoin",
        logo: "https://assets.coingecko.com/coins/images/1/thumb/bitcoin.png",
        totalHoldings: 0.5,
        averageBuyPrice: 2500000,
        currentPrice: 3200000,
        stcg: { gain: 12000, balance: 0.2 },
        ltcg: { gain: 23000, balance: 0.3 },
      },
      {
        coin: "ETH",
        coinName: "Ethereum",
        logo: "https://assets.coingecko.com/coins/images/279/thumb/ethereum.png",
        totalHoldings: 3.5,
        averageBuyPrice: 150000,
        currentPrice: 180000,
        stcg: { gain: 500, balance: 1.5 },
        ltcg: { gain: -1000, balance: 2.0 },
      },
      {
        coin: "SOL",
        coinName: "Solana",
        logo: "https://assets.coingecko.com/coins/images/4128/thumb/solana.png",
        totalHoldings: 20,
        averageBuyPrice: 8000,
        currentPrice: 12000,
        stcg: { gain: -2000, balance: 10 },
        ltcg: { gain: 5000, balance: 10 },
      },
      {
        coin: "BNB",
        coinName: "BNB",
        logo: "https://assets.coingecko.com/coins/images/825/thumb/bnb-icon2_2x.png",
        totalHoldings: 5,
        averageBuyPrice: 25000,
        currentPrice: 32000,
        stcg: { gain: 1500, balance: 2 },
        ltcg: { gain: 2000, balance: 3 },
      },
      {
        coin: "XRP",
        coinName: "XRP",
        logo: "https://assets.coingecko.com/coins/images/44/thumb/xrp-symbol-white-128.png",
        totalHoldings: 500,
        averageBuyPrice: 50,
        currentPrice: 75,
        stcg: { gain: -3000, balance: 200 },
        ltcg: { gain: -1500, balance: 300 },
      },
      {
        coin: "ADA",
        coinName: "Cardano",
        logo: "https://assets.coingecko.com/coins/images/975/thumb/cardano.png",
        totalHoldings: 1000,
        averageBuyPrice: 40,
        currentPrice: 55,
        stcg: { gain: 800, balance: 400 },
        ltcg: { gain: 700, balance: 600 },
      },
      {
        coin: "DOGE",
        coinName: "Dogecoin",
        logo: "https://assets.coingecko.com/coins/images/5/thumb/dogecoin.png",
        totalHoldings: 10000,
        averageBuyPrice: 8,
        currentPrice: 12,
        stcg: { gain: -500, balance: 4000 },
        ltcg: { gain: 2500, balance: 6000 },
      },
      {
        coin: "MATIC",
        coinName: "Polygon",
        logo: "https://assets.coingecko.com/coins/images/4713/thumb/matic-token-icon.png",
        totalHoldings: 2000,
        averageBuyPrice: 60,
        currentPrice: 45,
        stcg: { gain: -4000, balance: 800 },
        ltcg: { gain: -2600, balance: 1200 },
      },
    ],
  };
};
