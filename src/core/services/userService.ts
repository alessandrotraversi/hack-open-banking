import api from './api'
import authService from '../services/authService'

import utilService from './utils'

const entity = 'users'

async function getCurrent () {
  const isAuth:boolean = authService.getIsAuth()

  if (isAuth) {
    try {
      const response = await api.get(`${entity}/current`)
      const message = `Selected ${entity} updated`

      return utilService.responseWrapper(response.data.data, response.status, message)
    } catch (error) {
      const message = error.response.data ? error.response.data.error : error.response.statusText

      throw utilService.errorWrapper(error.response.statusCode, message)
    }
  }
}
export default {
  getCurrent
}