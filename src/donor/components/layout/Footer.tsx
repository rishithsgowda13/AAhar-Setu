import React from 'react';
import { Home, LayoutDashboard, Radio, Flame, Bell, Globe, User } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import './Footer.css';

export const Footer: React.FC = () => {
  const { role } = useAuth();
  const location = useLocation();

  const isReceiver = role === 'receiver';

  const navItems = [
    { 
      to: "/", 
      icon: <Home size={20} />, 
      label: "Home", 
      active: location.pathname === '/' 
    },
    { 
      to: isReceiver ? "/receiver" : "/dashboard", 
      icon: <LayoutDashboard size={20} />, 
      label: "Dashboard", 
      active: ['/receiver', '/dashboard'].includes(location.pathname) 
    },
    { 
      to: isReceiver ? "/receiver/explore" : "/explore", 
      icon: <Globe size={20} />, 
      label: "Explore Food", 
      active: location.pathname.includes('/explore') 
    },
    { 
      to: "/traceability", 
      icon: <Radio size={20} />, 
      label: "Traceability", 
      active: location.pathname === '/traceability' 
    },
    { 
      to: isReceiver ? "/receiver/disasters" : "/disasters", 
      icon: <Flame size={20} />, 
      label: "Disasters", 
      active: ['/disasters', '/receiver/disasters'].includes(location.pathname) 
    },
    { 
      to: isReceiver ? "/receiver/notifications" : "/notifications", 
      icon: <Bell size={20} />, 
      label: "Alerts", 
      active: ['/notifications', '/receiver/notifications'].includes(location.pathname) 
    },
    { 
      to: "/profile", 
      icon: <User size={20} />, 
      label: "Profile", 
      active: location.pathname === '/profile' 
    }
  ];

  return (
    <>
      <footer className="static-disclaimer-footer">
        <div className="disclaimer-content">
          <p>
            <strong>Disclaimer:</strong> We are not responsible for the quality, safety, or condition of the food donated or received. Aahara Setu is solely a platform connecting individuals with surplus food (donors) to those in need (receivers). Please inspect all food carefully before consumption.
          </p>
        </div>
      </footer>

      <div className="floating-footer-wrapper">
        <div className="floating-footer-dock">
          <div className="dock-icons">
            {navItems.map((item, index) => (
              <Link 
                key={index} 
                to={item.to} 
                className={`dock-item ${item.active ? 'active' : ''}`}
              >
                <span className="dock-item-icon">{item.icon}</span>
                <span className="dock-item-label">{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
