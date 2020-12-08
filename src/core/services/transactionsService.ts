import axios from 'axios'
import config from '@/core/config/_api.data'
import AuthService from '@/core/services/authService'
import utilsService from '@/core/services/utils'

function transactions () {
  let list
  const token: any = AuthService.getBearer();
  const base = config.transactionsUri;
  const headers = config.returnHeaders(token)

  axios.get(base, { headers }).then(response => {
    list = response.data
  }).catch(error => {
    if (error.response.status === 401) {
      const message = `Your token has expired, you will be redirected to login page`
      utilsService.errorWrapper(401, message)
      AuthService.destroyBearer()

      window.location.reload();
    }

    const message = `Generic Error`
    utilsService.errorWrapper(400, message)
  })

  return list
}

export default {
  transactions
}