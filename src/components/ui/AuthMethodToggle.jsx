import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const AuthMethodToggle = ({ 
  currentMethod = 'facial',
  onMethodChange,
  availableMethods = ['facial', 'qr', 'fallback'],
  disabled = false,
  className = ''
}) => {
  const [currentLanguage, setCurrentLanguage] = useState('es');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') || 'es';
    setCurrentLanguage(savedLanguage);

    const handleLanguageChange = (event) => {
      setCurrentLanguage(event?.detail?.language);
    };

    window.addEventListener('languageChanged', handleLanguageChange);
    return () => window.removeEventListener('languageChanged', handleLanguageChange);
  }, []);

  const authMethods = {
    facial: {
      id: 'facial',
      icon: 'Scan',
      label: currentLanguage === 'es' ? 'Reconocimiento Facial' : 'Facial Recognition',
      shortLabel: currentLanguage === 'es' ? 'Facial' : 'Face',
      description: currentLanguage === 'es' ?'Autenticación mediante reconocimiento facial' :'Authentication via facial recognition',
      status: 'primary'
    },
    qr: {
      id: 'qr',
      icon: 'QrCode',
      label: currentLanguage === 'es' ? 'Código QR' : 'QR Code',
      shortLabel: currentLanguage === 'es' ? 'QR' : 'QR',
      description: currentLanguage === 'es' ?'Autenticación mediante código QR' :'Authentication via QR code',
      status: 'secondary'
    },
    fallback: {
      id: 'fallback',
      icon: 'Key',
      label: currentLanguage === 'es' ? 'Método Alternativo' : 'Alternative Method',
      shortLabel: currentLanguage === 'es' ? 'Alt' : 'Alt',
      description: currentLanguage === 'es' ?'Método de autenticación alternativo' :'Alternative authentication method',
      status: 'outline'
    }
  };

  const handleMethodChange = (methodId) => {
    if (disabled || methodId === currentMethod) return;
    
    setIsOpen(false);
    if (onMethodChange) {
      onMethodChange(methodId);
    }
  };

  const getCurrentMethod = () => {
    return authMethods?.[currentMethod] || authMethods?.facial;
  };

  const getAvailableMethods = () => {
    return availableMethods?.map(methodId => authMethods?.[methodId])?.filter(Boolean);
  };

  const currentMethodData = getCurrentMethod();
  const methods = getAvailableMethods();

  // If only one method is available, show a simple indicator
  if (methods?.length <= 1) {
    return (
      <div className={`flex items-center space-x-2 px-3 py-2 bg-muted rounded-lg ${className}`}>
        <Icon 
          name={currentMethodData?.icon} 
          size={16} 
          className="text-primary"
        />
        <span className="text-sm font-medium text-foreground">
          {currentMethodData?.shortLabel}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      {/* Current Method Display */}
      <Button
        variant={disabled ? 'ghost' : 'outline'}
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        className="flex items-center space-x-2 min-w-0"
      >
        <Icon 
          name={currentMethodData?.icon} 
          size={16} 
          className={disabled ? 'text-muted-foreground' : 'text-primary'}
        />
        <span className="font-medium">
          {currentMethodData?.shortLabel}
        </span>
        {!disabled && methods?.length > 1 && (
          <Icon 
            name={isOpen ? 'ChevronUp' : 'ChevronDown'} 
            size={14} 
            className="transition-micro"
          />
        )}
      </Button>
      {/* Method Selection Dropdown */}
      {isOpen && !disabled && (
        <div className="absolute top-full left-0 mt-2 w-64 bg-popover border border-border rounded-lg shadow-elevated z-50 animate-slide-in">
          <div className="py-2">
            <div className="px-3 py-1 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              {currentLanguage === 'es' ? 'Método de autenticación' : 'Authentication Method'}
            </div>
            
            {methods?.map((method) => (
              <button
                key={method?.id}
                onClick={() => handleMethodChange(method?.id)}
                className={`w-full flex items-start space-x-3 px-3 py-3 text-left transition-micro hover:bg-muted ${
                  currentMethod === method?.id 
                    ? 'bg-accent text-accent-foreground' 
                    : 'text-popover-foreground'
                }`}
              >
                <Icon 
                  name={method?.icon} 
                  size={18} 
                  className={currentMethod === method?.id ? 'text-accent-foreground' : 'text-primary'}
                />
                <div className="flex-1 min-w-0">
                  <div className="font-medium">{method?.label}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    {method?.description}
                  </div>
                </div>
                {currentMethod === method?.id && (
                  <Icon 
                    name="Check" 
                    size={16} 
                    className="text-accent-foreground mt-0.5"
                  />
                )}
              </button>
            ))}
          </div>
          
          {/* Quick Switch Buttons */}
          <div className="border-t border-border px-3 py-2">
            <div className="flex space-x-1">
              {methods?.map((method) => (
                <Button
                  key={method?.id}
                  variant={currentMethod === method?.id ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => handleMethodChange(method?.id)}
                  className="flex-1"
                >
                  <Icon name={method?.icon} size={14} />
                </Button>
              ))}
            </div>
          </div>
        </div>
      )}
      {/* Click outside handler */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
};

export default AuthMethodToggle;