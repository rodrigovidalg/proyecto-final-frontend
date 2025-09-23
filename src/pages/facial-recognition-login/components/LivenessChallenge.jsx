import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LivenessChallenge = ({ 
  isActive = false,
  onChallengeComplete,
  onChallengeSkip,
  className = ''
}) => {
  const [currentLanguage, setCurrentLanguage] = useState('es');
  const [currentChallenge, setCurrentChallenge] = useState(null);
  const [challengeProgress, setChallengeProgress] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(10);

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') || 'es';
    setCurrentLanguage(savedLanguage);

    const handleLanguageChange = (event) => {
      setCurrentLanguage(event?.detail?.language);
    };

    window.addEventListener('languageChanged', handleLanguageChange);
    return () => window.removeEventListener('languageChanged', handleLanguageChange);
  }, []);

  const challenges = {
    es: [
      {
        id: 'blink',
        icon: 'Eye',
        title: 'Parpadee lentamente',
        description: 'Cierre y abra los ojos 3 veces',
        action: 'Parpadee ahora',
        duration: 5000
      },
      {
        id: 'smile',
        icon: 'Smile',
        title: 'Sonría',
        description: 'Muestre una sonrisa natural',
        action: 'Sonría a la cámara',
        duration: 3000
      },
      {
        id: 'turn',
        icon: 'RotateCcw',
        title: 'Gire la cabeza',
        description: 'Gire ligeramente la cabeza a la izquierda y derecha',
        action: 'Gire la cabeza lentamente',
        duration: 6000
      },
      {
        id: 'nod',
        icon: 'ArrowUp',
        title: 'Asiente',
        description: 'Mueva la cabeza hacia arriba y abajo',
        action: 'Asiente con la cabeza',
        duration: 4000
      }
    ],
    en: [
      {
        id: 'blink',
        icon: 'Eye',
        title: 'Blink slowly',
        description: 'Close and open your eyes 3 times',
        action: 'Blink now',
        duration: 5000
      },
      {
        id: 'smile',
        icon: 'Smile',
        title: 'Smile',
        description: 'Show a natural smile',
        action: 'Smile at the camera',
        duration: 3000
      },
      {
        id: 'turn',
        icon: 'RotateCcw',
        title: 'Turn your head',
        description: 'Turn your head slightly left and right',
        action: 'Turn your head slowly',
        duration: 6000
      },
      {
        id: 'nod',
        icon: 'ArrowUp',
        title: 'Nod',
        description: 'Move your head up and down',
        action: 'Nod your head',
        duration: 4000
      }
    ]
  };

  useEffect(() => {
    if (isActive && !currentChallenge) {
      const availableChallenges = challenges?.[currentLanguage];
      const randomChallenge = availableChallenges?.[Math.floor(Math.random() * availableChallenges?.length)];
      setCurrentChallenge(randomChallenge);
      setTimeRemaining(Math.ceil(randomChallenge?.duration / 1000));
    }
  }, [isActive, currentLanguage]);

  useEffect(() => {
    if (isActive && currentChallenge && timeRemaining > 0) {
      const timer = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            // Auto-complete challenge
            handleChallengeComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [isActive, currentChallenge, timeRemaining]);

  useEffect(() => {
    if (isActive && currentChallenge) {
      const progressTimer = setInterval(() => {
        setChallengeProgress(prev => {
          const increment = 100 / (currentChallenge?.duration / 100);
          const newProgress = Math.min(prev + increment, 100);
          return newProgress;
        });
      }, 100);

      return () => clearInterval(progressTimer);
    }
  }, [isActive, currentChallenge]);

  const handleChallengeComplete = () => {
    setIsCompleted(true);
    setChallengeProgress(100);
    
    setTimeout(() => {
      if (onChallengeComplete) {
        onChallengeComplete(currentChallenge?.id);
      }
    }, 1000);
  };

  const handleSkipChallenge = () => {
    if (onChallengeSkip) {
      onChallengeSkip();
    }
  };

  if (!isActive || !currentChallenge) {
    return null;
  }

  return (
    <div className={`bg-card rounded-xl border border-border p-6 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-warning/10 rounded-lg">
            <Icon 
              name={currentChallenge?.icon} 
              size={20} 
              className="text-warning"
            />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">
              {currentChallenge?.title}
            </h3>
            <p className="text-sm text-muted-foreground">
              {currentChallenge?.description}
            </p>
          </div>
        </div>
        
        <div className="text-right">
          <div className="text-2xl font-bold text-warning">
            {timeRemaining}
          </div>
          <div className="text-xs text-muted-foreground">
            {currentLanguage === 'es' ? 'segundos' : 'seconds'}
          </div>
        </div>
      </div>
      {/* Challenge Action */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center space-x-2 px-4 py-3 bg-warning/10 rounded-lg border border-warning/20">
          <Icon name="Zap" size={18} className="text-warning" />
          <span className="text-lg font-semibold text-warning">
            {currentChallenge?.action}
          </span>
        </div>
      </div>
      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
          <span>
            {currentLanguage === 'es' ? 'Progreso del desafío' : 'Challenge progress'}
          </span>
          <span>{Math.round(challengeProgress)}%</span>
        </div>
        <div className="w-full bg-muted rounded-full h-3">
          <div 
            className={`h-3 rounded-full transition-all duration-100 ${
              isCompleted ? 'bg-success' : 'bg-warning'
            }`}
            style={{ width: `${challengeProgress}%` }}
          />
        </div>
      </div>
      {/* Status */}
      {isCompleted ? (
        <div className="flex items-center justify-center space-x-2 text-success">
          <Icon name="CheckCircle" size={20} />
          <span className="font-semibold">
            {currentLanguage === 'es' ? '¡Desafío completado!' : 'Challenge completed!'}
          </span>
        </div>
      ) : (
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-muted-foreground">
            <Icon name="Clock" size={16} />
            <span className="text-sm">
              {currentLanguage === 'es' ? 'Realizando verificación...' : 'Performing verification...'}
            </span>
          </div>
          
          <Button 
            variant="ghost" 
            size="sm"
            onClick={handleSkipChallenge}
            className="text-muted-foreground hover:text-foreground"
          >
            {currentLanguage === 'es' ? 'Omitir' : 'Skip'}
          </Button>
        </div>
      )}
      {/* Instructions */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-start space-x-2">
          <Icon name="Info" size={16} className="text-primary mt-0.5 flex-shrink-0" />
          <div className="text-sm text-muted-foreground">
            <p>
              {currentLanguage === 'es' ?'Esta verificación confirma que eres una persona real. Realiza la acción solicitada de forma natural y lenta.' :'This verification confirms you are a real person. Perform the requested action naturally and slowly.'
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LivenessChallenge;