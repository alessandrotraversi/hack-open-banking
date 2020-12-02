import Vuex from 'vuex'
import AuthStoreModule from './modules/auth'
import DomStoreModule from './modules/dom'
import FeedbackStoreModule from './modules/feedback'
import UserStoreModule from './modules/user'

const store = new Vuex.Store({
  modules: {    
    dom: DomStoreModule,
    feedback: FeedbackStoreModule,
    auth: AuthStoreModule,
    user: UserStoreModule
  },
  state: {},
  mutations: {},
  actions: {},
})

export default store