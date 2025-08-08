import { useState } from 'react';

interface ValidationState {
  errors: Record<string, string>;
  validate: (fieldName: string, value: string) => void;
}

export const useValidation = (validationRules: Record<string, (value: string) => string | null>): ValidationState => {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (fieldName: string, value: string) => {
    const error = validationRules[fieldName](value);
    setErrors({ ...errors, [fieldName]: error || '' });
  };

  return { errors, validate };
};