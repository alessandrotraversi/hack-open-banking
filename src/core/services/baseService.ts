import qs from 'qs'

import api from './api'
import authService from '../services/authService'

import utilsService from './utils'

import { ErrorInterface } from '../models/errorModels'
import { ResponseInterface } from '../models/responseModels'


let entity: string

function getEntity () {
  return entity
}

function setEntity (val:string) {
  entity = `${val}`
}

/**
 * ------------------------------
 * @API_CALLS_PUBLIC
 * ------------------------------
 */

async function getListPublic (parameters = {}) {

  const params = { ...parameters }

  try {
    const response = await api.get(`${entity}`, { params })
    const data = {
      content: response.data.data,
      total: Number(response.headers['x-total-count'])
    }
    const message = `${entity} public list: loaded`

    return utilsService.responseWrapper(response.data.data, response.status, message)
  } catch (error) {
    const message = error.response.data ? error.response.data.error : error.response.statusText
    
    return utilsService.errorWrapper(error.response.statusCode, message)
  }
}

async function getByIdPublic (id:number) {
  try {
    const response = await api.get(`${entity}/${id}`)
    const message = `${entity} public item: loaded`

    return utilsService.responseWrapper(response.data.data, response.status, message)
  } catch (error) {
    const message = error.response.data ? error.response.data.error : error.response.statusText
    
    return utilsService.errorWrapper(error.response.statusCode, message)
  }
}

/**
 * ------------------------------
 * @API_CALLS_PRIVATE
 * ------------------------------
 */  

async function getById (id:number) {
  const isAuth:boolean = authService.getIsAuth()

  if (isAuth) {
    try {
      const response = await api.get(`${entity}/${id}`)
      const message = `${entity} private item: loaded`

      return utilsService.responseWrapper(response.data.data, response.status, message)
    } catch (error) {
      const message = error.response.data ? error.response.data.error : error.response.statusText

      return utilsService.errorWrapper(error.response.statusCode, message)
    }
  }
}

async function create (data:Object = {}) {
  const isAuth:boolean = authService.getIsAuth()

  if (isAuth) {
    try {
      const response = await api.post(`${entity}`, data)
      const message = `New ${entity} created`

      return utilsService.responseWrapper(response.data.data, response.status, message)
    } catch (error) {
      const message = `New ${entity} try to create, but fail`

      return utilsService.errorWrapper(error.response.statusCode, message)
    }
  }
}

async function update (id:number, data:Object = {}) {
  const isAuth:boolean = authService.getIsAuth()

  if (isAuth) {
    try {
      const response = await api.put(`${entity}/${id}`, data)
      const message = `Selected ${entity} updated`

      return utilsService.responseWrapper(response.data.data, response.status, message)
    } catch (error) {
      const message = `Selected ${entity} try to update, but fail`

      return utilsService.errorWrapper(error.response.statusCode, message)
    }
  }
}

async function remove (id:number) {
  const isAuth:boolean = authService.getIsAuth()
  
  if (isAuth) {
    try {
      const response = await api.delete(`${entity}/${id}`)
      const message = `Selected ${entity} deleted`

      return utilsService.responseWrapper(response.data.data, response.status, message)
    } catch (error) {
      const message = `Selected ${entity} try to delete, but fail`

      return utilsService.errorWrapper(error.response.statusCode, message)
    }
  }
}

export default {
  // PUBLIC
  getListPublic,
  getByIdPublic,

  // PRIVATE
  getById,
  create,
  update,
  remove
}