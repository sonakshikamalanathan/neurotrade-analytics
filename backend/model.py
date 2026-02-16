
import yfinance as yf
from statsmodels.tsa.arima.model import ARIMA

def get_stock_data(symbol):
    data = yf.download(symbol, period="2y")
    data = data[['Close']]
    return data

def train_arima(data):
    model = ARIMA(data['Close'], order=(5,1,0))
    model_fit = model.fit()
    return model_fit

def forecast_price(model, steps=7):
    forecast = model.forecast(steps=steps)
    return forecast.tolist()
