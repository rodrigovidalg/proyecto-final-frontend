import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import SecurityStatusIndicator from '../../components/ui/SecurityStatusIndicator';
import AuthMethodToggle from '../../components/ui/AuthMethodToggle';
import CameraFeed from './components/CameraFeed';
import AuthenticationStatus from './components/AuthenticationStatus';
import InstructionPanel from './components/InstructionPanel';
import LivenessChallenge from './components/LivenessChallenge';
import FallbackOptions from './components/FallbackOptions';

const FacialRecognitionLogin = () => {
  const navigate = useNavigate();
  const [currentLanguage, setCurrentLanguage] = useState('es');
  const [authMethod, setAuthMethod] = useState('facial');
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraPermission, setCameraPermission] = useState('prompt');
  const [detectionStatus, setDetectionStatus] = useState('idle');
  const [detectionConfidence, setDetectionConfidence] = useState(0);
  const [verificationProgress, setVerificationProgress] = useState(0);
  const [livenessStatus, setLivenessStatus] = useState('pending');
  const [currentStep, setCurrentStep] = useState('position');
  const [showLivenessChallenge, setShowLivenessChallenge] = useState(false);
  const [livenessChallenge, setLivenessChallenge] = useState(null);
  const [showFallbackOptions, setShowFallbackOptions] = useState(false);
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  // Mock user data for demonstration
  const mockUser = {
    email: "usuario@ejemplo.com",
    name: "María González"
  };

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') || 'es';
    setCurrentLanguage(savedLanguage);

    const handleLanguageChange = (event) => {
      setCurrentLanguage(event?.detail?.language);
    };

    window.addEventListener('languageChanged', handleLanguageChange);
    return () => window.removeEventListener('languageChanged', handleLanguageChange);
  }, []);

  const handleCameraReady = (isReady) => {
    if (isReady) {
      setCameraPermission('granted');
      setCurrentStep('detecting');
      setDetectionStatus('detecting');
      
      // Simulate detection progress
      setTimeout(() => {
        setDetectionConfidence(85);
        setVerificationProgress(50);
      }, 2000);
      
      // Simulate liveness challenge
      setTimeout(() => {
        setShowLivenessChallenge(true);
        setLivenessStatus('checking');
        setCurrentStep('liveness');
        const challenges = currentLanguage === 'es' 
          ? ['Parpadee lentamente 3 veces', 'Sonría a la cámara', 'Gire la cabeza ligeramente']
          : ['Blink slowly 3 times', 'Smile at the camera', 'Turn your head slightly'];
        setLivenessChallenge(challenges?.[Math.floor(Math.random() * challenges?.length)]);
      }, 4000);
    } else {
      setCameraPermission('denied');
      setDetectionStatus('failed');
    }
  };

  const handleFaceDetected = (detected) => {
    if (detected) {
      setDetectionConfidence(90);
      setVerificationProgress(75);
    }
  };

  const handleCameraError = (error) => {
    console.error('Camera error:', error);
    setCameraPermission('denied');
    setDetectionStatus('failed');
    setShowFallbackOptions(true);
  };

  const handleLivenessComplete = (challengeId) => {
    setLivenessStatus('active');
    setVerificationProgress(100);
    setDetectionStatus('verified');
    setCurrentStep('verified');
    setShowLivenessChallenge(false);
    
    // Simulate successful authentication
    setTimeout(() => {
      setIsAuthenticating(true);
      setTimeout(() => {
        // In a real app, this would redirect to dashboard
        alert(currentLanguage === 'es' 
          ? `¡Bienvenido/a ${mockUser?.name}! Autenticación exitosa.`
          : `Welcome ${mockUser?.name}! Authentication successful.`
        );
        navigate('/dashboard');
      }, 2000);
    }, 1000);
  };

  const handleLivenessSkip = () => {
    setShowFallbackOptions(true);
    setShowLivenessChallenge(false);
  };

  const handleStartAuthentication = () => {
    setCameraActive(true);
    setDetectionStatus('idle');
    setCurrentStep('position');
    setShowFallbackOptions(false);
  };

  const handleStopAuthentication = () => {
    setCameraActive(false);
    setDetectionStatus('idle');
    setCurrentStep('position');
    setDetectionConfidence(0);
    setVerificationProgress(0);
    setLivenessStatus('pending');
    setShowLivenessChallenge(false);
  };

  const handleFallbackMethod = (methodId) => {
    console.log('Fallback method selected:', methodId);
    // In a real app, this would handle different authentication methods
    alert(currentLanguage === 'es' 
      ? `Método alternativo seleccionado: ${methodId}`
      : `Alternative method selected: ${methodId}`
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-16">
        <div className="container mx-auto px-4 py-8">
          {/* Page Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="p-3 bg-primary/10 rounded-xl">
                <Icon name="Scan" size={32} className="text-primary" />
              </div>
              <h1 className="text-3xl font-bold text-foreground">
                {currentLanguage === 'es' ? 'Reconocimiento Facial' : 'Facial Recognition'}
              </h1>
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {currentLanguage === 'es' ?'Acceda de forma segura a su cuenta utilizando tecnología de reconocimiento facial avanzada' :'Securely access your account using advanced facial recognition technology'
              }
            </p>
          </div>

          {/* Control Bar */}
          <div className="flex items-center justify-between mb-8 p-4 bg-card rounded-xl border border-border">
            <div className="flex items-center space-x-4">
              <AuthMethodToggle
                currentMethod={authMethod}
                onMethodChange={setAuthMethod}
                availableMethods={['facial', 'qr', 'fallback']}
                disabled={cameraActive}
              />
              <SecurityStatusIndicator
                cameraPermission={cameraPermission}
                biometricStatus={detectionStatus === 'verified' ? 'ready' : 'processing'}
                connectionStatus="secure"
              />
            </div>
            
            <div className="flex items-center space-x-2">
              {!cameraActive ? (
                <Button 
                  onClick={handleStartAuthentication}
                  iconName="Play"
                  iconPosition="left"
                >
                  {currentLanguage === 'es' ? 'Iniciar' : 'Start'}
                </Button>
              ) : (
                <Button 
                  variant="outline"
                  onClick={handleStopAuthentication}
                  iconName="Square"
                  iconPosition="left"
                >
                  {currentLanguage === 'es' ? 'Detener' : 'Stop'}
                </Button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Camera Section */}
            <div className="lg:col-span-2 space-y-6">
              {/* Camera Feed */}
              <CameraFeed
                isActive={cameraActive}
                onCameraReady={handleCameraReady}
                onFaceDetected={handleFaceDetected}
                onError={handleCameraError}
                detectionStatus={detectionStatus}
              />

              {/* Liveness Challenge */}
              {showLivenessChallenge && (
                <LivenessChallenge
                  isActive={showLivenessChallenge}
                  onChallengeComplete={handleLivenessComplete}
                  onChallengeSkip={handleLivenessSkip}
                />
              )}

              {/* Fallback Options */}
              <FallbackOptions
                isVisible={showFallbackOptions}
                onMethodSelect={handleFallbackMethod}
              />
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Authentication Status */}
              <AuthenticationStatus
                cameraPermission={cameraPermission}
                detectionConfidence={detectionConfidence}
                verificationProgress={verificationProgress}
                livenessStatus={livenessStatus}
              />

              {/* Instructions */}
              <InstructionPanel
                currentStep={currentStep}
                detectionStatus={detectionStatus}
                livenessChallenge={livenessChallenge}
              />

              {/* Quick Actions */}
              <div className="bg-card rounded-xl border border-border p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">
                  {currentLanguage === 'es' ? 'Acciones rápidas' : 'Quick actions'}
                </h3>
                
                <div className="space-y-3">
                  <Button 
                    variant="outline" 
                    fullWidth
                    iconName="RotateCcw"
                    iconPosition="left"
                    onClick={handleStartAuthentication}
                    disabled={cameraActive}
                  >
                    {currentLanguage === 'es' ? 'Reintentar' : 'Retry'}
                  </Button>
                  
                  <Button 
                    variant="ghost" 
                    fullWidth
                    iconName="Settings"
                    iconPosition="left"
                    onClick={() => setShowFallbackOptions(!showFallbackOptions)}
                  >
                    {currentLanguage === 'es' ? 'Opciones' : 'Options'}
                  </Button>
                  
                  <Button 
                    variant="ghost" 
                    fullWidth
                    iconName="HelpCircle"
                    iconPosition="left"
                  >
                    {currentLanguage === 'es' ? 'Ayuda' : 'Help'}
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Authentication Loading Overlay */}
          {isAuthenticating && (
            <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center">
              <div className="bg-card rounded-xl border border-border p-8 text-center max-w-md mx-4">
                <div className="mb-4">
                  <Icon name="Loader" size={48} className="text-primary animate-spin mx-auto" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {currentLanguage === 'es' ? 'Autenticando...' : 'Authenticating...'}
                </h3>
                <p className="text-muted-foreground">
                  {currentLanguage === 'es' ?'Verificando su identidad y configurando la sesión' :'Verifying your identity and setting up session'
                  }
                </p>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default FacialRecognitionLogin;