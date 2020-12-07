<template lang="pug">
#dashboard
  MainTitle(:pageTitle="pageTitle" :pageSubtitle="pageSubtitle")

  UserBalance

  .u-row--center-distributed
    SectionTitle.sectionHeader(text="Recent products")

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

    SectionTitle.sectionHeader(text="Recommended products")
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

  | {{products}}
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component';
import componentMap from '@/components/components.map';
import ProductService from '@/core/services/productService'


@Options({
  components: {
    BaseButton: componentMap.BaseButton,
    BaseCard: componentMap.BaseCard,
    MainTitle: componentMap.MainTitle,
    SectionTitle: componentMap.SectionTitle,
    UserBalance: componentMap.UserBalance
  }
})
export default class Dashboard extends Vue {
  pageTitle = 'Dashboard'
  pageSubtitle = 'short subtitle or call to actions'

  get products () {
    const list = ProductService.products(10)
    return list
  }

  mainEntityProduct = {
    productCompany: 'BNY Mellon Banco S.A.',
    productCategories: ['Multiestratégia', 'Multimercado'],
    productName: 'BNY Mellon Serviços Financeiros DTVM S.A.',
    productDetails: ['0.07%', '0.07%', '0.07%', 'CDI', 'D+0', '3000R$']
  }
}
</script>

<style lang="scss" scoped>
$m: 100px;
.sectionHeader{
  width: 100%;
  margin-top: 150px;
  margin-left: $m;
  margin-right: $m;
}
</style>
