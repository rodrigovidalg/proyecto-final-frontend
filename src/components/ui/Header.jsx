import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('es');
  const [securityStatus, setSecurityStatus] = useState('secure');
  const location = useLocation();

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') || 'es';
    setCurrentLanguage(savedLanguage);
  }, []);

  const handleLanguageChange = (lang) => {
    setCurrentLanguage(lang);
    localStorage.setItem('language', lang);
  };

  const navigationItems = [
    {
      path: '/user-registration',
      label: currentLanguage === 'es' ? 'Registro' : 'Register',
      icon: 'UserPlus'
    },
    {
      path: '/facial-recognition-login',
      label: currentLanguage === 'es' ? 'Iniciar Sesión' : 'Login',
      icon: 'LogIn'
    }
  ];

  const getSecurityStatusIcon = () => {
    switch (securityStatus) {
      case 'secure':
        return { icon: 'Shield', color: 'text-success' };
      case 'warning':
        return { icon: 'AlertTriangle', color: 'text-warning' };
      case 'error':
        return { icon: 'ShieldAlert', color: 'text-error' };
      default:
        return { icon: 'Shield', color: 'text-muted-foreground' };
    }
  };

  const securityIcon = getSecurityStatusIcon();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card border-b border-border shadow-subtle">
      <div className="flex items-center justify-between h-16 px-4 lg:px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2 transition-micro hover:opacity-80">
          <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
            <Icon name="Scan" size={20} color="white" />
          </div>
          <span className="text-xl font-semibold text-foreground">
            Analizador-Lexico
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1">
          {navigationItems?.map((item) => {
            const isActive = location?.pathname === item?.path;
            return (
              <Link
                key={item?.path}
                to={item?.path}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-micro ${
                  isActive
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <Icon name={item?.icon} size={18} />
                <span className="font-medium">{item?.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Section */}
        <div className="flex items-center space-x-3">
          {/* Security Status Indicator */}
          <div className="hidden sm:flex items-center space-x-2 px-3 py-1.5 bg-muted rounded-lg">
            <Icon 
              name={securityIcon?.icon} 
              size={16} 
              className={securityIcon?.color}
            />
            <span className="text-sm font-medium text-muted-foreground">
              {currentLanguage === 'es' ? 'Seguro' : 'Secure'}
            </span>
          </div>

          {/* Language Selector */}
          <div className="relative">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleLanguageChange(currentLanguage === 'es' ? 'en' : 'es')}
              className="flex items-center space-x-1"
            >
              <Icon name="Globe" size={16} />
              <span className="text-sm font-medium">{currentLanguage?.toUpperCase()}</span>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Icon name={isMenuOpen ? 'X' : 'Menu'} size={20} />
          </Button>
        </div>
      </div>
      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-card border-t border-border shadow-elevated">
          <nav className="px-4 py-3 space-y-1">
            {navigationItems?.map((item) => {
              const isActive = location?.pathname === item?.path;
              return (
                <Link
                  key={item?.path}
                  to={item?.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`flex items-center space-x-3 px-3 py-3 rounded-lg transition-micro ${
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                >
                  <Icon name={item?.icon} size={20} />
                  <span className="font-medium">{item?.label}</span>
                </Link>
              );
            })}
            
            {/* Mobile Security Status */}
            <div className="flex items-center space-x-3 px-3 py-3 mt-2 border-t border-border">
              <Icon 
                name={securityIcon?.icon} 
                size={20} 
                className={securityIcon?.color}
              />
              <span className="font-medium text-muted-foreground">
                {currentLanguage === 'es' ? 'Estado: Seguro' : 'Status: Secure'}
              </span>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;