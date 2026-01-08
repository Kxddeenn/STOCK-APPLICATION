// Completed Design
import React, { useEffect, useRef, memo } from 'react';

const TradingViewMarketQuotes = () => {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-market-quotes.js';
    script.type = 'text/javascript';
    script.async = true;
    script.innerHTML = `
      {
        "colorTheme": "light",
        "locale": "en",
        "isTransparent": false,
        "backgroundColor": "rgba(255, 255, 255, 1)",
        "showSymbolLogo": false,
        "width": "100%",
        "height": "100%",
        "flex": "1",
        "style": {
          "upColor": "#2E7D32",
          "downColor": "#C62828"
        },
        "symbolsGroups": [
          {
            "name": "US Stocks",
            "symbols": [
              { "name": "NASDAQ:AAPL", "displayName": "Apple Inc." },
              { "name": "NASDAQ:MSFT", "displayName": "Microsoft Corp." },
              { "name": "NASDAQ:GOOGL", "displayName": "Alphabet Inc." },
              { "name": "NASDAQ:AMZN", "displayName": "Amazon.com Inc." },
              { "name": "NASDAQ:NVDA", "displayName": "NVIDIA Corp." },
              { "name": "NYSE:BRK.B", "displayName": "Berkshire Hathaway" },
              { "name": "NYSE:JPM", "displayName": "JPMorgan Chase" },
              { "name": "NYSE:BAC", "displayName": "Bank of America" },
              { "name": "NYSE:WFC", "displayName": "Wells Fargo" },
              { "name": "NYSE:C", "displayName": "Citigroup" },
              { "name": "NASDAQ:TSLA", "displayName": "Tesla Inc." },
              { "name": "NYSE:DIS", "displayName": "The Walt Disney Co." },
              { "name": "NYSE:V", "displayName": "Visa Inc." },
              { "name": "NYSE:MA", "displayName": "Mastercard Inc." },
              { "name": "NYSE:PG", "displayName": "Procter & Gamble" },
              { "name": "NYSE:JNJ", "displayName": "Johnson & Johnson" },
              { "name": "NYSE:WMT", "displayName": "Walmart Inc." },
              { "name": "NYSE:KO", "displayName": "Coca-Cola Co." },
              { "name": "NASDAQ:ADBE", "displayName": "Adobe Inc." },
              { "name": "NASDAQ:PYPL", "displayName": "PayPal Holdings" },
              { "name": "NASDAQ:INTC", "displayName": "Intel Corp." },
              { "name": "NASDAQ:CSCO", "displayName": "Cisco Systems" },
              { "name": "NASDAQ:CMCSA", "displayName": "Comcast Corp." },
              { "name": "NYSE:ORCL", "displayName": "Oracle Corp." }
            ]
          },
          {
            "name": "ETFs & Funds",
            "symbols": [
              { "name": "AMEX:SPY", "displayName": "S&P 500 ETF" },
              { "name": "AMEX:DIA", "displayName": "Dow Jones ETF" },
              { "name": "AMEX:IWM", "displayName": "Russell 2000 ETF" },
              { "name": "AMEX:GLD", "displayName": "Gold ETF" },
              { "name": "AMEX:SLV", "displayName": "Silver ETF" }
            ]
          },
          {
            "name": "Indices",
            "symbols": [
              { "name": "FOREXCOM:SPXUSD", "displayName": "S&P 500" },
              { "name": "FOREXCOM:NSXUSD", "displayName": "Nasdaq 100" },
              { "name": "FOREXCOM:DJI", "displayName": "Dow Jones" },
              { "name": "INDEX:NDX", "displayName": "Nasdaq Composite" },
              { "name": "INDEX:HSI", "displayName": "Hang Seng" }
            ]
          },
          {
            "name": "Cryptocurrencies",
            "symbols": [
              { "name": "BINANCE:BTCUSDT", "displayName": "Bitcoin" },
              { "name": "BINANCE:ETHUSDT", "displayName": "Ethereum" },
              { "name": "BINANCE:SOLUSDT", "displayName": "Solana" },
              { "name": "BINANCE:ADAUSDT", "displayName": "Cardano" },
              { "name": "BINANCE:DOTUSDT", "displayName": "Polkadot" },
              { "name": "BINANCE:DOGEUSDT", "displayName": "Dogecoin" },
              { "name": "BINANCE:AVAXUSDT", "displayName": "Avalanche" },
              { "name": "BINANCE:LINKUSDT", "displayName": "Chainlink" }
            ]
          },
          {
            "name": "International",
            "symbols": [
              { "name": "ASX:CBA", "displayName": "Commonwealth Bank (AU)" },
              { "name": "TSX:RY", "displayName": "Royal Bank of Canada" },
              { "name": "TSX:ENB", "displayName": "Enbridge Inc." }
            ]
          }
        ]
      }`;
    
     if (container.current) {
      container.current.appendChild(script); 
    }

    return () => {
      if (container.current) {
        container.current.innerHTML = '';
      }
    };
  }, []);

  return (
    <div className="tradingview-widget-container" ref={container} style={{ height: '100%', width: '100%' }} >
      <div className="tradingview-widget-container__widget" ></div>
    </div>
  );
};

export default memo(TradingViewMarketQuotes);