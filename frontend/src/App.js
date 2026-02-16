import React, { useEffect, useState } from "react";
import axios from "axios";
import { Line } from "react-chartjs-2";
import "./App.css";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

function App() {
  const [symbol, setSymbol] = useState("");
  const [data, setData] = useState(null);
  const [activeTab, setActiveTab] = useState("price");
  const isLanding = !data;

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = isLanding ? "hidden" : "";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isLanding]);

  const fetchData = async () => {
    if (!symbol) return;
    try {
      const res = await axios.get(`http://127.0.0.1:8000/predict/${symbol}`);
      setData(res.data);
    } catch {
      alert("Error fetching stock data");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") fetchData();
  };

  return (
    <div className={`sv-page ${isLanding ? "sv-pageLanding" : ""}`}>
      <div className="sv-wrapper">
        <h1 className="sv-title">NeuroTrade Analytics</h1>

        {!isLanding && (
          <p className="sv-subtitle">
            AI-powered quantitative market intelligence for price forecasting,
            momentum, volatility, and risk-adjusted performance.
          </p>
        )}

        <div className="sv-search">
          <input
            className="sv-input"
            placeholder="Enter Stock Symbol (e.g. MSFT)"
            value={symbol}
            onChange={(e) => setSymbol(e.target.value.toUpperCase())}
            onKeyDown={handleKeyPress}
          />
          <button className="sv-button" onClick={fetchData}>
            Analyze
          </button>
        </div>

        {!data && (
          <div className="sv-landing">
            <h2>AI-Powered Quantitative Market Intelligence Platform</h2>
            <p>
              NeuroTrade Analytics leverages time-series forecasting, statistical
              modeling, and technical indicator analysis to evaluate short-term
              stock price movement and market risk conditions.
            </p>

            <p>
              Once you enter a stock symbol, the system will:
            </p>

            <ul className="sv-list">
              <li>📈 Forecast upcoming price movement using ARIMA modeling</li>
              <li>📊 Analyze RSI to detect momentum shifts</li>
              <li>📉 Measure rolling volatility for risk evaluation</li>
              <li>💰 Backtest a simple trading strategy</li>
              <li>📐 Calculate Sharpe ratio for risk-adjusted performance</li>
            </ul>

            <p style={{ opacity: 0.6 }}>
              This dashboard simulates how a quantitative trading research
              platform evaluates assets before investment decisions.
            </p>
          </div>
        )}

        {data && (
          <>
            <div className="sv-cards">
              <Card
                title="Current Price"
                value={`$${data.current_price.toFixed(2)}`}
                desc="Latest closing price of the asset."
              />
              <Card
                title="Predicted Change"
                value={`${(data.percent_change * 100).toFixed(2)}%`}
                desc="AI-estimated short-term movement."
              />
              <Card
                title="Signal"
                value={data.signal}
                desc="Trading bias derived from forecast."
              />
              <Card
                title="Sharpe Ratio"
                value={data.sharpe_ratio.toFixed(2)}
                desc="Risk-adjusted strategy performance."
              />
            </div>

            <div className="sv-tabs">
              <Tab id="price" label="Price Forecast" activeTab={activeTab} setActiveTab={setActiveTab} />
              <Tab id="rsi" label="RSI" activeTab={activeTab} setActiveTab={setActiveTab} />
              <Tab id="vol" label="Volatility" activeTab={activeTab} setActiveTab={setActiveTab} />
              <Tab id="strategy" label="Strategy" activeTab={activeTab} setActiveTab={setActiveTab} />
            </div>

            <div className="sv-chartBox">
              {activeTab === "price" && (
                <>
                  <Line
                    data={{
                      labels: [...Array(data.historical.length + data.forecast.length).keys()],
                      datasets: [
                        {
                          label: "Historical",
                          data: data.historical,
                          borderColor: "#00eaff",
                          tension: 0.3
                        },
                        {
                          label: "Forecast",
                          data: [
                            ...Array(data.historical.length).fill(null),
                            ...data.forecast
                          ],
                          borderColor: "#ff4df0",
                          tension: 0.3
                        }
                      ]
                    }}
                    options={{ maintainAspectRatio: false }}
                  />
                  <p className="sv-description">
                    The forecast curve represents predicted short-term movement
                    using ARIMA modeling.
                  </p>
                </>
              )}

              {activeTab === "rsi" && (
                <>
                  <Line
                    data={{
                      labels: data.rsi.map((_, i) => i),
                      datasets: [
                        {
                          label: "RSI",
                          data: data.rsi,
                          borderColor: "#00ff88",
                          tension: 0.3
                        }
                      ]
                    }}
                    options={{ maintainAspectRatio: false }}
                  />
                  <p className="sv-description">
                    RSI above 70 suggests overbought conditions.
                    Below 30 suggests oversold conditions.
                  </p>
                </>
              )}

              {activeTab === "vol" && (
                <>
                  <Line
                    data={{
                      labels: data.volatility.map((_, i) => i),
                      datasets: [
                        {
                          label: "Volatility",
                          data: data.volatility,
                          borderColor: "#ffaa00",
                          tension: 0.3
                        }
                      ]
                    }}
                    options={{ maintainAspectRatio: false }}
                  />
                  <p className="sv-description">
                    Volatility measures the magnitude of price fluctuations.
                    Higher volatility = higher risk exposure.
                  </p>
                </>
              )}

              {activeTab === "strategy" && (
                <>
                  <Line
                    data={{
                      labels: data.strategy_returns.map((_, i) => i),
                      datasets: [
                        {
                          label: "Strategy Returns",
                          data: data.strategy_returns,
                          borderColor: "#ff00ff",
                          tension: 0.3
                        }
                      ]
                    }}
                    options={{ maintainAspectRatio: false }}
                  />
                  <p className="sv-description">
                    Cumulative performance of a simplified AI-based trading strategy.
                  </p>
                </>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const Card = ({ title, value, desc }) => (
  <div className="sv-card">
    <h3 className="sv-cardTitle">{title}</h3>
    <h2 className="sv-cardValue">{value}</h2>
    <p className="sv-cardDesc">{desc}</p>
  </div>
);

const Tab = ({ id, label, activeTab, setActiveTab }) => (
  <button
    onClick={() => setActiveTab(id)}
    className={`sv-tab ${activeTab === id ? "sv-tabActive" : ""}`}
  >
    {label}
  </button>
);

export default App;
