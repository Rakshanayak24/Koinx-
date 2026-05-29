import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { fetchCapitalGains, fetchHoldings } from "../api/mockApi";

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [capitalGains, setCapitalGains] = useState(null);
  const [holdings, setHoldings] = useState([]);
  const [selectedCoins, setSelectedCoins] = useState(new Set());
  const [loading, setLoading] = useState({ gains: true, holdings: true });
  const [error, setError] = useState({ gains: null, holdings: null });
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    fetchCapitalGains()
      .then((data) => {
        setCapitalGains(data.capitalGains);
        setLoading((l) => ({ ...l, gains: false }));
      })
      .catch((e) => {
        setError((err) => ({ ...err, gains: e.message }));
        setLoading((l) => ({ ...l, gains: false }));
      });

    fetchHoldings()
      .then((data) => {
        setHoldings(data.holdings);
        setLoading((l) => ({ ...l, holdings: false }));
      })
      .catch((e) => {
        setError((err) => ({ ...err, holdings: e.message }));
        setLoading((l) => ({ ...l, holdings: false }));
      });
  }, []);

  const toggleCoin = useCallback((coin) => {
    setSelectedCoins((prev) => {
      const next = new Set(prev);
      if (next.has(coin)) next.delete(coin);
      else next.add(coin);
      return next;
    });
  }, []);

  const toggleAll = useCallback(() => {
    setSelectedCoins((prev) => {
      const displayedHoldings = holdings;
      const allSelected = displayedHoldings.every((h) => prev.has(h.coin));
      if (allSelected) return new Set();
      return new Set(displayedHoldings.map((h) => h.coin));
    });
  }, [holdings]);

  const afterHarvestingGains = React.useMemo(() => {
    if (!capitalGains) return null;
    let stcgProfits = capitalGains.stcg.profits;
    let stcgLosses = capitalGains.stcg.losses;
    let ltcgProfits = capitalGains.ltcg.profits;
    let ltcgLosses = capitalGains.ltcg.losses;

    holdings.forEach((h) => {
      if (!selectedCoins.has(h.coin)) return;
      if (h.stcg.gain > 0) stcgProfits += h.stcg.gain;
      else stcgLosses += Math.abs(h.stcg.gain);
      if (h.ltcg.gain > 0) ltcgProfits += h.ltcg.gain;
      else ltcgLosses += Math.abs(h.ltcg.gain);
    });

    return {
      stcg: { profits: stcgProfits, losses: stcgLosses },
      ltcg: { profits: ltcgProfits, losses: ltcgLosses },
    };
  }, [capitalGains, holdings, selectedCoins]);

  const preRealisedGains = React.useMemo(() => {
    if (!capitalGains) return 0;
    const stcgNet = capitalGains.stcg.profits - capitalGains.stcg.losses;
    const ltcgNet = capitalGains.ltcg.profits - capitalGains.ltcg.losses;
    return stcgNet + ltcgNet;
  }, [capitalGains]);

  const postRealisedGains = React.useMemo(() => {
    if (!afterHarvestingGains) return 0;
    const stcgNet = afterHarvestingGains.stcg.profits - afterHarvestingGains.stcg.losses;
    const ltcgNet = afterHarvestingGains.ltcg.profits - afterHarvestingGains.ltcg.losses;
    return stcgNet + ltcgNet;
  }, [afterHarvestingGains]);

  const savings = preRealisedGains > postRealisedGains ? preRealisedGains - postRealisedGains : 0;

  return (
    <AppContext.Provider
      value={{
        capitalGains,
        holdings,
        selectedCoins,
        toggleCoin,
        toggleAll,
        afterHarvestingGains,
        preRealisedGains,
        postRealisedGains,
        savings,
        loading,
        error,
        showAll,
        setShowAll,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
