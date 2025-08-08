import React, { useState } from 'react';
import Stepper from './Stepper';

interface WizardProps {
  steps: React.ReactNode[];
}

const Wizard: React.FC<WizardProps> = ({ steps }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prevStep) => prevStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep((prevStep) => prevStep - 1);
    }
  };

  return (
    <div>
      <Stepper steps={steps.map((_, index) => `Step ${index + 1}`)} currentStep={currentStep} />
      <div className="mt-4">{steps[currentStep]}</div>
      <div className="flex justify-between mt-4">
        <button
          disabled={currentStep === 0}
          onClick={handleBack}
          className="bg-gray-500 text-white py-2 px-4 rounded"
        >
          Back
        </button>
        <button
          disabled={currentStep === steps.length - 1}
          onClick={handleNext}
          className="bg-blue-500 text-white py-2 px-4 rounded"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Wizard;
