import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import SosModal from './SosModal';

const AppLayout: React.FC = () => {
  const [sosOpen, setSosOpen] = useState(false);

  return (
    <>
      <Navbar onSosClick={() => setSosOpen(true)} />
      <div className="container">
        <Outlet />
      </div>
      <SosModal isOpen={sosOpen} onClose={() => setSosOpen(false)} />
    </>
  );
};

export default AppLayout;
