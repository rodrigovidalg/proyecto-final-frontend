import React, { useState, useEffect } from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const EmailVerificationForm = ({ onNext, onBack, email, className = '' }) => {
  const [currentLanguage, setCurrentLanguage] = useState('es');
  const [verificationCode, setVerificationCode] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [error, setError] = useState('');
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes
  const [canResend, setCanResend] = useState(false);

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
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [timeLeft]);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds?.toString()?.padStart(2, '0')}`;
  };

  const handleVerificationSubmit = async (e) => {
    e?.preventDefault();
    setIsVerifying(true);
    setError('');

    // Simulate verification process
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Mock verification - accept "123456" as valid code
    if (verificationCode === '123456') {
      onNext();
    } else {
      setError(currentLanguage === 'es' ?'Código de verificación incorrecto. Intenta nuevamente.' :'Incorrect verification code. Please try again.'
      );
    }

    setIsVerifying(false);
  };

  const handleResendCode = async () => {
    setIsResending(true);
    setError('');

    // Simulate resend process
    await new Promise(resolve => setTimeout(resolve, 1000));

    setTimeLeft(300);
    setCanResend(false);
    setIsResending(false);
  };

  return (
    <div className={`bg-card rounded-xl border border-border shadow-subtle p-6 ${className}`}>
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="Mail" size={32} className="text-primary" />
        </div>
        <h2 className="text-2xl font-bold text-foreground mb-2">
          {currentLanguage === 'es' ? 'Verificar Email' : 'Verify Email'}
        </h2>
        <p className="text-muted-foreground">
          {currentLanguage === 'es'
            ? `Hemos enviado un código de verificación a`
            : `We've sent a verification code to`
          }
        </p>
        <p className="font-medium text-foreground mt-1">{email}</p>
      </div>
      <form onSubmit={handleVerificationSubmit} className="space-y-6">
        {/* Verification Code Input */}
        <div>
          <Input
            label={currentLanguage === 'es' ? 'Código de Verificación' : 'Verification Code'}
            type="text"
            placeholder="123456"
            value={verificationCode}
            onChange={(e) => {
              setVerificationCode(e?.target?.value?.replace(/\D/g, '')?.slice(0, 6));
              setError('');
            }}
            error={error}
            description={currentLanguage === 'es' ?'Ingresa el código de 6 dígitos que recibiste por email' :'Enter the 6-digit code you received via email'
            }
            required
            disabled={isVerifying}
            className="text-center text-lg font-mono tracking-widest"
          />
        </div>

        {/* Timer and Resend */}
        <div className="text-center">
          {!canResend ? (
            <div className="flex items-center justify-center space-x-2 text-muted-foreground">
              <Icon name="Clock" size={16} />
              <span className="text-sm">
                {currentLanguage === 'es' 
                  ? `Reenviar código en ${formatTime(timeLeft)}`
                  : `Resend code in ${formatTime(timeLeft)}`
                }
              </span>
            </div>
          ) : (
            <Button
              type="button"
              variant="ghost"
              onClick={handleResendCode}
              loading={isResending}
              iconName="RefreshCw"
              iconPosition="left"
              disabled={isResending}
            >
              {isResending
                ? (currentLanguage === 'es' ? 'Reenviando...' : 'Resending...')
                : (currentLanguage === 'es' ? 'Reenviar Código' : 'Resend Code')
              }
            </Button>
          )}
        </div>

        {/* Mock Credentials Notice */}
        <div className="bg-warning/10 border border-warning/20 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <Icon name="Info" size={20} className="text-warning mt-0.5" />
            <div>
              <h4 className="font-medium text-warning mb-1">
                {currentLanguage === 'es' ? 'Código de Prueba' : 'Test Code'}
              </h4>
              <p className="text-sm text-warning/80">
                {currentLanguage === 'es' ?'Para esta demostración, usa el código: 123456' :'For this demo, use the code: 123456'
                }
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={onBack}
            iconName="ArrowLeft"
            iconPosition="left"
            disabled={isVerifying}
            className="sm:flex-1"
          >
            {currentLanguage === 'es' ? 'Volver' : 'Back'}
          </Button>
          <Button
            type="submit"
            variant="default"
            loading={isVerifying}
            iconName="Check"
            iconPosition="right"
            disabled={verificationCode?.length !== 6 || isVerifying}
            className="sm:flex-1"
          >
            {isVerifying
              ? (currentLanguage === 'es' ? 'Verificando...' : 'Verifying...')
              : (currentLanguage === 'es' ? 'Verificar' : 'Verify')
            }
          </Button>
        </div>
      </form>
      {/* Help Section */}
      <div className="mt-6 pt-6 border-t border-border">
        <div className="text-center">
          <p className="text-sm text-muted-foreground mb-2">
            {currentLanguage === 'es' ? '¿No recibiste el código?' : 'Didn\'t receive the code?'}
          </p>
          <div className="flex flex-col sm:flex-row gap-2 justify-center text-sm">
            <button 
              type="button"
              className="text-primary hover:text-primary/80 transition-micro"
              onClick={() => {/* Check spam folder logic */}}
            >
              {currentLanguage === 'es' ? 'Revisar spam' : 'Check spam folder'}
            </button>
            <span className="hidden sm:inline text-muted-foreground">•</span>
            <button 
              type="button"
              className="text-primary hover:text-primary/80 transition-micro"
              onClick={onBack}
            >
              {currentLanguage === 'es' ? 'Cambiar email' : 'Change email'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmailVerificationForm;