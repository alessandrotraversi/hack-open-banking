<template lang="pug">
.c-balance
  .c-balance__header
    .c-balance__total Your balance <span class="u-text--bold">{{'R$'}} {{total}}</span>
    .c-balance__advice {{advice}}

  .c-balance__body
    .c-balance__chart-wrapper
      img(src="../../assets/images/chart.jpg" alt="")/

</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component'
import BalanceService from '@/core/services/balanceService'

import './concept.balance.scss'

export default class UserBalance extends Vue {
  //total = 0
  advice = 'advice to improve'
  history1 = ['2018.57', '2008.57', '2038.57', '2008.57', '2028.57', '2088.57']
  history2 = ['2118.57', '2178.57', '2148.57', '2108.57', '2198.57', '2178.57', '2278.57']  

  get total() {
    //const totalBalance = BalanceService.balance()
    const totalBalance = 0
    return totalBalance;
  }
}
</script>

