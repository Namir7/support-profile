export enum Errors {
  UNKNOWN_ERROR = 'unknownError',

  NETWORK_ERROR = 'networkError',
  SERVER_INTERNAL_ERROR = 'serverInternalError',
  SERVER_UNREACHABLE = 'serverUnreachable',
  PERMISSION_DENIED = 'permissionDenied',
  NOT_AUTHORIZED = 'notAuthorized',

  USER_ID_NOT_PROVIDED = 'userIdNotProvided',
  USER_ID_NOT_UUID = 'userIdNotUuid',
  STRATEGY_NOT_PROVIDED = 'strategyNotProvided',
  EMAILS_NOT_PROVIDED = 'emailsNotProvided',
  EMAILS_VALIDATION = 'emailsValidation',
  NO_USERS_FOUND = 'noUsersFound'
}
