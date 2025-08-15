export const validatePassword = (password) => {
  if (!password || password.length < 8) {
    return {
      isValid: false,
      message: 'Password must be at least 8 characters long',
    };
  }

  const hasCapital = /[A-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSymbol = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);

  if (!hasCapital) {
    return {
      isValid: false,
      message: 'Password must contain at least 1 capital letter',
    };
  }

  if (!hasNumber) {
    return {
      isValid: false,
      message: 'Password must contain at least 1 number',
    };
  }

  if (!hasSymbol) {
    return {
      isValid: false,
      message: 'Password must contain at least 1 symbol',
    };
  }

  return {
    isValid: true,
    message: '',
  };
};

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  if (!email || !emailRegex.test(email)) {
    return {
      isValid: false,
      message: 'Please enter a valid email address',
    };
  }

  return {
    isValid: true,
    message: '',
  };
};