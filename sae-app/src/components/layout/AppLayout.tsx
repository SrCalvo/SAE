import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import SosModal from './SosModal';
import SakuraPetals from '../ui/SakuraPetals';

const AppLayout: React.FC = () => {
  const [sosOpen, setSosOpen] = useState(false);

  return (
    <>
      <SakuraPetals paused={sosOpen} />
      <Navbar onSosClick={() => setSosOpen(true)} />
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <Outlet />
      </div>
      <SosModal isOpen={sosOpen} onClose={() => setSosOpen(false)} />
    </>
  );
};

export default AppLayout;
