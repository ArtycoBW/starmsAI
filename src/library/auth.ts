export const AUTH_TOKEN_KEY = "starms_token"

export function getToken() {
  if (typeof window === "undefined") return null
  return localStorage.getItem(AUTH_TOKEN_KEY)
}

export function setToken(token: string) {
  if (typeof window === "undefined") return
  localStorage.setItem(AUTH_TOKEN_KEY, token)
}

export function clearToken() {
  if (typeof window === "undefined") return
  localStorage.removeItem(AUTH_TOKEN_KEY)
}

export const auth = () => {
  const token = localStorage.getItem("access")
  if (!token) throw new Error("No token found")
  return { Authorization: `JWT ${token}` }
}