from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import yfinance as yf
import numpy as np
import pandas as pd
from statsmodels.tsa.arima.model import ARIMA
from sklearn.metrics import mean_squared_error
from math import sqrt

import warnings
warnings.filterwarnings("ignore")

app = FastAPI()

# -----------------------------
# Enable CORS
# -----------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -----------------------------
# Utility: Clean JSON
# -----------------------------
def clean_array(arr):
    return np.nan_to_num(np.array(arr).flatten(), nan=0.0).tolist()

# -----------------------------
# RSI
# -----------------------------
def calculate_rsi(data, period=14):
    delta = data.diff()
    gain = delta.clip(lower=0)
    loss = -delta.clip(upper=0)

    avg_gain = gain.rolling(period).mean()
    avg_loss = loss.rolling(period).mean()

    rs = avg_gain / avg_loss
    rsi = 100 - (100 / (1 + rs))

    return rsi.fillna(0)

# -----------------------------
# Backtesting
# -----------------------------
def backtest_strategy(prices):
    prices = np.array(prices).flatten()
    returns = []

    for i in range(1, len(prices)):
        signal = 1 if prices[i] > prices[i - 1] else -1
        daily_return = signal * ((prices[i] - prices[i - 1]) / prices[i - 1])
        returns.append(daily_return)

    return np.cumsum(returns).tolist()

# -----------------------------
# Routes
# -----------------------------
@app.get("/")
def home():
    return {"message": "NeuroTrade Analytics Backend Running"}

@app.get("/predict/{symbol}")
def predict(symbol: str):
    try:
        stock = yf.download(symbol, period="2y")

        if stock is None or stock.empty:
            return {"error": "Invalid symbol or no data available"}

        data = stock["Close"].dropna()

        if len(data) < 60:
            return {"error": "Not enough historical data"}

        # 🔥 CRITICAL FIX: FORCE 1D ARRAY
        prices = np.array(data).flatten()

        # -----------------------------
        # Indicators
        # -----------------------------
        series_prices = pd.Series(prices)

        ma20 = series_prices.rolling(20).mean()
        ma50 = series_prices.rolling(50).mean()
        rsi = calculate_rsi(series_prices)
        volatility = series_prices.rolling(20).std()

        # -----------------------------
        # Sharpe Ratio (Safe)
        # -----------------------------
        returns = np.diff(prices) / prices[:-1]

        mean_return = float(np.mean(returns))
        std_return = float(np.std(returns))

        sharpe_ratio = (
            (mean_return / std_return) * np.sqrt(252)
            if std_return != 0
            else 0.0
        )

        # -----------------------------
        # ARIMA
        # -----------------------------
        model = ARIMA(prices, order=(5, 1, 0))
        model_fit = model.fit()

        forecast_obj = model_fit.get_forecast(steps=7)

        forecast_values = forecast_obj.predicted_mean
        conf_int = forecast_obj.conf_int()

        conf_lower = conf_int[:, 0]
        conf_upper = conf_int[:, 1]

        # -----------------------------
        # RMSE
        # -----------------------------
        fitted = np.nan_to_num(model_fit.fittedvalues)

        min_len = min(len(prices), len(fitted))
        rmse = float(
            sqrt(mean_squared_error(prices[-min_len:], fitted[-min_len:]))
        )

        # -----------------------------
        # Signal Logic
        # -----------------------------
        current_price = float(prices[-1])
        predicted_price = float(forecast_values[-1])

        percent_change = float(
            ((predicted_price - current_price) / current_price) * 100
        )

        signal = "BUY" if percent_change > 0 else "SELL"

        # -----------------------------
        # Backtesting
        # -----------------------------
        strategy_returns = backtest_strategy(prices[-100:])

        # -----------------------------
        # Final JSON
        # -----------------------------
        return {
            "symbol": symbol.upper(),
            "current_price": current_price,
            "forecast": clean_array(forecast_values),
            "confidence_upper": clean_array(conf_upper),
            "confidence_lower": clean_array(conf_lower),
            "historical": clean_array(prices[-100:]),
            "ma20": clean_array(ma20.values[-100:]),
            "ma50": clean_array(ma50.values[-100:]),
            "rsi": clean_array(rsi.values[-100:]),
            "volatility": clean_array(volatility.values[-100:]),
            "strategy_returns": strategy_returns,
            "percent_change": percent_change,
            "signal": signal,
            "rmse": rmse,
            "sharpe_ratio": sharpe_ratio
        }

    except Exception as e:
        return {"error": str(e)}
