import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import RegistrationProgress from './components/RegistrationProgress';
import PersonalInfoForm from './components/PersonalInfoForm';
import EmailVerificationForm from './components/EmailVerificationForm';
import FacialCaptureForm from './components/FacialCaptureForm';
import RegistrationComplete from './components/RegistrationComplete';

const UserRegistration = () => {
  const [currentLanguage, setCurrentLanguage] = useState('es');
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gender: '',
    country: ''
  });

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') || 'es';
    setCurrentLanguage(savedLanguage);

    const handleLanguageChange = (event) => {
      setCurrentLanguage(event?.detail?.language);
    };

    window.addEventListener('languageChanged', handleLanguageChange);
    return () => window.removeEventListener('languageChanged', handleLanguageChange);
  }, []);

  const steps = [
    {
      id: 'personal-info',
      title: currentLanguage === 'es' ? 'Información' : 'Information',
      description: currentLanguage === 'es' ? 'Datos personales' : 'Personal details',
      subtitle: currentLanguage === 'es' ? 'Completa tu información personal básica' : 'Complete your basic personal information',
      icon: 'User'
    },
    {
      id: 'email-verification',
      title: currentLanguage === 'es' ? 'Verificación' : 'Verification',
      description: currentLanguage === 'es' ? 'Confirmar email' : 'Confirm email',
      subtitle: currentLanguage === 'es' ? 'Verifica tu dirección de correo electrónico' : 'Verify your email address',
      icon: 'Mail'
    },
    {
      id: 'facial-capture',
      title: currentLanguage === 'es' ? 'Biométrico' : 'Biometric',
      description: currentLanguage === 'es' ? 'Captura facial' : 'Facial capture',
      subtitle: currentLanguage === 'es' ? 'Configura tu autenticación biométrica' : 'Set up your biometric authentication',
      icon: 'Scan'
    },
    {
      id: 'complete',
      title: currentLanguage === 'es' ? 'Completo' : 'Complete',
      description: currentLanguage === 'es' ? 'Finalizado' : 'Finished',
      subtitle: currentLanguage === 'es' ? 'Tu cuenta ha sido creada exitosamente' : 'Your account has been created successfully',
      icon: 'CheckCircle'
    }
  ];

  const handleNext = () => {
    if (currentStep < steps?.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleFormDataChange = (newData) => {
    setFormData(newData);
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <PersonalInfoForm
            onNext={handleNext}
            formData={formData}
            onFormDataChange={handleFormDataChange}
          />
        );
      case 1:
        return (
          <EmailVerificationForm
            onNext={handleNext}
            onBack={handleBack}
            email={formData?.email}
          />
        );
      case 2:
        return (
          <FacialCaptureForm
            onNext={handleNext}
            onBack={handleBack}
          />
        );
      case 3:
        return (
          <RegistrationComplete
            userData={formData}
          />
        );
      default:
        return null;
    }
  };

  return (
    <>
      <Helmet>
        <title>
          {currentLanguage === 'es' ?'Registro de Usuario - Analizador Lexico' :'User Registration - Analizador Lexico'
          }
        </title>
        <meta 
          name="description" 
          content={
            currentLanguage === 'es' ?'Crea tu cuenta segura con autenticación biométrica. Registro rápido y seguro con reconocimiento facial.' :'Create your secure account with biometric authentication. Fast and secure registration with facial recognition.'
          }
        />
        <meta name="keywords" content="registro, biométrico, facial, seguridad, autenticación" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-16">
          <div className="container mx-auto px-4 py-8 max-w-4xl">
            {/* Page Header */}
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold text-foreground mb-4">
                {currentLanguage === 'es' ? 'Crear Cuenta Segura' : 'Create Secure Account'}
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                {currentLanguage === 'es' ?'Únete a la nueva era de autenticación sin contraseñas. Crea tu cuenta biométrica en minutos.' :'Join the new era of passwordless authentication. Create your biometric account in minutes.'
                }
              </p>
            </div>

            {/* Progress Indicator */}
            <RegistrationProgress
              currentStep={currentStep}
              totalSteps={steps?.length}
              steps={steps}
              className="mb-8"
            />

            {/* Step Content */}
            <div className="max-w-2xl mx-auto">
              {renderCurrentStep()}
            </div>

            {/* Security Badges */}
            <div className="mt-12 flex flex-wrap justify-center gap-6">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <div className="w-6 h-6 bg-success/10 rounded-full flex items-center justify-center">
                  <span className="text-xs font-bold text-success">✓</span>
                </div>
                <span>
                  {currentLanguage === 'es' ? 'Cifrado SSL 256-bit' : 'SSL 256-bit Encryption'}
                </span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <div className="w-6 h-6 bg-success/10 rounded-full flex items-center justify-center">
                  <span className="text-xs font-bold text-success">✓</span>
                </div>
                <span>
                  {currentLanguage === 'es' ? 'RGPD Compliant' : 'GDPR Compliant'}
                </span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <div className="w-6 h-6 bg-success/10 rounded-full flex items-center justify-center">
                  <span className="text-xs font-bold text-success">✓</span>
                </div>
                <span>
                  {currentLanguage === 'es' ? 'Certificado ISO 27001' : 'ISO 27001 Certified'}
                </span>
              </div>
            </div>

            {/* Help Section */}
            <div className="mt-8 text-center">
              <p className="text-sm text-muted-foreground mb-2">
                {currentLanguage === 'es' ? '¿Necesitas ayuda durante el registro?' : 'Need help during registration?'}
              </p>
              <div className="flex flex-col sm:flex-row gap-2 justify-center text-sm">
                <button 
                  type="button"
                  className="text-primary hover:text-primary/80 transition-micro"
                  onClick={() => {/* Help logic */}}
                >
                  {currentLanguage === 'es' ? 'Guía de Registro' : 'Registration Guide'}
                </button>
                <span className="hidden sm:inline text-muted-foreground">•</span>
                <button 
                  type="button"
                  className="text-primary hover:text-primary/80 transition-micro"
                  onClick={() => {/* Support logic */}}
                >
                  {currentLanguage === 'es' ? 'Soporte Técnico' : 'Technical Support'}
                </button>
                <span className="hidden sm:inline text-muted-foreground">•</span>
                <button 
                  type="button"
                  className="text-primary hover:text-primary/80 transition-micro"
                  onClick={() => {/* FAQ logic */}}
                >
                  {currentLanguage === 'es' ? 'Preguntas Frecuentes' : 'FAQ'}
                </button>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-card border-t border-border mt-16">
          <div className="container mx-auto px-4 py-6">
            <div className="text-center text-sm text-muted-foreground">
              <p>
                © {new Date()?.getFullYear()} Analizador-Lexico.
                {currentLanguage === 'es' ? ' Todos los derechos reservados.' : ' All rights reserved.'}
              </p>
              <div className="flex justify-center space-x-4 mt-2">
                <button className="hover:text-primary transition-micro">
                  {currentLanguage === 'es' ? 'Privacidad' : 'Privacy'}
                </button>
                <button className="hover:text-primary transition-micro">
                  {currentLanguage === 'es' ? 'Términos' : 'Terms'}
                </button>
                <button className="hover:text-primary transition-micro">
                  {currentLanguage === 'es' ? 'Seguridad' : 'Security'}
                </button>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default UserRegistration;