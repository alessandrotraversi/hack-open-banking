import {ErrorInterface} from '../models/errorModels'
import {ResponseInterface} from '../models/responseModels'

function statusMessage (status:number):string {
  let message:string = ''
  switch (status) {
    case 200:
      message = 'All done. Request successfully executed'
      break
    case 201:
      message = 'Data successfully created'
      break
    case 400:
      message = 'Bad Request'
      break
    case 401:
      message = 'Need auth'
      break
    case 404:
      message = 'Not found'
      break
    case 503:
      message = 'Service unavailable. Try again later'
      break
    default:
      message = 'Something wrong. Client default error message'
      break
  }
  return message
}

function responseWrapper (data: object, code: number, message: string | null):ResponseInterface {
  const responseObj: ResponseInterface = {
    data: data,
    statusCode: code,
    message: statusMessage(code)
  }

  if (message) {
    responseObj.message = message
  }

  return responseObj
}

function errorWrapper (code: number, message: string | null):ErrorInterface {
  const errorObj: ErrorInterface = {
    statusCode: code,
    message: statusMessage(code)
  }

  if (message) {
    errorObj.message = message
  }

  return errorObj
  
}

export default {
  statusMessage,
  responseWrapper,
  errorWrapper
}