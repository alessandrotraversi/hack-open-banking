import axios from 'axios'
import config from '@/core/config/_api.data'
import AuthService from '@/core/services/authService'
import utilsService from '@/core/services/utils'

async function transactions () {
    const token = AuthService.getBearer() || '';
    const transactionsUri = config.transactionsUri;

    try {
        const headers = config.returnHeaders(token)

        const { data } = await axios.get(transactionsUri, { headers });
        return data;
    } catch (error) {
      if (error.response.status === 401) {
        const message = `Your token has expired, you will be redirected to login page`
        utilsService.errorWrapper(401, message)
        await AuthService.destroyBearer()

        window.location.reload();
      }

      const message = `Generic Error`
      utilsService.errorWrapper(400, message)
    }
}

export default {
  transactions
}