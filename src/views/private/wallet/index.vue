<template lang="pug">
#wallet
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
  
  .u-row--center-distributed
    BaseCard(
      :productCompany="mainEntityProduct.productCompany"
      :productCategories="mainEntityProduct.productCategories"
      :productName="mainEntityProduct.productName"
      :productDetails="mainEntityProduct.productDetails"
    )
      BaseButton.c-btn--md-brand-filled Manage

    BaseCard(
      :productCompany="mainEntityProduct.productCompany"
      :productCategories="mainEntityProduct.productCategories"
      :productName="mainEntityProduct.productName"
      :productDetails="mainEntityProduct.productDetails"
    )
      BaseButton.c-btn--md-brand-filled Manage

    BaseCard(
      :productCompany="mainEntityProduct.productCompany"
      :productCategories="mainEntityProduct.productCategories"
      :productName="mainEntityProduct.productName"
      :productDetails="mainEntityProduct.productDetails"
    )
      BaseButton.c-btn--md-brand-filled Manage

    BaseCard(
      :productCompany="mainEntityProduct.productCompany"
      :productCategories="mainEntityProduct.productCategories"
      :productName="mainEntityProduct.productName"
      :productDetails="mainEntityProduct.productDetails"
    )
      BaseButton.c-btn--md-brand-filled Manage

    BaseCard(
      :productCompany="mainEntityProduct.productCompany"
      :productCategories="mainEntityProduct.productCategories"
      :productName="mainEntityProduct.productName"
      :productDetails="mainEntityProduct.productDetails"
    )
      BaseButton.c-btn--md-brand-filled Manage

    BaseCard(
      :productCompany="mainEntityProduct.productCompany"
      :productCategories="mainEntityProduct.productCategories"
      :productName="mainEntityProduct.productName"
      :productDetails="mainEntityProduct.productDetails"
    )
      BaseButton.c-btn--md-brand-filled Manage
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
export default class Wallet extends Vue {
  pageTitle = 'Wallet'
  pageSubtitle = 'short subtitle or call to actions'

  mainEntityProduct = {
    productCompany: 'BNY Mellon Banco S.A.',
    productCategories: ['Multiestratégia', 'Multimercado'],
    productName: 'BNY Mellon Serviços Financeiros DTVM S.A.',
    productDetails: ['0.07%', '0.07%', '0.07%', 'CDI', 'D+0', '3000R$']
  }
}
</script>

<style lang="scss" scoped></style>
