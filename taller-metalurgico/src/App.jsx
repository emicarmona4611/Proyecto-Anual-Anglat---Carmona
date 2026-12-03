import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Home from './pages/Home';
import Stock from './pages/Stock';
import Projects from './pages/Projects';
import Calendar from './pages/Calendar';
import Contact from './pages/Contact';
import Login from './pages/Login';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('taller_auth') === 'true';
  });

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

  const handleLogin = () => {
    localStorage.setItem('taller_auth', 'true');
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('taller_auth');
    setIsAuthenticated(false);
  };

  const handleUpdateProfile = (newOwner, newShop) => {
    setOwnerName(newOwner);
    setShopName(newShop);
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="app-layout">
      <Sidebar
        currentScreen={currentScreen}
        setScreen={setScreen}
        ownerName={ownerName}
        shopName={shopName}
        onLogout={handleLogout}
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