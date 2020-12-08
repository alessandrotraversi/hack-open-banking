import axios from 'axios'
import config from '@/core/config/_api.products'
import utilsService from '@/core/services/utils'

function products (qnt: number) {
  let items
  const base = config.productsUri;

  axios.get(base + '?limit=' + qnt).then((response) => {
    console.log(response)
    items = response.data
  }).catch(() => {
    const message = `Generic Error`
    utilsService.errorWrapper(400, message)
  })

  return items
}

export default {
  products
}