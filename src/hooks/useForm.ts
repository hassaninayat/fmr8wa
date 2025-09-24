import { useState } from "react";

type FormFields = {
  [key: string]: string;
};

type ValidationRules = {
  [key: string]: (value: string) => string | null;
};

type UseFormReturn = {
  formValues: FormFields;
  errors: FormFields;
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  handleSubmit: (e: React.FormEvent<HTMLFormElement>, callback: () => void) => void;
  resetForm: () => void;
};

const useForm = (initialValues: FormFields, validationRules: ValidationRules): UseFormReturn => {
  const [formValues, setFormValues] = useState<FormFields>(initialValues);
  const [errors, setErrors] = useState<FormFields>({});

  const validate = (fieldValues: FormFields = formValues): FormFields => {
    let tempErrors: FormFields = { ...errors };

    for (let key in fieldValues) {
      if (validationRules[key]) {
        const error = validationRules[key](fieldValues[key]);
        error ? (tempErrors[key] = error) : delete tempErrors[key];
      }
    }

    setErrors(tempErrors);
    return tempErrors;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    const { name, value } = e.target;
    setFormValues({
      ...formValues,
      [name]: value,
    });
    validate({ [name]: value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>, callback: () => void): void => {
    e.preventDefault();
    if (Object.keys(validate()).length === 0) {
      callback();
    }
  };

  const resetForm = (): void => {
    setFormValues(initialValues);
    setErrors({});
  };

  return {
    formValues,
    errors,
    handleChange,
    handleSubmit,
    resetForm,
  };
};

export default useForm;