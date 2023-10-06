const TOKEN_COOKIE_KEY = 'a_token'

export const getToken = () => {
  const cookieValue = getCookieValue(TOKEN_COOKIE_KEY)

  return cookieValue
}

const getCookieValue = (key: string) =>
  document.cookie
    .split('; ')
    .find((row) => row.startsWith(key))
    ?.split('=')[1]
