// Design Complete
import React, { useEffect, useRef, memo } from 'react';

function TradingViewWidget() {
 const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-market-overview.js';
    script.type = 'text/javascript';
    script.async = true;
    script.innerHTML = `
      {
        "colorTheme": "light",
        "dateRange": "12M",
        "locale": "en",
        "largeChartUrl": "",
        "isTransparent": true,
        "showFloatingTooltip": true,
        "plotLineColorGrowing": "rgba(46, 125, 50, 1)",
        "plotLineColorFalling": "rgba(198, 40, 40, 1)",
        "gridLineColor": "rgba(240, 243, 250, 0)",
        "scaleFontColor": "#0F0F0F",
        "belowLineFillColorGrowing": "rgba(46, 125, 50, 0.12)",
        "belowLineFillColorFalling": "rgba(198, 40, 40, 0.12)",
        "belowLineFillColorGrowingBottom": "rgba(46, 125, 50, 0)",
        "belowLineFillColorFallingBottom": "rgba(41, 98, 255, 0)",
        "symbolActiveColor": "rgba(41, 98, 255, 0.12)",
        "tabs": [
          {
            "title": "Technology",
            "symbols": [
              { "s": "NASDAQ:AAPL", "d": "Apple Inc.", "logoid": "apple", "currency-logoid": "country/US" },
              { "s": "NASDAQ:GOOG", "d": "Alphabet Inc.", "logoid": "alphabet", "currency-logoid": "country/US" },
              { "s": "NASDAQ:MSFT", "d": "Microsoft Corporation", "logoid": "microsoft", "currency-logoid": "country/US" },
              { "s": "NASDAQ:META", "d": "Meta Platforms Inc.", "logoid": "meta-platforms", "currency-logoid": "country/US" },
              { "s": "NASDAQ:NVDA", "d": "NVIDIA Corporation", "logoid": "nvidia", "currency-logoid": "country/US" },
              { "s": "NASDAQ:TSLA", "d": "Tesla Inc.", "logoid": "tesla", "currency-logoid": "country/US" }
            ],
            "originalTitle": "Technology"
          },
          {
            "title": "Financial",
            "symbols": [
              { "s": "NASDAQ:COIN", "d": "Coinbase Global Inc.", "logoid": "coinbase", "currency-logoid": "country/US" },
              { "s": "NYSE:V", "d": "Visa Inc.", "logoid": "visa", "currency-logoid": "country/US" },
              { "s": "NYSE:JPM", "d": "JPMorgan Chase & Co.", "logoid": "jpmorgan-chase", "currency-logoid": "country/US" },
              { "s": "NYSE:MA", "d": "Mastercard Incorporated", "logoid": "mastercard", "currency-logoid": "country/US" },
              { "s": "NYSE:AXP", "d": "American Express Company", "logoid": "american-express", "currency-logoid": "country/US" },
              { "s": "TSX:RY", "d": "Royal Bank of Canada", "logoid": "royal-bank-of-canada", "currency-logoid": "country/CA" }
            ],
            "originalTitle": "Financial"
          },
          {
            "title": "Services",
            "symbols": [
              { "s": "NASDAQ:AMZN", "d": "Amazon.com Inc.", "logoid": "amazon", "currency-logoid": "country/US" },
              { "s": "NYSE:WMT", "d": "Walmart Inc.", "logoid": "walmart", "currency-logoid": "country/US" },
              { "s": "NASDAQ:PYPL", "d": "PayPal Holdings Inc.", "logoid": "paypal", "currency-logoid": "country/US" },
              { "s": "NASDAQ:SHOP", "d": "Shopify Inc.", "logoid": "shopify", "currency-logoid": "country/US" },
              { "s": "NYSE:SONY", "d": "Sony Group Corporation", "logoid": "sony", "currency-logoid": "country/US" }
            ],
            "originalTitle": "Services"
          }
        ],
        "support_host": "https://www.tradingview.com",
        "width": "100%",
        "height": "100%",
        "showSymbolLogo": true,
        "showChart": true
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
    <div className="tradingview-widget-container" ref={container} style={{ height: '100%', width: '100%' }}>
      <div className="tradingview-widget-container__widget"></div>
    </div>
  );
}

export default memo(TradingViewWidget);