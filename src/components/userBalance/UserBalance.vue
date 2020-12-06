<template lang="pug">
.c-balance
  .c-balance__header
    .c-balance__total Your balance <span class="u-text--bold">{{ 'R$' }} {{ total }}</span>
    .c-balance__advice {{ advice }}

  .c-balance__body
    .c-balance__chart-wrapper
</template>

<script lang="ts">
import { Vue } from "vue-class-component";
import * as banficoService from "@/core/services/banficoService";

import "./concept.balance.scss";

export default class UserBalance extends Vue {
  total = 0;
  advice = "advice to improve";
  history1 = ["2018.57", "2008.57", "2038.57", "2008.57", "2028.57", "2088.57"];
  history2 = [
    "2118.57",
    "2178.57",
    "2148.57",
    "2108.57",
    "2198.57",
    "2178.57",
    "2278.57",
  ];

  async mounted() {
    this.total = await banficoService.balance();
  }
}
</script>
