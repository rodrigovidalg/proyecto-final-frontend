import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const RegistrationComplete = ({ userData, className = '' }) => {
  const [currentLanguage, setCurrentLanguage] = useState('es');
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') || 'es';
    setCurrentLanguage(savedLanguage);

    const handleLanguageChange = (event) => {
      setCurrentLanguage(event?.detail?.language);
    };

    window.addEventListener('languageChanged', handleLanguageChange);
    return () => window.removeEventListener('languageChanged', handleLanguageChange);
  }, []);

  useEffect(() => {
    setIsAnimating(true);
  }, []);

  const securityFeatures = [
    {
      icon: 'Scan',
      title: currentLanguage === 'es' ? 'Reconocimiento Facial' : 'Facial Recognition',
      description: currentLanguage === 'es' ?'Acceso seguro con tu rostro' :'Secure access with your face'
    },
    {
      icon: 'Shield',
      title: currentLanguage === 'es' ? 'Cifrado Avanzado' : 'Advanced Encryption',
      description: currentLanguage === 'es' ?'Datos protegidos con cifrado militar' :'Data protected with military encryption'
    },
    {
      icon: 'Lock',
      title: currentLanguage === 'es' ? 'Sin Contraseñas' : 'Password-Free',
      description: currentLanguage === 'es' ?'Elimina riesgos de contraseñas débiles' :'Eliminates weak password risks'
    }
  ];

  return (
    <div className={`bg-card rounded-xl border border-border shadow-subtle p-6 ${className}`}>
      {/* Success Animation */}
      <div className="text-center mb-8">
        <div className={`w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4 transition-smooth ${
          isAnimating ? 'animate-breathing' : ''
        }`}>
          <Icon 
            name="CheckCircle" 
            size={40} 
            className={`text-success transition-smooth ${isAnimating ? 'animate-pulse-gentle' : ''}`}
          />
        </div>
        <h2 className="text-3xl font-bold text-foreground mb-2">
          {currentLanguage === 'es' ? '¡Registro Completado!' : 'Registration Complete!'}
        </h2>
        <p className="text-lg text-muted-foreground">
          {currentLanguage === 'es' ?'Tu cuenta biométrica ha sido creada exitosamente' :'Your biometric account has been created successfully'
          }
        </p>
      </div>
      {/* User Summary */}
      <div className="bg-muted rounded-lg p-4 mb-6">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
            <Icon name="User" size={24} className="text-primary-foreground" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">
              {userData?.firstName} {userData?.lastName}
            </h3>
            <p className="text-sm text-muted-foreground">{userData?.email}</p>
            <div className="flex items-center space-x-2 mt-1">
              <Icon name="MapPin" size={14} className="text-muted-foreground" />
              <span className="text-xs text-muted-foreground">
                {userData?.country === 'es' ? 'Guatemala' : 
                 userData?.country === 'mx' ? 'México' :
                 userData?.country === 'ar' ? 'Argentina' :
                 userData?.country === 'co' ? 'Colombia' :
                 userData?.country === 'pe' ? 'Perú' :
                 userData?.country === 'cl' ? 'Chile' :
                 userData?.country === 'us' ? 'Estados Unidos' : 'Otro'}
              </span>
            </div>
          </div>
        </div>
      </div>
      {/* Security Features */}
      <div className="mb-6">
        <h4 className="font-semibold text-foreground mb-4">
          {currentLanguage === 'es' ? 'Características de Seguridad Activadas' : 'Security Features Enabled'}
        </h4>
        <div className="space-y-3">
          {securityFeatures?.map((feature, index) => (
            <div key={index} className="flex items-center space-x-3 p-3 bg-success/5 rounded-lg border border-success/20">
              <div className="w-8 h-8 bg-success/10 rounded-full flex items-center justify-center">
                <Icon name={feature?.icon} size={16} className="text-success" />
              </div>
              <div>
                <h5 className="font-medium text-foreground">{feature?.title}</h5>
                <p className="text-sm text-muted-foreground">{feature?.description}</p>
              </div>
              <Icon name="Check" size={16} className="text-success ml-auto" />
            </div>
          ))}
        </div>
      </div>
      {/* Next Steps */}
      <div className="mb-6">
        <h4 className="font-semibold text-foreground mb-3">
          {currentLanguage === 'es' ? 'Próximos Pasos' : 'Next Steps'}
        </h4>
        <div className="space-y-2">
          <div className="flex items-center space-x-3 text-sm">
            <Icon name="ArrowRight" size={14} className="text-primary" />
            <span className="text-muted-foreground">
              {currentLanguage === 'es' ?'Inicia sesión usando reconocimiento facial' :'Sign in using facial recognition'
              }
            </span>
          </div>
          <div className="flex items-center space-x-3 text-sm">
            <Icon name="ArrowRight" size={14} className="text-primary" />
            <span className="text-muted-foreground">
              {currentLanguage === 'es' ?'Configura métodos de autenticación alternativos' :'Set up alternative authentication methods'
              }
            </span>
          </div>
          <div className="flex items-center space-x-3 text-sm">
            <Icon name="ArrowRight" size={14} className="text-primary" />
            <span className="text-muted-foreground">
              {currentLanguage === 'es' ?'Explora las características de seguridad' :'Explore security features'
              }
            </span>
          </div>
        </div>
      </div>
      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Link to="/facial-recognition-login" className="sm:flex-1">
          <Button
            variant="default"
            size="lg"
            fullWidth
            iconName="Scan"
            iconPosition="left"
          >
            {currentLanguage === 'es' ? 'Iniciar Sesión' : 'Sign In Now'}
          </Button>
        </Link>
        <Button
          variant="outline"
          size="lg"
          iconName="Download"
          iconPosition="left"
          className="sm:flex-1"
          onClick={() => {
            // Mock download setup guide
            const element = document.createElement('a');
            const file = new Blob([
              currentLanguage === 'es' ?'Guía de Configuración Analizador Lexico\n\nTu cuenta ha sido creada exitosamente.\nEmail: '+ userData?.email :'Analizador Lexico Setup Guide\n\nYour account has been created successfully.\nEmail: ' + userData?.email
            ], {type: 'text/plain'});
            element.href = URL.createObjectURL(file);
            element.download = 'analizador-lexico-setup-guide.txt';
            document.body?.appendChild(element);
            element?.click();
            document.body?.removeChild(element);
          }}
        >
          {currentLanguage === 'es' ? 'Descargar Guía' : 'Download Guide'}
        </Button>
      </div>
      {/* Support Information */}
      <div className="mt-6 pt-6 border-t border-border">
        <div className="text-center">
          <p className="text-sm text-muted-foreground mb-2">
            {currentLanguage === 'es' ? '¿Necesitas ayuda?' : 'Need help?'}
          </p>
          <div className="flex flex-col sm:flex-row gap-2 justify-center text-sm">
            <button 
              type="button"
              className="text-primary hover:text-primary/80 transition-micro"
              onClick={() => {/* Support logic */}}
            >
              {currentLanguage === 'es' ? 'Centro de Ayuda' : 'Help Center'}
            </button>
            <span className="hidden sm:inline text-muted-foreground">•</span>
            <button 
              type="button"
              className="text-primary hover:text-primary/80 transition-micro"
              onClick={() => {/* Contact logic */}}
            >
              {currentLanguage === 'es' ? 'Contactar Soporte' : 'Contact Support'}
            </button>
          </div>
        </div>
      </div>
      {/* Security Badge */}
      <div className="mt-6 bg-primary/5 border border-primary/20 rounded-lg p-4">
        <div className="flex items-center justify-center space-x-2">
          <Icon name="Shield" size={16} className="text-primary" />
          <span className="text-sm font-medium text-primary">
            {currentLanguage === 'es' ?'Certificado por Seguridad Española' :'Spanish Security Certified'
            }
          </span>
          <Icon name="Award" size={16} className="text-primary" />
        </div>
      </div>
    </div>
  );
};

export default RegistrationComplete;