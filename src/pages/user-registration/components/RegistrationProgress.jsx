import React from 'react';
import Icon from '../../../components/AppIcon';

const RegistrationProgress = ({ currentStep, totalSteps, steps, className = '' }) => {
  const getStepStatus = (stepIndex) => {
    if (stepIndex < currentStep) return 'completed';
    if (stepIndex === currentStep) return 'active';
    return 'pending';
  };

  const getStepIcon = (step, status) => {
    if (status === 'completed') return 'Check';
    return step?.icon;
  };

  return (
    <div className={`w-full ${className}`}>
      {/* Progress Bar */}
      <div className="relative mb-8">
        <div className="flex items-center justify-between">
          {steps?.map((step, index) => {
            const status = getStepStatus(index);
            return (
              <div key={index} className="flex flex-col items-center relative z-10">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-smooth ${
                    status === 'completed'
                      ? 'bg-success border-success text-success-foreground'
                      : status === 'active' ?'bg-primary border-primary text-primary-foreground' :'bg-muted border-border text-muted-foreground'
                  }`}
                >
                  <Icon 
                    name={getStepIcon(step, status)} 
                    size={20}
                    className={status === 'active' ? 'animate-pulse-gentle' : ''}
                  />
                </div>
                <div className="mt-2 text-center">
                  <div
                    className={`text-sm font-medium ${
                      status === 'active' ? 'text-primary' : 'text-muted-foreground'
                    }`}
                  >
                    {step?.title}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">
                    {step?.description}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Progress Line */}
        <div className="absolute top-6 left-6 right-6 h-0.5 bg-border -z-10">
          <div
            className="h-full bg-primary transition-smooth duration-500"
            style={{
              width: `${(currentStep / (totalSteps - 1)) * 100}%`
            }}
          />
        </div>
      </div>
      {/* Current Step Info */}
      <div className="text-center">
        <div className="text-lg font-semibold text-foreground">
          Paso {currentStep + 1} de {totalSteps}
        </div>
        <div className="text-sm text-muted-foreground">
          {steps?.[currentStep]?.subtitle}
        </div>
      </div>
    </div>
  );
};

export default RegistrationProgress;