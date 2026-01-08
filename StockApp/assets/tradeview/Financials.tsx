// TradingViewWidget.jsx
import React, { useEffect, useRef, memo } from 'react';

type Props = {
  stockName: string;
};

const TradingViewWidgetF = ({ stockName }: Props) => {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    
    if (container.current) {
      container.current.innerHTML = ''; 
    }

    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-financials.js'; 
    script.type = 'text/javascript';
    script.async = true;
    script.innerHTML = `
      {
        "symbol": "${stockName}",
        "colorTheme": "light",
        "displayMode": "regular",
        "isTransparent": false,
        "locale": "en",
        "height": "100%",
        "width": "100%",  // ✅ Fixed: was "width'
        "support_host": "https://www.tradingview.com"
      }`;

    
    if (container.current) {
      container.current.appendChild(script);
    }

   
    return () => {
      if (container.current) {
        container.current.innerHTML = ''; 
      }
    };
  }, [stockName]);

  return (
    <div
      className="tradingview-widget-container"
      ref={container}
      style={{ height: '100%', width: '100%' }}
    >
      
      <div className="tradingview-widget-container__widget"></div>
    </div>
  );
};

export default memo(TradingViewWidgetF);