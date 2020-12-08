import Vuex from 'vuex'
import DomStoreModule from './modules/dom'
import FeedbackStoreModule from './modules/feedback'

const store = new Vuex.Store({
  modules: {    
    dom: DomStoreModule,
    feedback: FeedbackStoreModule
  },
  state: {},
  mutations: {},
  actions: {},
})

export default store