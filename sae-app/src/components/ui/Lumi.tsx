import React from 'react';

interface LumiProps {
  state?: 'default' | 'listening' | 'empathy' | 'thinking';
  size?: 'normal' | 'mini';
}

export const Lumi: React.FC<LumiProps> = ({ state = 'default', size = 'normal' }) => {
  const baseClass = size === 'mini' ? 'lumi-mini' : 'lumi';
  const stateClass = state !== 'default' ? state : '';

  if (size === 'mini') {
    return <div className={`${baseClass} ${stateClass}`} aria-hidden="true" />;
  }

  return (
    <div className="lumi-glow-wrapper" aria-hidden="true">
      <div className={`${baseClass} ${stateClass}`}>
        <span className="lumi-cheeks left" />
        <span className="lumi-cheeks right" />
      </div>
    </div>
  );
};

export default Lumi;
