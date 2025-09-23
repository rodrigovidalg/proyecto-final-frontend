import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const InstructionPanel = ({ 
  currentStep = 'position',
  detectionStatus = 'idle',
  livenessChallenge = null,
  className = ''
}) => {
  const [currentLanguage, setCurrentLanguage] = useState('es');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') || 'es';
    setCurrentLanguage(savedLanguage);

    const handleLanguageChange = (event) => {
      setCurrentLanguage(event?.detail?.language);
    };

    window.addEventListener('languageChanged', handleLanguageChange);
    return () => window.removeEventListener('languageChanged', handleLanguageChange);
  }, []);

  const getInstructions = () => {
    const instructions = {
      es: {
        position: {
          title: 'Posicione su rostro',
          description: 'Coloque su cara dentro del marco y manténgase quieto',
          icon: 'User',
          tips: [
            'Mantenga una distancia de 30-50 cm de la pantalla',
            'Asegúrese de que su rostro esté bien iluminado',
            'Retire gafas de sol o sombreros si es posible'
          ]
        },
        detecting: {
          title: 'Detectando rostro...',
          description: 'Manténgase quieto mientras procesamos su imagen',
          icon: 'ScanLine',
          tips: [
            'No se mueva hasta que aparezca la confirmación',
            'Mantenga los ojos abiertos y mire a la cámara',
            'Evite movimientos bruscos'
          ]
        },
        liveness: {
          title: 'Verificación de actividad',
          description: livenessChallenge || 'Siga las instrucciones en pantalla',
          icon: 'Eye',
          tips: [
            'Realice la acción solicitada lentamente',
            'Mantenga su rostro visible en todo momento',
            'Complete la acción cuando se le indique'
          ]
        },
        verified: {
          title: '¡Verificación exitosa!',
          description: 'Su identidad ha sido confirmada correctamente',
          icon: 'CheckCircle',
          tips: [
            'Autenticación completada con éxito',
            'Será redirigido automáticamente',
            'Sesión iniciada de forma segura'
          ]
        },
        failed: {
          title: 'Verificación fallida',
          description: 'No se pudo verificar su identidad. Inténtelo de nuevo',
          icon: 'XCircle',
          tips: [
            'Asegúrese de que su rostro esté bien visible',
            'Mejore la iluminación si es necesario',
            'Puede usar un método alternativo si persiste el problema'
          ]
        }
      },
      en: {
        position: {
          title: 'Position your face',
          description: 'Place your face within the frame and stay still',
          icon: 'User',
          tips: [
            'Maintain a distance of 30-50 cm from the screen',
            'Ensure your face is well-lit',
            'Remove sunglasses or hats if possible'
          ]
        },
        detecting: {
          title: 'Detecting face...',
          description: 'Stay still while we process your image',
          icon: 'ScanLine',
          tips: [
            'Don\'t move until confirmation appears',
            'Keep your eyes open and look at the camera',
            'Avoid sudden movements'
          ]
        },
        liveness: {
          title: 'Liveness verification',
          description: livenessChallenge || 'Follow the on-screen instructions',
          icon: 'Eye',
          tips: [
            'Perform the requested action slowly',
            'Keep your face visible at all times',
            'Complete the action when prompted'
          ]
        },
        verified: {
          title: 'Verification successful!',
          description: 'Your identity has been confirmed correctly',
          icon: 'CheckCircle',
          tips: [
            'Authentication completed successfully',
            'You will be redirected automatically',
            'Session started securely'
          ]
        },
        failed: {
          title: 'Verification failed',
          description: 'Could not verify your identity. Please try again',
          icon: 'XCircle',
          tips: [
            'Make sure your face is clearly visible',
            'Improve lighting if necessary',
            'You can use an alternative method if the problem persists'
          ]
        }
      }
    };

    return instructions?.[currentLanguage]?.[currentStep] || instructions?.[currentLanguage]?.position;
  };

  const getCurrentStepInfo = () => {
    switch (detectionStatus) {
      case 'detecting':
        return 'detecting';
      case 'verified':
        return 'verified';
      case 'failed':
        return 'failed';
      default:
        return currentStep;
    }
  };

  const stepInfo = getInstructions();
  const actualStep = getCurrentStepInfo();

  const getStepColor = () => {
    switch (actualStep) {
      case 'verified':
        return 'text-success';
      case 'failed':
        return 'text-error';
      case 'detecting': case'liveness':
        return 'text-warning';
      default:
        return 'text-primary';
    }
  };

  const getStepBgColor = () => {
    switch (actualStep) {
      case 'verified':
        return 'bg-success/10';
      case 'failed':
        return 'bg-error/10';
      case 'detecting': case'liveness':
        return 'bg-warning/10';
      default:
        return 'bg-primary/10';
    }
  };

  return (
    <div className={`bg-card rounded-xl border border-border p-6 ${className}`}>
      {/* Header */}
      <div className="flex items-center space-x-3 mb-4">
        <div className={`p-2 rounded-lg ${getStepBgColor()}`}>
          <Icon 
            name={stepInfo?.icon} 
            size={20} 
            className={`${getStepColor()} ${
              actualStep === 'detecting' ? 'animate-pulse-gentle' : ''
            }`}
          />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">
            {stepInfo?.title}
          </h3>
          <p className="text-sm text-muted-foreground">
            {stepInfo?.description}
          </p>
        </div>
      </div>
      {/* Liveness Challenge Display */}
      {actualStep === 'liveness' && livenessChallenge && (
        <div className="mb-4 p-4 bg-warning/10 rounded-lg border border-warning/20">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Zap" size={16} className="text-warning" />
            <span className="text-sm font-medium text-warning">
              {currentLanguage === 'es' ? 'Acción requerida' : 'Action required'}
            </span>
          </div>
          <p className="text-sm text-foreground font-medium">
            {livenessChallenge}
          </p>
        </div>
      )}
      {/* Tips */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold text-foreground">
          {currentLanguage === 'es' ? 'Consejos útiles:' : 'Helpful tips:'}
        </h4>
        <ul className="space-y-2">
          {stepInfo?.tips?.map((tip, index) => (
            <li key={index} className="flex items-start space-x-2">
              <Icon 
                name="CheckCircle" 
                size={14} 
                className="text-success mt-0.5 flex-shrink-0" 
              />
              <span className="text-sm text-muted-foreground">
                {tip}
              </span>
            </li>
          ))}
        </ul>
      </div>
      {/* Progress Indicator */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>
            {currentLanguage === 'es' ? 'Progreso' : 'Progress'}
          </span>
          <span>
            {actualStep === 'verified' ? '100%' : 
             actualStep === 'detecting' || actualStep === 'liveness' ? '75%' :
             actualStep === 'failed' ? '0%' : '25%'}
          </span>
        </div>
        <div className="w-full bg-muted rounded-full h-1.5 mt-2">
          <div 
            className={`h-1.5 rounded-full transition-all duration-500 ${
              actualStep === 'verified' ? 'bg-success w-full' :
              actualStep === 'detecting' || actualStep === 'liveness' ? 'bg-warning w-3/4' :
              actualStep === 'failed' ? 'bg-error w-0' : 'bg-primary w-1/4'
            }`}
          />
        </div>
      </div>
    </div>
  );
};

export default InstructionPanel;