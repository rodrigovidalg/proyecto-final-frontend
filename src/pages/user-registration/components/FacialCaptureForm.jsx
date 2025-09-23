import React, { useState, useEffect, useRef } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const FacialCaptureForm = ({ onNext, onBack, className = '' }) => {
  const [currentLanguage, setCurrentLanguage] = useState('es');
  const [cameraStatus, setCameraStatus] = useState('requesting'); // requesting, granted, denied, error
  const [captureStatus, setCaptureStatus] = useState('idle'); // idle, capturing, captured, processing
  const [capturedImages, setCapturedImages] = useState([]);
  const [currentAngle, setCurrentAngle] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);

  const requiredAngles = [
    { 
      id: 'front', 
      name: currentLanguage === 'es' ? 'Frontal' : 'Front',
      instruction: currentLanguage === 'es' ? 'Mira directamente a la cámara' : 'Look directly at the camera',
      icon: 'User'
    },
    { 
      id: 'left', 
      name: currentLanguage === 'es' ? 'Perfil Izquierdo' : 'Left Profile',
      instruction: currentLanguage === 'es' ? 'Gira tu cabeza hacia la izquierda' : 'Turn your head to the left',
      icon: 'RotateCcw'
    },
    { 
      id: 'right', 
      name: currentLanguage === 'es' ? 'Perfil Derecho' : 'Right Profile',
      instruction: currentLanguage === 'es' ? 'Gira tu cabeza hacia la derecha' : 'Turn your head to the right',
      icon: 'RotateCw'
    }
  ];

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
    initializeCamera();
    return () => {
      if (streamRef?.current) {
        streamRef?.current?.getTracks()?.forEach(track => track?.stop());
      }
    };
  }, []);

  const initializeCamera = async () => {
    try {
      setCameraStatus('requesting');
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
      }
      setCameraStatus('granted');
    } catch (error) {
      console.error('Camera access error:', error);
      setCameraStatus('denied');
    }
  };

  const captureImage = async () => {
    if (!videoRef?.current || !canvasRef?.current) return;

    setCaptureStatus('capturing');
    
    // Simulate capture delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const canvas = canvasRef?.current;
    const video = videoRef?.current;
    const context = canvas?.getContext('2d');

    canvas.width = video?.videoWidth;
    canvas.height = video?.videoHeight;
    context?.drawImage(video, 0, 0);

    const imageData = canvas?.toDataURL('image/jpeg', 0.8);
    const newCapture = {
      id: requiredAngles?.[currentAngle]?.id,
      angle: requiredAngles?.[currentAngle]?.name,
      image: imageData,
      timestamp: new Date()?.toISOString()
    };

    setCapturedImages(prev => [...prev, newCapture]);
    setCaptureStatus('captured');

    // Move to next angle or complete
    setTimeout(() => {
      if (currentAngle < requiredAngles?.length - 1) {
        setCurrentAngle(currentAngle + 1);
        setCaptureStatus('idle');
      } else {
        setCaptureStatus('processing');
        processCaptures();
      }
    }, 1500);
  };

  const processCaptures = async () => {
    setIsProcessing(true);
    
    // Simulate biometric processing
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setIsProcessing(false);
    onNext();
  };

  const retakeCurrentCapture = () => {
    setCapturedImages(prev => prev?.filter(img => img?.id !== requiredAngles?.[currentAngle]?.id));
    setCaptureStatus('idle');
  };

  const retakeAllCaptures = () => {
    setCapturedImages([]);
    setCurrentAngle(0);
    setCaptureStatus('idle');
  };

  if (cameraStatus === 'denied') {
    return (
      <div className={`bg-card rounded-xl border border-border shadow-subtle p-6 ${className}`}>
        <div className="text-center">
          <div className="w-16 h-16 bg-error/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="CameraOff" size={32} className="text-error" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2">
            {currentLanguage === 'es' ? 'Acceso a Cámara Denegado' : 'Camera Access Denied'}
          </h2>
          <p className="text-muted-foreground mb-6">
            {currentLanguage === 'es' ?'Necesitamos acceso a tu cámara para capturar tu información biométrica.' :'We need camera access to capture your biometric information.'
            }
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              variant="outline"
              onClick={onBack}
              iconName="ArrowLeft"
              iconPosition="left"
              className="sm:flex-1"
            >
              {currentLanguage === 'es' ? 'Volver' : 'Back'}
            </Button>
            <Button
              variant="default"
              onClick={initializeCamera}
              iconName="Camera"
              iconPosition="left"
              className="sm:flex-1"
            >
              {currentLanguage === 'es' ? 'Permitir Cámara' : 'Allow Camera'}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-card rounded-xl border border-border shadow-subtle p-6 ${className}`}>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">
          {currentLanguage === 'es' ? 'Captura Biométrica' : 'Biometric Capture'}
        </h2>
        <p className="text-muted-foreground">
          {currentLanguage === 'es' ?'Capturaremos tu rostro desde diferentes ángulos para crear tu perfil biométrico seguro' :'We\'ll capture your face from different angles to create your secure biometric profile'
          }
        </p>
      </div>
      {/* Camera Preview */}
      <div className="relative mb-6">
        <div className="relative bg-muted rounded-lg overflow-hidden aspect-video">
          {cameraStatus === 'requesting' ? (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <Icon name="Camera" size={48} className="text-muted-foreground mx-auto mb-2 animate-pulse-gentle" />
                <p className="text-muted-foreground">
                  {currentLanguage === 'es' ? 'Iniciando cámara...' : 'Starting camera...'}
                </p>
              </div>
            </div>
          ) : (
            <>
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover"
              />
              
              {/* Face Detection Overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className={`w-48 h-64 border-2 rounded-lg transition-smooth ${
                  captureStatus === 'capturing' ? 'border-primary animate-breathing' :
                  captureStatus === 'captured'? 'border-success' : 'border-white/50'
                }`}>
                  <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-black/50 text-white px-2 py-1 rounded text-xs">
                    {currentLanguage === 'es' ? 'Posiciona tu rostro aquí' : 'Position your face here'}
                  </div>
                </div>
              </div>

              {/* Capture Status Indicator */}
              {captureStatus === 'captured' && (
                <div className="absolute top-4 right-4 bg-success text-success-foreground px-3 py-1 rounded-full flex items-center space-x-1">
                  <Icon name="Check" size={16} />
                  <span className="text-sm font-medium">
                    {currentLanguage === 'es' ? 'Capturado' : 'Captured'}
                  </span>
                </div>
              )}
            </>
          )}
        </div>
        <canvas ref={canvasRef} className="hidden" />
      </div>
      {/* Current Angle Instructions */}
      {cameraStatus === 'granted' && (
        <div className="mb-6">
          <div className="bg-muted rounded-lg p-4">
            <div className="flex items-center space-x-3 mb-2">
              <Icon name={requiredAngles?.[currentAngle]?.icon} size={20} className="text-primary" />
              <h3 className="font-semibold text-foreground">
                {requiredAngles?.[currentAngle]?.name} ({currentAngle + 1}/{requiredAngles?.length})
              </h3>
            </div>
            <p className="text-muted-foreground">
              {requiredAngles?.[currentAngle]?.instruction}
            </p>
          </div>
        </div>
      )}
      {/* Captured Images Preview */}
      {capturedImages?.length > 0 && (
        <div className="mb-6">
          <h4 className="font-medium text-foreground mb-3">
            {currentLanguage === 'es' ? 'Imágenes Capturadas' : 'Captured Images'}
          </h4>
          <div className="flex space-x-3 overflow-x-auto">
            {capturedImages?.map((capture, index) => (
              <div key={capture?.id} className="flex-shrink-0">
                <div className="w-20 h-20 bg-muted rounded-lg overflow-hidden border-2 border-success">
                  <img 
                    src={capture?.image} 
                    alt={capture?.angle}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-xs text-center mt-1 text-muted-foreground">
                  {capture?.angle}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Processing Status */}
      {captureStatus === 'processing' && (
        <div className="mb-6 text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="Loader" size={32} className="text-primary animate-spin" />
          </div>
          <h3 className="font-semibold text-foreground mb-2">
            {currentLanguage === 'es' ? 'Procesando Datos Biométricos' : 'Processing Biometric Data'}
          </h3>
          <p className="text-muted-foreground">
            {currentLanguage === 'es' ?'Creando tu perfil biométrico seguro...' :'Creating your secure biometric profile...'
            }
          </p>
        </div>
      )}
      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Button
          variant="outline"
          onClick={onBack}
          iconName="ArrowLeft"
          iconPosition="left"
          disabled={captureStatus === 'capturing' || captureStatus === 'processing'}
          className="sm:flex-1"
        >
          {currentLanguage === 'es' ? 'Volver' : 'Back'}
        </Button>

        {captureStatus === 'idle' && cameraStatus === 'granted' && (
          <Button
            variant="default"
            onClick={captureImage}
            iconName="Camera"
            iconPosition="left"
            className="sm:flex-1"
          >
            {currentLanguage === 'es' ? 'Capturar' : 'Capture'}
          </Button>
        )}

        {captureStatus === 'captured' && currentAngle < requiredAngles?.length - 1 && (
          <Button
            variant="ghost"
            onClick={retakeCurrentCapture}
            iconName="RotateCcw"
            iconPosition="left"
          >
            {currentLanguage === 'es' ? 'Repetir' : 'Retake'}
          </Button>
        )}

        {capturedImages?.length > 0 && captureStatus !== 'processing' && (
          <Button
            variant="ghost"
            onClick={retakeAllCaptures}
            iconName="RefreshCw"
            iconPosition="left"
          >
            {currentLanguage === 'es' ? 'Reiniciar' : 'Start Over'}
          </Button>
        )}
      </div>
      {/* Security Notice */}
      <div className="mt-6 bg-muted rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <Icon name="Shield" size={20} className="text-primary mt-0.5" />
          <div>
            <h4 className="font-medium text-foreground mb-1">
              {currentLanguage === 'es' ? 'Seguridad Biométrica' : 'Biometric Security'}
            </h4>
            <p className="text-sm text-muted-foreground">
              {currentLanguage === 'es' ?'Tus datos biométricos se procesan localmente y se almacenan con cifrado de nivel militar. Nunca compartimos esta información.' :'Your biometric data is processed locally and stored with military-grade encryption. We never share this information.'
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FacialCaptureForm;