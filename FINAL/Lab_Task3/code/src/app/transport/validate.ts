export type Values = {
  fullName: string;
  studentId: string;
  email: string;
  mobile: string;
  route: string;
  slot: string;
  months: string;
  password: string;
  confirmPassword: string;
  terms: boolean;
};
export type Errors = Partial<Record<keyof Values, string>>;
export const emptyValues: Values = {
  fullName: "",
  studentId: "",
  email: "",
  mobile: "",
  route: "",
  slot: "",
  months: "",
  password: "",
  confirmPassword: "",
  terms: false,
};

export const routes = ["Uttara", "Mirpur", "Dhanmondi", "Banasree", "Mohammadpur"];
export const slots = ["7:00 AM", "8:30 AM", "10:00 AM"];
export const FEE_PER_MONTH = 1500;

// Returns an object with one message per invalid field (empty object = valid)
export function validate(values: Values): Errors {
  const errors: Errors = {};

  if (!/^[A-Za-z ]+$/.test(values.fullName) || values.fullName.trim().length < 3) {
    errors.fullName = "Enter your full name (letters only)";
  }
  if (!/^\d{2}-\d{5}-\d$/.test(values.studentId)) {
    errors.studentId = "ID must look like xx-xxxxx-x";
  }
  if (!/^[^\s@]+@student\.aiub\.edu$/.test(values.email)) {
    errors.email = "Use your AIUB student email";
  }
  if (!/^01[3-9]\d{8}$/.test(values.mobile)) {
    errors.mobile = "Enter a valid BD mobile number";
  }
  if (!routes.includes(values.route)) {
    errors.route = "Select a route";
  }
  if (!slots.includes(values.slot)) {
    errors.slot = "Choose a pickup slot";
  }
  if (!/^[1-6]$/.test(values.months)) {
    errors.months = "Months must be 1 to 6";
  }
  if (
    values.password.length < 8 ||
    !/[A-Z]/.test(values.password) ||
    !/\d/.test(values.password)
  ) {
    errors.password = "Weak password";
  }
  if (values.confirmPassword === "" || values.confirmPassword !== values.password) {
    errors.confirmPassword = "Passwords do not match";
  }
  if (!values.terms) {
    errors.terms = "You must accept the transport rules";
  }

  return errors;
}

// 0 = empty, 1 = weak (red), 2 = medium (yellow), 3 = strong (green)
export function passwordStrength(password: string): number {
  if (password === "") return 0;
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  return Math.max(score, 1);
}