import React, { useState, useEffect } from 'react';

interface TooltipProps {
  children: React.ReactNode;
  content: string;
  delay?: number;
  position?: 'top' | 'bottom' | 'left' | 'right';
  showOnLoad?: boolean;
}

export const Tooltip: React.FC<TooltipProps> = ({ children, content, delay = 400, position = 'top', showOnLoad = false }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [hasShownLoad, setHasShownLoad] = useState(false);

  useEffect(() => {
    if (showOnLoad && !hasShownLoad) {
      setIsVisible(true);
      setHasShownLoad(true);
      const timer = setTimeout(() => setIsVisible(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [showOnLoad, hasShownLoad]);

  let timeout: any;
  const showTip = () => {
    timeout = setTimeout(() => {
      setIsVisible(true);
    }, delay);
  };

  const hideTip = () => {
    clearInterval(timeout);
    setIsVisible(false);
  };

  return (
    <div
      className="tooltip-container"
      onMouseEnter={showTip}
      onMouseLeave={hideTip}
      onFocus={showTip}
      onBlur={hideTip}
      style={{ position: 'relative', display: 'inline-flex' }}
    >
      {children}
      {isVisible && (
        <div className={`tooltip-box tooltip-${position}`} role="tooltip" aria-live="polite">
          {content}
        </div>
      )}
      <style>{`
        .tooltip-box {
          position: absolute;
          background-color: var(--primary-text);
          color: var(--bg-primary);
          padding: 8px 12px;
          border-radius: 8px;
          font-size: 0.85rem;
          font-weight: 600;
          white-space: nowrap;
          z-index: 1000;
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
          animation: tooltipFade 0.2s ease-out forwards;
          pointer-events: none;
        }
        .tooltip-box::after {
          content: '';
          position: absolute;
          border-width: 6px;
          border-style: solid;
        }
        .tooltip-top {
          bottom: calc(100% + 10px);
          left: 50%;
          transform: translateX(-50%);
        }
        .tooltip-top::after {
          top: 100%; left: 50%; margin-left: -6px;
          border-color: var(--primary-text) transparent transparent transparent;
        }
        .tooltip-bottom {
          top: calc(100% + 10px);
          left: 50%;
          transform: translateX(-50%);
        }
        .tooltip-bottom::after {
          bottom: 100%; left: 50%; margin-left: -6px;
          border-color: transparent transparent var(--primary-text) transparent;
        }
        @keyframes tooltipFade {
          from { opacity: 0; transform: translate(-50%, 5px); }
          to { opacity: 1; transform: translate(-50%, 0); }
        }
      `}</style>
    </div>
  );
};

export default Tooltip;
