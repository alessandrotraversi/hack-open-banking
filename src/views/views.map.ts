/*
** COMPONENTS MAP
*/

// PUBLIC
import Login from './public/login/index.vue'

// PRIVATE
import Dashboard from './private/dashboard/index.vue'
import Investment from './private/investment/index.vue'
import Products from './private/products/index.vue'
import Product from './private/product/index.vue'
import Wallet from './private/wallet/index.vue'


const viewsMap = {
  // PUBLIC
  Login,

  // PRIVATE
  Dashboard,
  Products,
  Product,
  Wallet,
  Investment
}

export default viewsMap