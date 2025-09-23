import React, { useRef, useEffect, useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CameraFeed = ({ 
  isActive, 
  onCameraReady, 
  onFaceDetected, 
  onError,
  detectionStatus = 'idle',
  className = '' 
}) => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const [currentLanguage, setCurrentLanguage] = useState('es');
  const [cameraPermission, setCameraPermission] = useState('prompt');
  const [isLoading, setIsLoading] = useState(false);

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
    if (isActive) {
      startCamera();
    } else {
      stopCamera();
    }

    return () => stopCamera();
  }, [isActive]);

  const startCamera = async () => {
    setIsLoading(true);
    try {
      const stream = await navigator.mediaDevices?.getUserMedia({
        video: {
          width: { ideal: 640 },
          height: { ideal: 480 },
          facingMode: 'user'
        }
      });

      streamRef.current = stream;
      if (videoRef?.current) {
        videoRef.current.srcObject = stream;
        videoRef?.current?.play();
      }

      setCameraPermission('granted');
      if (onCameraReady) onCameraReady(true);
      
      // Simulate face detection after camera starts
      setTimeout(() => {
        if (onFaceDetected) onFaceDetected(true);
      }, 2000);

    } catch (error) {
      console.error('Camera access error:', error);
      setCameraPermission('denied');
      if (onError) onError(error?.message);
    } finally {
      setIsLoading(false);
    }
  };

  const stopCamera = () => {
    if (streamRef?.current) {
      streamRef?.current?.getTracks()?.forEach(track => track?.stop());
      streamRef.current = null;
    }
    if (videoRef?.current) {
      videoRef.current.srcObject = null;
    }
    setCameraPermission('prompt');
    if (onCameraReady) onCameraReady(false);
  };

  const drawFaceOverlay = () => {
    const canvas = canvasRef?.current;
    const video = videoRef?.current;
    
    if (!canvas || !video) return;

    const ctx = canvas?.getContext('2d');
    canvas.width = video?.videoWidth;
    canvas.height = video?.videoHeight;

    ctx?.clearRect(0, 0, canvas?.width, canvas?.height);

    if (detectionStatus === 'detecting' || detectionStatus === 'verified') {
      // Draw face detection rectangle
      const centerX = canvas?.width / 2;
      const centerY = canvas?.height / 2;
      const rectWidth = 200;
      const rectHeight = 250;

      ctx.strokeStyle = detectionStatus === 'verified' ? '#059669' : '#2563EB';
      ctx.lineWidth = 3;
      ctx?.setLineDash([]);
      
      // Draw rounded rectangle
      ctx?.beginPath();
      ctx?.roundRect(
        centerX - rectWidth / 2,
        centerY - rectHeight / 2,
        rectWidth,
        rectHeight,
        10
      );
      ctx?.stroke();

      // Draw corner indicators
      const corners = [
        [centerX - rectWidth / 2, centerY - rectHeight / 2], // top-left
        [centerX + rectWidth / 2, centerY - rectHeight / 2], // top-right
        [centerX - rectWidth / 2, centerY + rectHeight / 2], // bottom-left
        [centerX + rectWidth / 2, centerY + rectHeight / 2]  // bottom-right
      ];

      corners?.forEach(([x, y]) => {
        ctx.fillStyle = detectionStatus === 'verified' ? '#059669' : '#2563EB';
        ctx?.fillRect(x - 2, y - 2, 4, 4);
      });
    }
  };

  useEffect(() => {
    if (isActive && detectionStatus !== 'idle') {
      const interval = setInterval(drawFaceOverlay, 100);
      return () => clearInterval(interval);
    }
  }, [isActive, detectionStatus]);

  const getStatusMessage = () => {
    switch (detectionStatus) {
      case 'detecting':
        return currentLanguage === 'es' ?'Detectando rostro...' :'Detecting face...';
      case 'verified':
        return currentLanguage === 'es' ?'¡Rostro verificado!' :'Face verified!';
      case 'failed':
        return currentLanguage === 'es' ?'Verificación fallida' :'Verification failed';
      default:
        return currentLanguage === 'es' ?'Posicione su rostro en el marco' :'Position your face in the frame';
    }
  };

  return (
    <div className={`relative bg-card rounded-xl border border-border overflow-hidden ${className}`}>
      {/* Camera Feed */}
      <div className="relative aspect-video bg-muted">
        {isActive && cameraPermission === 'granted' ? (
          <>
            <video
              ref={videoRef}
              className="w-full h-full object-cover"
              autoPlay
              muted
              playsInline
            />
            <canvas
              ref={canvasRef}
              className="absolute inset-0 w-full h-full pointer-events-none"
            />
          </>
        ) : (
          <div className="flex items-center justify-center h-full">
            {isLoading ? (
              <div className="flex flex-col items-center space-y-4">
                <Icon name="Loader" size={48} className="text-primary animate-spin" />
                <p className="text-sm text-muted-foreground">
                  {currentLanguage === 'es' ? 'Iniciando cámara...' : 'Starting camera...'}
                </p>
              </div>
            ) : cameraPermission === 'denied' ? (
              <div className="flex flex-col items-center space-y-4 p-6 text-center">
                <Icon name="CameraOff" size={48} className="text-error" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">
                    {currentLanguage === 'es' ? 'Cámara no disponible' : 'Camera unavailable'}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {currentLanguage === 'es' ?'Permita el acceso a la cámara para continuar' :'Please allow camera access to continue'}
                  </p>
                </div>
                <Button variant="outline" onClick={startCamera}>
                  <Icon name="Camera" size={16} />
                  {currentLanguage === 'es' ? 'Reintentar' : 'Retry'}
                </Button>
              </div>
            ) : (
              <div className="flex flex-col items-center space-y-4 p-6 text-center">
                <Icon name="Camera" size={48} className="text-muted-foreground" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">
                    {currentLanguage === 'es' ? 'Cámara inactiva' : 'Camera inactive'}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {currentLanguage === 'es' ?'Active la cámara para comenzar' :'Activate camera to begin'}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Status Bar */}
      <div className="p-4 bg-muted/50 border-t border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${
              detectionStatus === 'verified' ? 'bg-success animate-breathing' :
              detectionStatus === 'detecting' ? 'bg-warning animate-pulse-gentle' :
              detectionStatus === 'failed'? 'bg-error' : 'bg-muted-foreground'
            }`} />
            <span className="text-sm font-medium text-foreground">
              {getStatusMessage()}
            </span>
          </div>
          
          {isActive && cameraPermission === 'granted' && (
            <div className="flex items-center space-x-1 text-xs text-muted-foreground">
              <Icon name="Wifi" size={12} />
              <span>
                {currentLanguage === 'es' ? 'Conectado' : 'Connected'}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CameraFeed;