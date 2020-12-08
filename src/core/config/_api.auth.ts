const authUri = "https://auth.lyze.faas.orufin.io/auth/realms/faas/protocol/openid-connect/token"
const headers = {
  'Authorization': "Basic bm9kZS1haXNwLWFwcDpwYXNzd29yZDEyMw==",
  "Content-Type": "application/x-www-form-urlencoded",
  'withCredentials': true
}

export default {
  authUri,
  headers
}