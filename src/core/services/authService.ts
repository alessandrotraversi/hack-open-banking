import api from './api'
import securityService from './securityService'

import utilsService from './utils'
import $store from '../../store/index'

import { AuthinputDataInterface } from '../models/authModels'


let BEARER: string = ''
let isAuth: boolean = false

/**
   ******************************
   * @API
   ******************************
*/
async function makeLogin (data:AuthinputDataInterface) {
  try {
    const fingerprint = await securityService()
    const response = await api.post(`${process.env.API_BASE_URL}/auth/login`,
      { data, fingerprint },
      { withCredentials: true })
    const token = response.data.data.accessToken

    _setAuthData(token)
    const message = `Login success`

    utilsService.responseWrapper(response.data.data, response.status, message)
  } catch (error) {
    const message = `Login fail`

    utilsService.errorWrapper(error.response.statusCode, message)
  }
}

async function makeLogout () {
  try {
    const response = await api.post('auth/logout', {}, { withCredentials: true })
    _resetAuthData()
    //TODO: understand how redirect programaticaly from here
    //this.$router.push({ name: 'login' }).catch(() => {}) 
    const message = `Logout success`

    utilsService.responseWrapper(response.data.data, response.status, message)
  } catch (error) {
    const message = `Logout fail`

    utilsService.errorWrapper(error.response.statusCode, message)
  }
}

/**
   ******************************
   * @METHODS
   ******************************
*/

function getBearer () {
  return BEARER
}

function setBearer (accessToken:string) {
  BEARER = `Bearer ${accessToken}`
}

function getIsAuth () {
  return isAuth
}

function setIsAuth (val:boolean) {
  isAuth = val
}

/**
 ******************************
 * @private_methods
 ******************************
 */

function _resetAuthData () {
  // reset userData in store
  $store.commit('user/SET_CURRENT_USER', {})

  // reset tokens
  setBearer('')
  setIsAuth(false)
}

function _setAuthData (accessToken:string) {
  setBearer(accessToken)
  setIsAuth(true)
}

export default {
  makeLogin,
  makeLogout,
  getBearer,
  setBearer,
  getIsAuth,
  setIsAuth
}