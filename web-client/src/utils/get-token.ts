const TOKEN_COOKIE_KEY = 'a_token'
const TOKEN_QUERY_PARAM_KEY = 'token'

export const getToken = () => {
  const fromCookie = getTokenFromCookie()
  const fromQueryParam = getTokenFromQueryParam()

  return fromQueryParam || fromCookie
}

const getTokenFromCookie = () =>
  document.cookie
    .split('; ')
    .find((row) => row.startsWith(TOKEN_COOKIE_KEY))
    ?.split('=')[1]

const getTokenFromQueryParam = () => {
  const url = new URL(location.href)

  const token = url.searchParams.get(TOKEN_QUERY_PARAM_KEY)

  return token
}
