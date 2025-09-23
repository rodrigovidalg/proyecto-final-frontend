import React, { useState, useEffect } from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const PersonalInfoForm = ({ onNext, formData, onFormDataChange, className = '' }) => {
  const [currentLanguage, setCurrentLanguage] = useState('es');
  const [errors, setErrors] = useState({});
  const [isValidating, setIsValidating] = useState(false);

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') || 'es';
    setCurrentLanguage(savedLanguage);

    const handleLanguageChange = (event) => {
      setCurrentLanguage(event?.detail?.language);
    };

    window.addEventListener('languageChanged', handleLanguageChange);
    return () => window.removeEventListener('languageChanged', handleLanguageChange);
  }, []);

  const countryOptions = [
    { value: 'es', label: 'Guatemala' },
    { value: 'mx', label: 'México' },
    { value: 'ar', label: 'Argentina' },
    { value: 'co', label: 'Colombia' },
    { value: 'pe', label: 'Perú' },
    { value: 'cl', label: 'Chile' },
    { value: 'us', label: 'Estados Unidos' },
    { value: 'other', label: 'Otro' }
  ];

  const genderOptions = [
    { value: 'male', label: currentLanguage === 'es' ? 'Masculino' : 'Male' },
    { value: 'female', label: currentLanguage === 'es' ? 'Femenino' : 'Female' },
    { value: 'other', label: currentLanguage === 'es' ? 'Otro' : 'Other' },
    { value: 'prefer_not_to_say', label: currentLanguage === 'es' ? 'Prefiero no decir' : 'Prefer not to say' }
  ];

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.firstName?.trim()) {
      newErrors.firstName = currentLanguage === 'es' ? 'El nombre es requerido' : 'First name is required';
    }

    if (!formData?.lastName?.trim()) {
      newErrors.lastName = currentLanguage === 'es' ? 'El apellido es requerido' : 'Last name is required';
    }

    if (!formData?.email?.trim()) {
      newErrors.email = currentLanguage === 'es' ? 'El email es requerido' : 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/?.test(formData?.email)) {
      newErrors.email = currentLanguage === 'es' ? 'Email inválido' : 'Invalid email format';
    }

    if (!formData?.phone?.trim()) {
      newErrors.phone = currentLanguage === 'es' ? 'El teléfono es requerido' : 'Phone number is required';
    }

    if (!formData?.dateOfBirth) {
      newErrors.dateOfBirth = currentLanguage === 'es' ? 'La fecha de nacimiento es requerida' : 'Date of birth is required';
    }

    if (!formData?.country) {
      newErrors.country = currentLanguage === 'es' ? 'El país es requerido' : 'Country is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleInputChange = (field, value) => {
    onFormDataChange({
      ...formData,
      [field]: value
    });

    // Clear error when user starts typing
    if (errors?.[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    setIsValidating(true);

    // Simulate validation delay
    await new Promise(resolve => setTimeout(resolve, 800));

    if (validateForm()) {
      onNext();
    }

    setIsValidating(false);
  };

  return (
    <div className={`bg-card rounded-xl border border-border shadow-subtle p-6 ${className}`}>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">
          {currentLanguage === 'es' ? 'Información Personal' : 'Personal Information'}
        </h2>
        <p className="text-muted-foreground">
          {currentLanguage === 'es' ?'Proporciona tu información básica para crear tu cuenta segura' :'Provide your basic information to create your secure account'
          }
        </p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label={currentLanguage === 'es' ? 'Nombre' : 'First Name'}
            type="text"
            placeholder={currentLanguage === 'es' ? 'Ingresa tu nombre' : 'Enter your first name'}
            value={formData?.firstName || ''}
            onChange={(e) => handleInputChange('firstName', e?.target?.value)}
            error={errors?.firstName}
            required
            disabled={isValidating}
          />
          <Input
            label={currentLanguage === 'es' ? 'Apellido' : 'Last Name'}
            type="text"
            placeholder={currentLanguage === 'es' ? 'Ingresa tu apellido' : 'Enter your last name'}
            value={formData?.lastName || ''}
            onChange={(e) => handleInputChange('lastName', e?.target?.value)}
            error={errors?.lastName}
            required
            disabled={isValidating}
          />
        </div>

        {/* Email */}
        <Input
          label={currentLanguage === 'es' ? 'Correo Electrónico' : 'Email Address'}
          type="email"
          placeholder={currentLanguage === 'es' ? 'tu@ejemplo.com' : 'you@example.com'}
          value={formData?.email || ''}
          onChange={(e) => handleInputChange('email', e?.target?.value)}
          error={errors?.email}
          description={currentLanguage === 'es' ?'Usaremos este email para verificar tu identidad' :'We\'ll use this email to verify your identity'
          }
          required
          disabled={isValidating}
        />

        {/* Phone */}
        <Input
          label={currentLanguage === 'es' ? 'Número de Teléfono' : 'Phone Number'}
          type="tel"
          placeholder={currentLanguage === 'es' ? '+502 5532 2255' : '+502 9965 4566'}
          value={formData?.phone || ''}
          onChange={(e) => handleInputChange('phone', e?.target?.value)}
          error={errors?.phone}
          required
          disabled={isValidating}
        />

        {/* Date of Birth and Gender */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label={currentLanguage === 'es' ? 'Fecha de Nacimiento' : 'Date of Birth'}
            type="date"
            value={formData?.dateOfBirth || ''}
            onChange={(e) => handleInputChange('dateOfBirth', e?.target?.value)}
            error={errors?.dateOfBirth}
            required
            disabled={isValidating}
          />
          <Select
            label={currentLanguage === 'es' ? 'Género' : 'Gender'}
            options={genderOptions}
            value={formData?.gender || ''}
            onChange={(value) => handleInputChange('gender', value)}
            placeholder={currentLanguage === 'es' ? 'Selecciona género' : 'Select gender'}
            disabled={isValidating}
          />
        </div>

        {/* Country */}
        <Select
          label={currentLanguage === 'es' ? 'País' : 'Country'}
          options={countryOptions}
          value={formData?.country || ''}
          onChange={(value) => handleInputChange('country', value)}
          placeholder={currentLanguage === 'es' ? 'Selecciona tu país' : 'Select your country'}
          error={errors?.country}
          searchable
          required
          disabled={isValidating}
        />

        {/* Security Notice */}
        <div className="bg-muted rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <Icon name="Shield" size={20} className="text-primary mt-0.5" />
            <div>
              <h4 className="font-medium text-foreground mb-1">
                {currentLanguage === 'es' ? 'Privacidad y Seguridad' : 'Privacy & Security'}
              </h4>
              <p className="text-sm text-muted-foreground">
                {currentLanguage === 'es' ?'Tu información personal está protegida con cifrado de nivel bancario y cumple con las regulaciones españolas de protección de datos.' :'Your personal information is protected with bank-level encryption and complies with Spanish data protection regulations.'
                }
              </p>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          variant="default"
          size="lg"
          fullWidth
          loading={isValidating}
          iconName="ArrowRight"
          iconPosition="right"
          disabled={isValidating}
        >
          {isValidating
            ? (currentLanguage === 'es' ? 'Validando...' : 'Validating...')
            : (currentLanguage === 'es' ? 'Continuar' : 'Continue')
          }
        </Button>
      </form>
    </div>
  );
};

export default PersonalInfoForm;