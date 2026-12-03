export function validateAuthForm(values, isSignup) {
  const errors = {};

  if (isSignup && values.name.trim().length < 2) {
    errors.name = "Enter at least 2 characters.";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (!values.password) {
    errors.password = "Password is required.";
  } else if (isSignup) {
    if (values.password.length < 8) {
      errors.password =
        "Password must contain at least 8 characters.";
    } else if (!/\d/.test(values.password)) {
      errors.password =
        "Password must contain a number.";
    } else if (!/[^a-zA-Z0-9\s]/.test(values.password)) {
      errors.password =
        "Password must contain a special character.";
    }
  }

  if (
    isSignup &&
    values.password !== values.confirmPassword
  ) {
    errors.confirmPassword =
      "Passwords do not match.";
  }

  return errors;
}