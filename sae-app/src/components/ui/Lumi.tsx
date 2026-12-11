import React from 'react';

interface LumiProps {
  state?: 'default' | 'listening' | 'empathy';
  size?: 'normal' | 'mini';
}

export const Lumi: React.FC<LumiProps> = ({ state = 'default', size = 'normal' }) => {
  const baseClass = size === 'mini' ? 'lumi-mini' : 'lumi';
  const stateClass = state !== 'default' ? state : '';

  return (
    <div className={`${baseClass} ${stateClass}`} aria-hidden="true"></div>
  );
};
