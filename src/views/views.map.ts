/*
** COMPONENTS MAP
*/


// START
import HomeStart from './public/start/Home.vue'
import AboutStart from './public/start/About.vue'

// PUBLIC
import HomePage from './public/home/index.vue'

// PRIVATE
import Dashboard from './private/dashboard/index.vue'
import Profile from './private/profile/index.vue'
import Financial from './private/financial/index.vue'
import Suggestions from './private/suggestions/index.vue'
import Funds from './private/funds/index.vue'
import Fund from './private/fund/index.vue'
import Wallet from './private/wallet/index.vue'
import Account from './private/account/index.vue'

const viewsMap = {
  // START
  HomeStart,
  AboutStart,

  // PUBLIC
  HomePage,

  // PRIVATE
  Dashboard,
  Profile,
  Financial,
  Suggestions,
  Funds,
  Fund,
  Wallet,
  Account
}

export default viewsMap