export const USER_PASSWORD_PATTERN =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]+$/;
export const USER_PASSWORD_PATTERN_ERROR =
  "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character (!@#$%^&*).";

export const USER_PASSWORD_MIN_LENGTH = 8;
export const USER_PASSWORD_MIN_LENGTH_ERROR = `Password must be at least ${USER_PASSWORD_MIN_LENGTH} characters long.`;

export const USER_PASSWORD_MAX_LENGTH = 128;
export const USER_PASSWORD_MAX_LENGTH_ERROR = `Password cannot be longer than ${USER_PASSWORD_MAX_LENGTH} characters.`;
