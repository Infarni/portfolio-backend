export enum EError {
  USER_EMAIL_ALREADY_EXISTS = "User email already exists",
  USER_NAME_ALREADY_EXISTS = "User name already exists",

  USER_NOT_FOUND = "User not found",

  USER_EMAIL_INVALID = "User email invalid",
  USER_PASSWORD_INVALID = "User password invalid",

  SESSION_NOT_EXISTS = "Session not exists",

  AUTHORIZATION_HEADER_MISSING = "Authorization header missing",
  INVALID_AUTHORIZATION_SCHEMA = "Invalid authorization schema",
  MISSING_AUTHORIZATION_TOKEN = "Missing authorization token",
  INVALID_IP_ADDRESS = "Invalid ip address",
  INVALID_TOKEN = "Invalid token",

  PORTFOLIO_NOT_FOUND = "Portfolio not found",

  PORTFOLIO_IMAGE_NOT_FOUND = "Portfolio image not found",

  PORTFOLIO_IMAGE_COMMENT_NOT_FOUND = "Portfolio image comment not found",

  UNKNOWN_ERROR = "Unknown error",
}
