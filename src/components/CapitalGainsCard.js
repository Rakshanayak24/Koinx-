import React from "react";
import { useApp } from "../context/AppContext";
import "./CapitalGainsCard.css";

const formatINR = (val) => {
  const abs = Math.abs(val);
  const formatted = abs.toLocaleString("en-IN");
  return val < 0 ? `-₹${formatted}` : `₹${formatted}`;
};

const Skeleton = ({ width = "100%", height = "20px" }) => (
  <div className="skeleton" style={{ width, height }} />
);

const GainRow = ({ label, profits, losses, net, isLoading }) => (
  <div className="gain-row">
    <span className="gain-label">{label}</span>
    <div className="gain-values">
      {isLoading ? (
        <>
          <Skeleton width="80px" />
          <Skeleton width="80px" />
          <Skeleton width="80px" />
        </>
      ) : (
        <>
          <span className="gain-profit">{formatINR(profits)}</span>
          <span className="gain-loss">{formatINR(-losses)}</span>
          <span className={net >= 0 ? "gain-net positive" : "gain-net negative"}>
            {formatINR(net)}
          </span>
        </>
      )}
    </div>
  </div>
);

const CapitalGainsCard = ({ variant }) => {
  const { capitalGains, afterHarvestingGains, preRealisedGains, postRealisedGains, savings, loading, error } =
    useApp();

  const isPre = variant === "pre";
  const data = isPre ? capitalGains : afterHarvestingGains;
  const realisedGains = isPre ? preRealisedGains : postRealisedGains;
  const isLoading = loading.gains;

  const stcgNet = data ? data.stcg.profits - data.stcg.losses : 0;
  const ltcgNet = data ? data.ltcg.profits - data.ltcg.losses : 0;

  return (
    <div className={`card ${isPre ? "card-pre" : "card-post"}`}>
      <div className="card-header">
        <h2 className="card-title">{isPre ? "Pre Harvesting" : "After Harvesting"}</h2>
        {!isPre && savings > 0 && (
          <div className="savings-badge">
            <span className="savings-icon">🎉</span>
            <span>You're going to save <strong>{formatINR(savings)}</strong></span>
          </div>
        )}
      </div>

      {error.gains ? (
        <div className="error-msg">Failed to load capital gains data.</div>
      ) : (
        <>
          <div className="gain-table">
            <div className="gain-table-header">
              <span></span>
              <div className="gain-values">
                <span className="col-label">Profits</span>
                <span className="col-label">Losses</span>
                <span className="col-label">Net Capital Gains</span>
              </div>
            </div>
            <GainRow
              label="Short-term"
              profits={data?.stcg.profits ?? 0}
              losses={data?.stcg.losses ?? 0}
              net={stcgNet}
              isLoading={isLoading}
            />
            <div className="divider" />
            <GainRow
              label="Long-term"
              profits={data?.ltcg.profits ?? 0}
              losses={data?.ltcg.losses ?? 0}
              net={ltcgNet}
              isLoading={isLoading}
            />
          </div>

          <div className="realised-row">
            <span className="realised-label">Realised Capital Gains</span>
            {isLoading ? (
              <Skeleton width="100px" height="24px" />
            ) : (
              <span className={`realised-value ${realisedGains >= 0 ? "positive" : "negative"}`}>
                {formatINR(realisedGains)}
              </span>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default CapitalGainsCard;
