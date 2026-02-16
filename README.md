# 🚀 NeuroTrade Analytics

### AI-Powered Stock Market Forecasting & Technical Analysis Platform

NeuroTrade Analytics is a full-stack quantitative finance application
that leverages time-series modeling and technical indicators to analyze
stock market behavior and forecast short-term price movements.

It simulates how a quantitative trading research platform evaluates
assets before making investment decisions.

------------------------------------------------------------------------

## 🌐 Live Architecture

Frontend: React.js\
Backend: FastAPI\
Data Source: Yahoo Finance API\
Model: ARIMA Time-Series Forecasting

------------------------------------------------------------------------

# 📌 Features

## 📈 AI Price Forecasting

-   Uses ARIMA (AutoRegressive Integrated Moving Average)
-   Forecasts next 7 trading sessions
-   Includes confidence intervals

## 📊 Technical Indicators

-   20-day Moving Average (MA20)
-   50-day Moving Average (MA50)
-   RSI (Relative Strength Index)
-   Rolling Volatility

## 💼 Strategy Backtesting

-   Simulated trading strategy
-   Cumulative returns visualization
-   Performance comparison

## 📉 Risk Metrics

-   RMSE (Model error measurement)
-   Sharpe Ratio (Risk-adjusted return)
-   Volatility tracking

## 🎨 Professional Trading Dashboard UI

-   Dark trading terminal theme
-   Neon grid background
-   Interactive charts
-   Multi-tab graph navigation
-   Real-time API integration

------------------------------------------------------------------------

# 🛠 Tech Stack

## Backend

-   FastAPI
-   Uvicorn
-   NumPy
-   Pandas
-   Statsmodels
-   Scikit-Learn
-   SciPy
-   yFinance

## Frontend

-   React.js
-   Axios
-   Chart.js
-   React-ChartJS-2

------------------------------------------------------------------------

# ⚙️ Installation (Local Setup)

## 1️⃣ Clone Repository

``` bash
git clone https://github.com/YOUR_USERNAME/neurotrade-analytics.git
cd neurotrade-analytics
```

------------------------------------------------------------------------

## 2️⃣ Backend Setup

``` bash
cd backend
python -m venv venv
venv\Scripts\activate      # Windows
# source venv/bin/activate  # Mac/Linux

pip install -r requirements.txt
uvicorn main:app --reload
```

Backend runs at:

    http://127.0.0.1:8000

------------------------------------------------------------------------

## 3️⃣ Frontend Setup

``` bash
cd frontend
npm install
npm start
```

Frontend runs at:

    http://localhost:3000

------------------------------------------------------------------------

# 📊 API Endpoint

## GET `/predict/{symbol}`

Example:

    /predict/AAPL

------------------------------------------------------------------------

# 🧠 How It Works

1.  Fetches 2 years of historical data
2.  Cleans and preprocesses closing prices
3.  Calculates technical indicators
4.  Trains ARIMA time-series model
5.  Generates 7-day forecast
6.  Computes confidence intervals
7.  Evaluates model error (RMSE)
8.  Simulates trading strategy
9.  Computes Sharpe ratio
10. Sends structured JSON response to frontend

------------------------------------------------------------------------

# ⚠️ Disclaimer

This project is for educational and research purposes only.\
It does not provide real financial advice.

------------------------------------------------------------------------

# 👩‍💻 Author

Sonakshi Kamalanathan\
B.Tech Student \| AI & Web Development Enthusiast

------------------------------------------------------------------------

# ⭐ Future Improvements

-   LSTM Deep Learning Forecasting
-   Real-time streaming data
-   Portfolio optimization
-   Multi-stock comparison
-   Authentication system
-   Cloud database integration
