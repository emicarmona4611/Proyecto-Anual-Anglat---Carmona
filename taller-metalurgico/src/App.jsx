import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Home from './pages/Home';
import Stock from './pages/Stock';
import Projects from './pages/Projects';
import Calendar from './pages/Calendar';
import Contact from './pages/Contact';

export default function App() {
  const [currentScreen, setScreen] = useState('home');
  const [ownerName, setOwnerName] = useState('Luis Suárez');
  const [shopName, setShopName] = useState('Taller Metalúrgico');

  const titles = {
    home: 'Inicio',
    stock: 'Cotizador y Stock',
    projects: 'Proyectos',
    calendar: 'Calendario',
    contact: 'Contacto',
  };

  const handleUpdateProfile = (newOwner, newShop) => {
    setOwnerName(newOwner);
    setShopName(newShop);
  };

  return (
    <div className="app-layout">
      <Sidebar
        currentScreen={currentScreen}
        setScreen={setScreen}
        ownerName={ownerName}
        shopName={shopName}
      />

      <div className="main-wrapper">
        <Topbar title={titles[currentScreen]} />

        {currentScreen === 'home' && <Home />}
        {currentScreen === 'stock' && <Stock />}
        {currentScreen === 'projects' && <Projects />}
        {currentScreen === 'calendar' && <Calendar />}
        {currentScreen === 'contact' && (
          <Contact
            ownerName={ownerName}
            shopName={shopName}
            onUpdateProfile={handleUpdateProfile}
          />
        )}
      </div>
    </div>
  );
}