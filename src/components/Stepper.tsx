import React from 'react';
import clsx from 'clsx';

interface StepperProps {
  steps: string[];
  currentStep: number;
}

const Stepper: React.FC<StepperProps> = ({ steps, currentStep }) => {
  return (
    <div className="flex justify-between items-center">
      {steps.map((step, index) => (
        <div key={index} className="flex items-center">
          <div
            className={clsx(
              'flex items-center justify-center w-8 h-8 rounded-full text-white',
              {
                'bg-blue-600': index <= currentStep,
                'bg-gray-300': index > currentStep
              }
            )}
          >
            {index + 1}
          </div>
          {index < steps.length - 1 && (
            <div className="flex-1 h-1 bg-gray-300 mx-2"></div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Stepper;
