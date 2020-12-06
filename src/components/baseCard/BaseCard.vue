<template lang="pug">
.c-card.u-text--left
  .c-card__header
    .u-row--middle-left
      a.c-card-header__category(v-for="category in productCategories" href="#" :title="category") {{category}}
    .c-card-header__name.u-text--bold.u-text--italic {{productName}}
    a.c-card-header__company.u-text--italic(href="#" :title="productCompany") {{productCompany}}

  .c-card__body
    .u-row--center-distributed
      .c-card__resume-item Ret mês: <span class="u-text--bold">{{productDetails[0]}}</span>
      .c-card__resume-item Ret Ano: <span class="u-text--bold">{{productDetails[1]}}</span>
      .c-card__resume-item Ret 12M: <span class="u-text--bold">{{productDetails[2]}}</span>
    .u-row--center-distributed
      .c-card__resume-item Benchmark: <span class="u-text--bold">{{productDetails[3]}}</span>
      .c-card__resume-item Cot. resgate: <span class="u-text--bold">{{productDetails[4]}}</span>
      .c-card__resume-item Aplic. Min.: <span class="u-text--bold">{{productDetails[5]}}</span>

  .c-card__footer.u-row--middle-left
    slot

</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component'

import './concept.card.scss'

@Options({
  props: {
    productCompany: {
      type: String,
      default: 'BNY Mellon Banco S.A.'
    },
    productCategories: {
      type: [String],
      default: ['Multiestratégia', 'Multimercado']
    },
    productName: {
      type: String,
      default: 'BNY Mellon Serviços Financeiros DTVM S.A.'
    },
    productDetails: {
      type: [String],
      default: ['0.07%', '0.07%', '0.07%', 'CDI', 'D+0', '3000R$']
    }
  },
})

export default class BaseInput extends Vue {}
</script>
