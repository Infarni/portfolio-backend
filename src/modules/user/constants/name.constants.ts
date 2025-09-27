export const USER_NAME_PATTERN = /^[a-zA-Z0-9_]+$/;
export const USER_NAME_PATTERN_ERROR =
  "Username can only contain letters, numbers, and underscores.";

export const USER_NAME_MIN_LENGTH = 2;
export const USER_NAME_MIN_LENGTH_ERROR = `Username must be at least ${USER_NAME_MIN_LENGTH} characters long.`;

export const USER_NAME_MAX_LENGTH = 32;
export const USER_NAME_MAX_LENGTH_ERROR = `Username cannot be longer than ${USER_NAME_MAX_LENGTH} characters.`;
