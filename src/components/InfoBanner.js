import React, { useState } from "react";
import "./InfoBanner.css";

const InfoBanner = () => {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;
  return (
    <div className="info-banner">
      <div className="info-icon">ℹ️</div>
      <div className="info-text">
        <strong>Important:</strong> Tax Loss Harvesting allows you to sell assets at a loss to offset capital gains.
        Select holdings below to see how your tax liability changes. This is for informational purposes only — consult a tax advisor before making decisions.
      </div>
      <button className="info-dismiss" onClick={() => setDismissed(true)}>✕</button>
    </div>
  );
};

export default InfoBanner;
