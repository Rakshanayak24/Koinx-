import React from "react";
import { AppProvider } from "./context/AppContext";
import CapitalGainsCard from "./components/CapitalGainsCard";
import HoldingsTable from "./components/HoldingsTable";
import InfoBanner from "./components/InfoBanner";
import "./App.css";

function App() {
  return (
    <AppProvider>
      <div className="app">
        <header className="app-header">
          <div className="header-inner">
            <div className="logo-area">
              <span className="logo-text">Koin<span className="logo-accent">X</span></span>
              <span className="logo-tag">Tax Loss Harvesting</span>
            </div>
            <div className="header-right">
              <span className="fy-badge">FY 2024–25</span>
            </div>
          </div>
        </header>

        <main className="app-main">
          <div className="page-title-row">
            <div>
              <h1 className="page-title">Tax Loss Harvesting</h1>
              <p className="page-subtitle">Optimise your crypto tax liability by strategically harvesting losses</p>
            </div>
          </div>

          <InfoBanner />

          <div className="cards-row">
            <CapitalGainsCard variant="pre" />
            <div className="cards-arrow">→</div>
            <CapitalGainsCard variant="post" />
          </div>

          <HoldingsTable />
        </main>

        <footer className="app-footer">
          <span>© 2024 KoinX · Not financial advice · Consult a certified tax advisor</span>
        </footer>
      </div>
    </AppProvider>
  );
}

export default App;
