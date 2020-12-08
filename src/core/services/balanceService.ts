import axios from 'axios'
import config from '@/core/config/_api.data'
import AuthService from '@/core/services/authService'
import utilsService from '@/core/services/utils'

function balance () {
  let total
  const token: string = AuthService.getBearer() || '';
  const balanceUri = config.balancesUri;
  const headers = config.returnHeaders(token)

  axios.get(balanceUri, { headers }).then(response => {
    total = response.data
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

  return total
}

export default {
  balance
}