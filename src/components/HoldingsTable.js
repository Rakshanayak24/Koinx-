import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import "./HoldingsTable.css";

const formatINR = (val) => {
  const abs = Math.abs(val);
  const formatted = abs.toLocaleString("en-IN");
  return val < 0 ? `-₹${formatted}` : `₹${formatted}`;
};

const VISIBLE_COUNT = 5;

const SkeletonRow = () => (
  <tr className="skeleton-row">
    {Array(7).fill(0).map((_, i) => (
      <td key={i}><div className="cell-skeleton" /></td>
    ))}
  </tr>
);

const HoldingsTable = () => {
  const { holdings, selectedCoins, toggleCoin, toggleAll, loading, error, showAll, setShowAll } = useApp();
  const [sortField, setSortField] = useState(null);
  const [sortDir, setSortDir] = useState("desc");

  const displayed = showAll ? holdings : holdings.slice(0, VISIBLE_COUNT);
  const allSelected = holdings.length > 0 && holdings.every((h) => selectedCoins.has(h.coin));
  const someSelected = holdings.some((h) => selectedCoins.has(h.coin));

  const handleSort = (field) => {
    if (sortField === field) setSortDir(d => d === "asc" ? "desc" : "asc");
    else { setSortField(field); setSortDir("desc"); }
  };

  const sorted = [...displayed].sort((a, b) => {
    if (!sortField) return 0;
    const map = {
      stcg: (x) => x.stcg.gain,
      ltcg: (x) => x.ltcg.gain,
      current: (x) => x.currentPrice,
    };
    const fn = map[sortField];
    return sortDir === "asc" ? fn(a) - fn(b) : fn(b) - fn(a);
  });

  const SortIcon = ({ field }) => {
    if (sortField !== field) return <span className="sort-icon neutral">⇅</span>;
    return <span className="sort-icon active">{sortDir === "asc" ? "↑" : "↓"}</span>;
  };

  return (
    <div className="holdings-section">
      <div className="holdings-header">
        <div className="holdings-title-row">
          <h2 className="holdings-title">Holdings</h2>
          {someSelected && (
            <span className="selected-badge">{selectedCoins.size} selected</span>
          )}
        </div>
        <p className="holdings-subtitle">Select assets to include in tax loss harvesting</p>
      </div>

      {error.holdings ? (
        <div className="table-error">Failed to load holdings. Please try again.</div>
      ) : (
        <div className="table-wrapper">
          <table className="holdings-table">
            <thead>
              <tr>
                <th className="th-check">
                  <label className="custom-checkbox">
                    <input
                      type="checkbox"
                      checked={allSelected}
                      ref={(el) => { if (el) el.indeterminate = someSelected && !allSelected; }}
                      onChange={toggleAll}
                      disabled={loading.holdings}
                    />
                    <span className="checkmark" />
                  </label>
                </th>
                <th>Asset</th>
                <th>Holdings</th>
                <th className="sortable" onClick={() => handleSort("current")}>
                  Current Price <SortIcon field="current" />
                </th>
                <th className="sortable" onClick={() => handleSort("stcg")}>
                  Short-Term Gain <SortIcon field="stcg" />
                </th>
                <th className="sortable" onClick={() => handleSort("ltcg")}>
                  Long-Term Gain <SortIcon field="ltcg" />
                </th>
                <th>Amount to Sell</th>
              </tr>
            </thead>
            <tbody>
              {loading.holdings
                ? Array(5).fill(0).map((_, i) => <SkeletonRow key={i} />)
                : sorted.map((h) => {
                    const isSelected = selectedCoins.has(h.coin);
                    return (
                      <tr
                        key={h.coin}
                        className={`holding-row ${isSelected ? "selected" : ""}`}
                        onClick={() => toggleCoin(h.coin)}
                      >
                        <td className="td-check" onClick={(e) => e.stopPropagation()}>
                          <label className="custom-checkbox">
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => toggleCoin(h.coin)}
                            />
                            <span className="checkmark" />
                          </label>
                        </td>
                        <td>
                          <div className="asset-cell">
                            <img
                              src={h.logo}
                              alt={h.coin}
                              className="coin-logo"
                              onError={(e) => {
                                e.target.style.display = "none";
                                e.target.nextSibling.style.display = "flex";
                              }}
                            />
                            <div className="coin-fallback" style={{ display: "none" }}>
                              {h.coin[0]}
                            </div>
                            <div className="asset-info">
                              <span className="coin-symbol">{h.coin}</span>
                              <span className="coin-name">{h.coinName}</span>
                            </div>
                          </div>
                        </td>
                        <td>
                          <div className="holdings-cell">
                            <span className="holdings-amount">{h.totalHoldings}</span>
                            <span className="holdings-avg">Avg: {formatINR(h.averageBuyPrice)}</span>
                          </div>
                        </td>
                        <td className="price-cell">{formatINR(h.currentPrice)}</td>
                        <td>
                          <div className="gain-cell">
                            <span className={h.stcg.gain >= 0 ? "gain pos" : "gain neg"}>
                              {formatINR(h.stcg.gain)}
                            </span>
                            <span className="balance">{h.stcg.balance} {h.coin}</span>
                          </div>
                        </td>
                        <td>
                          <div className="gain-cell">
                            <span className={h.ltcg.gain >= 0 ? "gain pos" : "gain neg"}>
                              {formatINR(h.ltcg.gain)}
                            </span>
                            <span className="balance">{h.ltcg.balance} {h.coin}</span>
                          </div>
                        </td>
                        <td>
                          <div className={`sell-amount ${isSelected ? "active" : ""}`}>
                            {isSelected ? (
                              <span className="sell-value">{h.totalHoldings} {h.coin}</span>
                            ) : (
                              <span className="sell-placeholder">—</span>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
            </tbody>
          </table>

          {!loading.holdings && holdings.length > VISIBLE_COUNT && (
            <button className="view-all-btn" onClick={() => setShowAll((v) => !v)}>
              {showAll ? "Show Less ↑" : `View All ${holdings.length} Holdings ↓`}
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default HoldingsTable;
