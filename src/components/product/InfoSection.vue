<template lang="pug">
.c-product__info
  .u-row--middle-left
    .c-product-info__group.u-row--middle-left
      .u-text--bold Company: &nbsp;
      a.c-product-info__link(href="#" :title="productCompany") {{productCompany}}

    .c-product-info__group.u-row--middle-left
      .u-text--bold Categories: &nbsp;
      a.c-product-info__link(v-for="category in productCategories" href="#" :title="category") {{category}}

  .u-row--center-distributed
    .c-card__resume-item Aplic. Min.: <span class="u-text--bold">{{productDetails[5]}}</span>
    .c-card__resume-item Cot. resgate: <span class="u-text--bold">{{productDetails[4]}}</span>
    .c-card__resume-item Ret mês: <span class="u-text--bold">{{productDetails[0]}}</span>
    .c-card__resume-item Ret Ano: <span class="u-text--bold">{{productDetails[1]}}</span>
    .c-card__resume-item Ret 12M: <span class="u-text--bold">{{productDetails[2]}}</span>
    .c-card__resume-item Benchmark: <span class="u-text--bold">{{productDetails[3]}}</span>
    
      

</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component'

import './concept.product.info.scss'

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
    productDetails: {
      type: [String],
      default: ['0.07%', '0.07%', '0.07%', 'CDI', 'D+0', '3000R$']
    }
  },
})

export default class BaseInput extends Vue {}
</script>
