import React, { useState, useEffect, useRef } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const LanguageSelector = ({ 
  onLanguageChange,
  className = '',
  compact = false 
}) => {
  const [currentLanguage, setCurrentLanguage] = useState('es');
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const languages = [
    {
      code: 'es',
      name: 'Español',
      flag: '🇪🇸',
      nativeName: 'Español'
    },
    {
      code: 'en',
      name: 'English',
      flag: '🇺🇸',
      nativeName: 'English'
    }
  ];

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') || 'es';
    setCurrentLanguage(savedLanguage);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef?.current && !dropdownRef?.current?.contains(event?.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLanguageSelect = (languageCode) => {
    setCurrentLanguage(languageCode);
    localStorage.setItem('language', languageCode);
    setIsOpen(false);
    
    if (onLanguageChange) {
      onLanguageChange(languageCode);
    }

    // Trigger a custom event for other components to listen to
    window.dispatchEvent(new CustomEvent('languageChanged', { 
      detail: { language: languageCode } 
    }));
  };

  const getCurrentLanguage = () => {
    return languages?.find(lang => lang?.code === currentLanguage) || languages?.[0];
  };

  const currentLang = getCurrentLanguage();

  if (compact) {
    return (
      <div className={`relative ${className}`} ref={dropdownRef}>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center space-x-1 min-w-0"
        >
          <span className="text-sm">{currentLang?.flag}</span>
          <span className="text-sm font-medium hidden sm:inline">
            {currentLang?.code?.toUpperCase()}
          </span>
          <Icon 
            name={isOpen ? 'ChevronUp' : 'ChevronDown'} 
            size={14} 
            className="transition-micro"
          />
        </Button>
        {isOpen && (
          <div className="absolute top-full right-0 mt-1 w-40 bg-popover border border-border rounded-lg shadow-elevated z-50 animate-slide-in">
            <div className="py-1">
              {languages?.map((language) => (
                <button
                  key={language?.code}
                  onClick={() => handleLanguageSelect(language?.code)}
                  className={`w-full flex items-center space-x-2 px-3 py-2 text-left transition-micro hover:bg-muted ${
                    currentLanguage === language?.code 
                      ? 'bg-accent text-accent-foreground' 
                      : 'text-popover-foreground'
                  }`}
                >
                  <span className="text-sm">{language?.flag}</span>
                  <span className="text-sm font-medium">{language?.nativeName}</span>
                  {currentLanguage === language?.code && (
                    <Icon name="Check" size={14} className="ml-auto text-accent-foreground" />
                  )}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <Button
        variant="outline"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2"
      >
        <Icon name="Globe" size={16} />
        <span className="flex items-center space-x-1">
          <span>{currentLang?.flag}</span>
          <span className="font-medium">{currentLang?.nativeName}</span>
        </span>
        <Icon 
          name={isOpen ? 'ChevronUp' : 'ChevronDown'} 
          size={16} 
          className="transition-micro"
        />
      </Button>
      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-48 bg-popover border border-border rounded-lg shadow-elevated z-50 animate-slide-in">
          <div className="py-2">
            <div className="px-3 py-1 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              {currentLanguage === 'es' ? 'Seleccionar idioma' : 'Select Language'}
            </div>
            {languages?.map((language) => (
              <button
                key={language?.code}
                onClick={() => handleLanguageSelect(language?.code)}
                className={`w-full flex items-center space-x-3 px-3 py-2 text-left transition-micro hover:bg-muted ${
                  currentLanguage === language?.code 
                    ? 'bg-accent text-accent-foreground' 
                    : 'text-popover-foreground'
                }`}
              >
                <span className="text-lg">{language?.flag}</span>
                <div className="flex-1">
                  <div className="font-medium">{language?.nativeName}</div>
                  <div className="text-xs text-muted-foreground">{language?.name}</div>
                </div>
                {currentLanguage === language?.code && (
                  <Icon name="Check" size={16} className="text-accent-foreground" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default LanguageSelector;