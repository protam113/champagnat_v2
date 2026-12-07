// ErrorCode represents application-specific error codes
export type ErrorCode = number;

// APP CONFIG CODES (1000-1999)
export const CodeQueryInvalid: ErrorCode = 1000;
export const CodeBodyInvalid: ErrorCode = 1001;
export const CodePaginateInvalid: ErrorCode = 1002;
export const CodeSlugRequired: ErrorCode = 1003;
export const CodeIDRequired: ErrorCode = 1004;

// AUTH CODES (2000-2999)
export const CodeUsernameRequired: ErrorCode = 2000;
export const CodePasswordRequired: ErrorCode = 2001;
export const CodeEmailRequired: ErrorCode = 2002;
export const CodeNameRequired: ErrorCode = 2003;
export const CodeUsernameExisted: ErrorCode = 2004;
export const CodeEmailExisted: ErrorCode = 2005;
export const CodeInvalidCredentials: ErrorCode = 2006;
export const CodeTokenGenerationFailed: ErrorCode = 2007;
export const CodeTooManyAttempts: ErrorCode = 2008;
export const CodeAccountBlocked: ErrorCode = 2009;
export const CodeAccountInactive: ErrorCode = 2010;

// VALIDATION CODES (3000-3999)
export const CodeInvalidStatus: ErrorCode = 3000;
export const CodeInvalidLanguage: ErrorCode = 3001;
export const CodeInvalidUUID: ErrorCode = 3002;
export const CodeInvalidIDUint: ErrorCode = 3003;

// AUTHORIZATION CODES (4000-4999)
export const CodeUnauthorized: ErrorCode = 4001;
export const CodeForbidden: ErrorCode = 4003;
export const CodeNotFound: ErrorCode = 4004;

// SERVER ERROR CODES (5000-5999)
export const CodeServerError: ErrorCode = 5000;
export const CodeDatabaseError: ErrorCode = 5002;

// SUCCESS CODE
export const CodeSuccess: ErrorCode = 0;

// ErrorCodeMessages maps error codes to Vietnamese messages
export const ErrorCodeMessages: Record<ErrorCode, string> = {
  // Success
  [CodeSuccess]: 'Thành công',

  // App Config
  [CodeQueryInvalid]: 'Tham số truy vấn không hợp lệ',
  [CodeBodyInvalid]: 'Nội dung yêu cầu không hợp lệ',
  [CodeIDRequired]: 'ID là bắt buộc',

  // Auth
  [CodeUsernameRequired]: 'Tên đăng nhập là bắt buộc',
  [CodePasswordRequired]: 'Mật khẩu là bắt buộc',
  [CodeEmailRequired]: 'Email là bắt buộc',
  [CodeNameRequired]: 'Tên là bắt buộc',
  [CodeUsernameExisted]: 'Tên đăng nhập đã tồn tại',
  [CodeEmailExisted]: 'Email đã tồn tại',
  [CodeInvalidCredentials]: 'Tên đăng nhập hoặc mật khẩu không đúng',
  [CodeTokenGenerationFailed]: 'Không thể tạo mã xác thực',
  [CodeTooManyAttempts]:
    'Quá nhiều lần đăng nhập thất bại. Vui lòng thử lại sau',
  [CodeAccountBlocked]: 'Tài khoản đã bị khóa',
  [CodeAccountInactive]: 'Tài khoản chưa được kích hoạt',

  // Validation
  [CodeInvalidStatus]: 'Trạng thái không hợp lệ',
  [CodeInvalidLanguage]: 'Ngôn ngữ không hợp lệ',

  // Authorization
  [CodeUnauthorized]: 'Truy cập không được phép',
  [CodeForbidden]: 'Không có quyền truy cập',
  [CodeNotFound]: 'Không tìm thấy tài nguyên',

  // Server
  [CodeServerError]: 'Lỗi máy chủ nội bộ',
  [CodeDatabaseError]: 'Lỗi cơ sở dữ liệu',
};

/**
 * Get Vietnamese error message for an error code
 * @param code - Error code from backend
 * @returns Vietnamese error message
 */
export const getErrorMessage = (code: ErrorCode): string => {
  return ErrorCodeMessages[code] || 'Lỗi không xác định';
};

/**
 * Check if error code indicates success
 * @param code - Error code from backend
 * @returns true if code is success
 */
export const isSuccess = (code: ErrorCode): boolean => {
  return code === CodeSuccess;
};

/**
 * Check if error code is in a specific range
 * @param code - Error code to check
 * @param min - Minimum code in range
 * @param max - Maximum code in range
 * @returns true if code is in range
 */
export const isCodeInRange = (
  code: ErrorCode,
  min: number,
  max: number
): boolean => {
  return code >= min && code <= max;
};

/**
 * Check if error code is auth related
 * @param code - Error code to check
 * @returns true if code is auth related
 */
export const isAuthError = (code: ErrorCode): boolean => {
  return isCodeInRange(code, 2000, 2999);
};

/**
 * Check if error code is validation related
 * @param code - Error code to check
 * @returns true if code is validation related
 */
export const isValidationError = (code: ErrorCode): boolean => {
  return isCodeInRange(code, 3000, 3999);
};

/**
 * Check if error code is authorization related
 * @param code - Error code to check
 * @returns true if code is authorization related
 */
export const isAuthorizationError = (code: ErrorCode): boolean => {
  return isCodeInRange(code, 4000, 4999);
};

/**
 * Check if error code is server error
 * @param code - Error code to check
 * @returns true if code is server error
 */
export const isServerError = (code: ErrorCode): boolean => {
  return isCodeInRange(code, 5000, 5999);
};
