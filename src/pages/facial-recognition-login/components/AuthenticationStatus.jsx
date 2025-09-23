import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const AuthenticationStatus = ({ 
  cameraPermission = 'prompt',
  detectionConfidence = 0,
  verificationProgress = 0,
  livenessStatus = 'pending',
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

  const getPermissionStatus = () => {
    switch (cameraPermission) {
      case 'granted':
        return {
          icon: 'Camera',
          color: 'text-success',
          bgColor: 'bg-success/10',
          label: currentLanguage === 'es' ? 'Cámara autorizada' : 'Camera authorized'
        };
      case 'denied':
        return {
          icon: 'CameraOff',
          color: 'text-error',
          bgColor: 'bg-error/10',
          label: currentLanguage === 'es' ? 'Cámara bloqueada' : 'Camera blocked'
        };
      default:
        return {
          icon: 'Camera',
          color: 'text-warning',
          bgColor: 'bg-warning/10',
          label: currentLanguage === 'es' ? 'Esperando permisos' : 'Awaiting permission'
        };
    }
  };

  const getLivenessStatus = () => {
    switch (livenessStatus) {
      case 'active':
        return {
          icon: 'Eye',
          color: 'text-success',
          label: currentLanguage === 'es' ? 'Persona real detectada' : 'Live person detected'
        };
      case 'checking':
        return {
          icon: 'ScanLine',
          color: 'text-warning',
          label: currentLanguage === 'es' ? 'Verificando actividad...' : 'Checking liveness...'
        };
      case 'failed':
        return {
          icon: 'AlertTriangle',
          color: 'text-error',
          label: currentLanguage === 'es' ? 'Verificación de actividad fallida' : 'Liveness check failed'
        };
      default:
        return {
          icon: 'Scan',
          color: 'text-muted-foreground',
          label: currentLanguage === 'es' ? 'Esperando verificación' : 'Awaiting verification'
        };
    }
  };

  const permissionStatus = getPermissionStatus();
  const livenessInfo = getLivenessStatus();

  const statusItems = [
    {
      id: 'camera',
      title: currentLanguage === 'es' ? 'Estado de la Cámara' : 'Camera Status',
      ...permissionStatus
    },
    {
      id: 'detection',
      title: currentLanguage === 'es' ? 'Confianza de Detección' : 'Detection Confidence',
      icon: 'Target',
      color: detectionConfidence > 80 ? 'text-success' : 
             detectionConfidence > 50 ? 'text-warning' : 'text-muted-foreground',
      bgColor: detectionConfidence > 80 ? 'bg-success/10' : 
               detectionConfidence > 50 ? 'bg-warning/10' : 'bg-muted/10',
      label: `${Math.round(detectionConfidence)}%`,
      progress: detectionConfidence
    },
    {
      id: 'verification',
      title: currentLanguage === 'es' ? 'Progreso de Verificación' : 'Verification Progress',
      icon: 'CheckCircle',
      color: verificationProgress === 100 ? 'text-success' : 
             verificationProgress > 0 ? 'text-primary' : 'text-muted-foreground',
      bgColor: verificationProgress === 100 ? 'bg-success/10' : 
               verificationProgress > 0 ? 'bg-primary/10' : 'bg-muted/10',
      label: `${Math.round(verificationProgress)}%`,
      progress: verificationProgress
    },
    {
      id: 'liveness',
      title: currentLanguage === 'es' ? 'Detección de Actividad' : 'Liveness Detection',
      ...livenessInfo
    }
  ];

  return (
    <div className={`bg-card rounded-xl border border-border p-6 ${className}`}>
      <div className="flex items-center space-x-2 mb-6">
        <Icon name="Shield" size={20} className="text-primary" />
        <h3 className="text-lg font-semibold text-foreground">
          {currentLanguage === 'es' ? 'Estado de Autenticación' : 'Authentication Status'}
        </h3>
      </div>
      <div className="space-y-4">
        {statusItems?.map((item) => (
          <div key={item?.id} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className={`p-1.5 rounded-lg ${item?.bgColor}`}>
                  <Icon 
                    name={item?.icon} 
                    size={16} 
                    className={`${item?.color} ${
                      item?.id === 'liveness' && livenessStatus === 'checking' ? 'animate-pulse-gentle' : ''
                    }`}
                  />
                </div>
                <span className="text-sm font-medium text-foreground">
                  {item?.title}
                </span>
              </div>
              <span className={`text-sm font-medium ${item?.color}`}>
                {item?.label}
              </span>
            </div>

            {item?.progress !== undefined && (
              <div className="w-full bg-muted rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-500 ${
                    item?.progress === 100 ? 'bg-success' :
                    item?.progress > 0 ? 'bg-primary' : 'bg-muted-foreground'
                  }`}
                  style={{ width: `${item?.progress}%` }}
                />
              </div>
            )}
          </div>
        ))}
      </div>
      {/* Overall Status Summary */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center space-x-2">
          <Icon 
            name={
              verificationProgress === 100 ? 'CheckCircle' :
              verificationProgress > 0 ? 'Clock' : 'AlertCircle'
            } 
            size={16} 
            className={
              verificationProgress === 100 ? 'text-success' :
              verificationProgress > 0 ? 'text-warning' : 'text-muted-foreground'
            }
          />
          <span className="text-sm text-muted-foreground">
            {verificationProgress === 100 
              ? (currentLanguage === 'es' ? 'Autenticación completada' : 'Authentication completed')
              : verificationProgress > 0 
              ? (currentLanguage === 'es' ? 'Autenticación en progreso...' : 'Authentication in progress...')
              : (currentLanguage === 'es' ? 'Esperando inicio de autenticación' : 'Awaiting authentication start')
            }
          </span>
        </div>
      </div>
    </div>
  );
};

export default AuthenticationStatus;