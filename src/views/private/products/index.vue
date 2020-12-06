<template lang="pug">
#products
  MainTitle(:pageTitle="pageTitle" :pageSubtitle="pageSubtitle")

  br/
  br/
  br/
  br/
  br/
  hr/
  br/
  br/
  br/
  br/
  br/
  hr/
  br/
  br/
  br/
  br/
  br/

  //balance component

  .u-row--left.sectionHeader
    BaseButton.btn.c-btn--md-brand-filled change your profile
    BaseButton.btn.c-btn--md-brand-stroked define your interests
    BaseButton.btn.c-btn--md-brand-stroked set up artificial intelligence
  
  .u-row--center-distributed
    BaseCard(
      :productCompany="mainEntityProduct.productCompany"
      :productCategories="mainEntityProduct.productCategories"
      :productName="mainEntityProduct.productName"
      :productDetails="mainEntityProduct.productDetails"
    )
      BaseButton.c-btn--md-brand-stroked Show details
      BaseButton.c-btn--md-brand-filled Save on wallet

    BaseCard(
      :productCompany="mainEntityProduct.productCompany"
      :productCategories="mainEntityProduct.productCategories"
      :productName="mainEntityProduct.productName"
      :productDetails="mainEntityProduct.productDetails"
    )
      BaseButton.c-btn--md-brand-stroked Show details
      BaseButton.c-btn--md-brand-filled Save on wallet

    BaseCard(
      :productCompany="mainEntityProduct.productCompany"
      :productCategories="mainEntityProduct.productCategories"
      :productName="mainEntityProduct.productName"
      :productDetails="mainEntityProduct.productDetails"
    )
      BaseButton.c-btn--md-brand-stroked Show details
      BaseButton.c-btn--md-brand-filled Save on wallet

    BaseCard(
      :productCompany="mainEntityProduct.productCompany"
      :productCategories="mainEntityProduct.productCategories"
      :productName="mainEntityProduct.productName"
      :productDetails="mainEntityProduct.productDetails"
    )
      BaseButton.c-btn--md-brand-stroked Show details
      BaseButton.c-btn--md-brand-filled Save on wallet

    BaseCard(
      :productCompany="mainEntityProduct.productCompany"
      :productCategories="mainEntityProduct.productCategories"
      :productName="mainEntityProduct.productName"
      :productDetails="mainEntityProduct.productDetails"
    )
      BaseButton.c-btn--md-brand-stroked Show details
      BaseButton.c-btn--md-brand-filled Save on wallet

    BaseCard(
      :productCompany="mainEntityProduct.productCompany"
      :productCategories="mainEntityProduct.productCategories"
      :productName="mainEntityProduct.productName"
      :productDetails="mainEntityProduct.productDetails"
    )
      BaseButton.c-btn--md-brand-stroked Show details
      BaseButton.c-btn--md-brand-filled Save on wallet
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component';
import componentMap from '@/components/components.map'; // @ is an alias to /src


@Options({
  components: {
    BaseButton: componentMap.BaseButton,
    BaseCard: componentMap.BaseCard,
    MainTitle: componentMap.MainTitle,
  }
})
export default class Products extends Vue {
  pageTitle = 'Recommended product list'
  pageSubtitle = 'short subtitle or call to actions'

  mainEntityProduct = {
    productCompany: 'BNY Mellon Banco S.A.',
    productCategories: ['Multiestratégia', 'Multimercado'],
    productName: 'BNY Mellon Serviços Financeiros DTVM S.A.',
    productDetails: ['0.07%', '0.07%', '0.07%', 'CDI', 'D+0', '3000R$']
  }
}
</script>

<style lang="scss" scoped>
.btn{
  min-width: 200px;
  margin-right: 20px;
}
</style>
