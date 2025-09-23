import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';

const SecurityStatusIndicator = ({ 
  cameraPermission = 'granted',
  biometricStatus = 'ready',
  connectionStatus = 'secure',
  className = ''
}) => {
  const [currentLanguage, setCurrentLanguage] = useState('es');
  const [overallStatus, setOverallStatus] = useState('secure');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') || 'es';
    setCurrentLanguage(savedLanguage);
  }, []);

  useEffect(() => {
    // Determine overall security status based on individual components
    if (cameraPermission === 'denied' || connectionStatus === 'insecure') {
      setOverallStatus('error');
    } else if (cameraPermission === 'prompt' || biometricStatus === 'processing') {
      setOverallStatus('warning');
    } else if (cameraPermission === 'granted' && biometricStatus === 'ready' && connectionStatus === 'secure') {
      setOverallStatus('secure');
    } else {
      setOverallStatus('warning');
    }
  }, [cameraPermission, biometricStatus, connectionStatus]);

  const getStatusConfig = () => {
    switch (overallStatus) {
      case 'secure':
        return {
          icon: 'Shield',
          color: 'text-success',
          bgColor: 'bg-success/10',
          label: currentLanguage === 'es' ? 'Seguro' : 'Secure',
          description: currentLanguage === 'es' ?'Todos los sistemas funcionan correctamente' :'All systems operating normally'
        };
      case 'warning':
        return {
          icon: 'AlertTriangle',
          color: 'text-warning',
          bgColor: 'bg-warning/10',
          label: currentLanguage === 'es' ? 'Atención' : 'Attention',
          description: currentLanguage === 'es' ?'Verificando permisos del sistema' :'Checking system permissions'
        };
      case 'error':
        return {
          icon: 'ShieldAlert',
          color: 'text-error',
          bgColor: 'bg-error/10',
          label: currentLanguage === 'es' ? 'Error' : 'Error',
          description: currentLanguage === 'es' ?'Se requiere acción del usuario' :'User action required'
        };
      default:
        return {
          icon: 'Shield',
          color: 'text-muted-foreground',
          bgColor: 'bg-muted',
          label: currentLanguage === 'es' ? 'Desconocido' : 'Unknown',
          description: currentLanguage === 'es' ?'Estado del sistema desconocido' :'System status unknown'
        };
    }
  };

  const statusConfig = getStatusConfig();

  const getDetailedStatus = () => {
    const details = [];
    
    // Camera permission status
    if (cameraPermission === 'granted') {
      details?.push({
        icon: 'Camera',
        label: currentLanguage === 'es' ? 'Cámara autorizada' : 'Camera authorized',
        status: 'success'
      });
    } else if (cameraPermission === 'denied') {
      details?.push({
        icon: 'CameraOff',
        label: currentLanguage === 'es' ? 'Cámara bloqueada' : 'Camera blocked',
        status: 'error'
      });
    } else {
      details?.push({
        icon: 'Camera',
        label: currentLanguage === 'es' ? 'Esperando permisos' : 'Awaiting permission',
        status: 'warning'
      });
    }

    // Biometric status
    if (biometricStatus === 'ready') {
      details?.push({
        icon: 'Scan',
        label: currentLanguage === 'es' ? 'Biométrico listo' : 'Biometric ready',
        status: 'success'
      });
    } else if (biometricStatus === 'processing') {
      details?.push({
        icon: 'Loader',
        label: currentLanguage === 'es' ? 'Procesando...' : 'Processing...',
        status: 'warning'
      });
    } else {
      details?.push({
        icon: 'ScanLine',
        label: currentLanguage === 'es' ? 'Biométrico no disponible' : 'Biometric unavailable',
        status: 'error'
      });
    }

    // Connection status
    if (connectionStatus === 'secure') {
      details?.push({
        icon: 'Lock',
        label: currentLanguage === 'es' ? 'Conexión segura' : 'Secure connection',
        status: 'success'
      });
    } else {
      details?.push({
        icon: 'Unlock',
        label: currentLanguage === 'es' ? 'Conexión insegura' : 'Insecure connection',
        status: 'error'
      });
    }

    return details;
  };

  return (
    <div className={`group relative ${className}`}>
      {/* Main Status Indicator */}
      <div className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-micro cursor-pointer ${statusConfig?.bgColor} hover:opacity-80`}>
        <div className="relative">
          <Icon 
            name={statusConfig?.icon} 
            size={16} 
            className={`${statusConfig?.color} ${biometricStatus === 'processing' ? 'animate-pulse-gentle' : ''}`}
          />
          {overallStatus === 'secure' && (
            <div className="absolute -top-1 -right-1 w-2 h-2 bg-success rounded-full animate-breathing"></div>
          )}
        </div>
        <span className={`text-sm font-medium ${statusConfig?.color}`}>
          {statusConfig?.label}
        </span>
      </div>
      {/* Detailed Status Tooltip */}
      <div className="absolute top-full right-0 mt-2 w-64 bg-popover border border-border rounded-lg shadow-elevated opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-smooth z-50">
        <div className="p-3">
          <div className="flex items-center space-x-2 mb-3">
            <Icon name={statusConfig?.icon} size={18} className={statusConfig?.color} />
            <div>
              <h4 className="text-sm font-semibold text-popover-foreground">
                {statusConfig?.label}
              </h4>
              <p className="text-xs text-muted-foreground">
                {statusConfig?.description}
              </p>
            </div>
          </div>
          
          <div className="space-y-2">
            {getDetailedStatus()?.map((detail, index) => (
              <div key={index} className="flex items-center space-x-2">
                <Icon 
                  name={detail?.icon} 
                  size={14} 
                  className={
                    detail?.status === 'success' ? 'text-success' :
                    detail?.status === 'warning'? 'text-warning' : 'text-error'
                  }
                />
                <span className="text-xs text-popover-foreground">
                  {detail?.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecurityStatusIndicator;