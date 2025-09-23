import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FallbackOptions = ({ 
  onMethodSelect,
  isVisible = false,
  className = ''
}) => {
  const [currentLanguage, setCurrentLanguage] = useState('es');
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') || 'es';
    setCurrentLanguage(savedLanguage);

    const handleLanguageChange = (event) => {
      setCurrentLanguage(event?.detail?.language);
    };

    window.addEventListener('languageChanged', handleLanguageChange);
    return () => window.removeEventListener('languageChanged', handleLanguageChange);
  }, []);

  const fallbackMethods = [
    {
      id: 'qr',
      icon: 'QrCode',
      title: currentLanguage === 'es' ? 'Código QR' : 'QR Code',
      description: currentLanguage === 'es' ?'Escanee un código QR desde otro dispositivo' :'Scan a QR code from another device',
      action: currentLanguage === 'es' ? 'Usar QR' : 'Use QR',
      available: true
    },
    {
      id: 'backup',
      icon: 'Key',
      title: currentLanguage === 'es' ? 'Código de respaldo' : 'Backup Code',
      description: currentLanguage === 'es' ?'Ingrese su código de respaldo personal' :'Enter your personal backup code',
      action: currentLanguage === 'es' ? 'Usar código' : 'Use code',
      available: true
    },
    {
      id: 'email',
      icon: 'Mail',
      title: currentLanguage === 'es' ? 'Verificación por email' : 'Email Verification',
      description: currentLanguage === 'es' ?'Reciba un enlace de verificación por correo' :'Receive a verification link via email',
      action: currentLanguage === 'es' ? 'Enviar email' : 'Send email',
      available: true
    },
    {
      id: 'sms',
      icon: 'MessageSquare',
      title: currentLanguage === 'es' ? 'SMS' : 'SMS',
      description: currentLanguage === 'es' ?'Reciba un código por mensaje de texto' :'Receive a code via text message',
      action: currentLanguage === 'es' ? 'Enviar SMS' : 'Send SMS',
      available: false
    }
  ];

  const handleMethodSelect = (methodId) => {
    if (onMethodSelect) {
      onMethodSelect(methodId);
    }
  };

  if (!isVisible) {
    return null;
  }

  return (
    <div className={`bg-card rounded-xl border border-border ${className}`}>
      {/* Header */}
      <div className="p-4 border-b border-border">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full flex items-center justify-between text-left transition-micro hover:opacity-80"
        >
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-secondary/10 rounded-lg">
              <Icon name="Shield" size={18} className="text-secondary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">
                {currentLanguage === 'es' ? 'Métodos alternativos' : 'Alternative methods'}
              </h3>
              <p className="text-sm text-muted-foreground">
                {currentLanguage === 'es' ?'Otras formas de acceder a su cuenta' :'Other ways to access your account'
                }
              </p>
            </div>
          </div>
          <Icon 
            name={isExpanded ? 'ChevronUp' : 'ChevronDown'} 
            size={20} 
            className="text-muted-foreground transition-micro"
          />
        </button>
      </div>
      {/* Expanded Content */}
      {isExpanded && (
        <div className="p-4 space-y-3">
          {fallbackMethods?.map((method) => (
            <div
              key={method?.id}
              className={`flex items-center justify-between p-3 rounded-lg border transition-micro ${
                method?.available 
                  ? 'border-border hover:border-primary/50 hover:bg-muted/50 cursor-pointer' :'border-muted bg-muted/30 cursor-not-allowed opacity-60'
              }`}
              onClick={() => method?.available && handleMethodSelect(method?.id)}
            >
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${
                  method?.available ? 'bg-primary/10' : 'bg-muted'
                }`}>
                  <Icon 
                    name={method?.icon} 
                    size={16} 
                    className={method?.available ? 'text-primary' : 'text-muted-foreground'}
                  />
                </div>
                <div>
                  <h4 className="font-medium text-foreground">
                    {method?.title}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {method?.description}
                  </p>
                </div>
              </div>
              
              {method?.available ? (
                <Button variant="outline" size="sm">
                  {method?.action}
                </Button>
              ) : (
                <span className="text-xs text-muted-foreground px-2 py-1 bg-muted rounded">
                  {currentLanguage === 'es' ? 'No disponible' : 'Unavailable'}
                </span>
              )}
            </div>
          ))}
        </div>
      )}
      {/* Footer */}
      <div className="p-4 border-t border-border bg-muted/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Icon name="HelpCircle" size={14} />
            <span>
              {currentLanguage === 'es' ? '¿Necesita ayuda?' : 'Need help?'}
            </span>
          </div>
          
          <div className="flex items-center space-x-2">
            <Link 
              to="/user-registration"
              className="text-sm text-primary hover:text-primary/80 transition-micro"
            >
              {currentLanguage === 'es' ? 'Crear cuenta' : 'Create account'}
            </Link>
            <span className="text-muted-foreground">•</span>
            <button className="text-sm text-primary hover:text-primary/80 transition-micro">
              {currentLanguage === 'es' ? 'Soporte' : 'Support'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FallbackOptions;