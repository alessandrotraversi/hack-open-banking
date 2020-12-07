import axios from 'axios'
import utilsService from './utils'
import authConfig from '@/core/config/_api.auth'

/**
   ******************************
   * @METHODS
   ******************************
*/

function getBearer () {
  const token = window.localStorage.getItem('lyze-token');
  return token
}

function setBearer (accessToken: string) {
  const token = `Bearer ${accessToken}`
  window.localStorage.setItem("lyze-token", token);
}

function destroyBearer () {
  window.localStorage.removeItem("lyze-token");
}

/**
   ******************************
   * @API
   ******************************
*/
async function makeLogin () {
  try {
    const config = { headers: authConfig.headers };

    const params = new URLSearchParams();
    params.append("grant_type", "client_credentials");

    const { data } = await axios.post(authConfig.authUri, params, config);

    const token = data.access_token

    await setBearer(token)

    const message = `Login success`

    utilsService.responseWrapper({}, 200, message)
  } catch (error) {
    const message = `Login fail`

    utilsService.errorWrapper(error.response.statusCode, message)
  }
}


export default {
  makeLogin,
  getBearer,
  setBearer,
  destroyBearer
}