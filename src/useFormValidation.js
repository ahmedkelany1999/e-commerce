import { useState, useCallback } from "react";

export const useFormValidation = (initialValues = {}, validationRules = {}) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const validate = useCallback(() => {
    const newErrors = {};

    for (const [field, rule] of Object.entries(validationRules)) {
      if (rule.required && !values[field]?.trim()) {
        newErrors[field] = rule.message;
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [values, validationRules]);

  return { values, setValues, errors, validate };
};
