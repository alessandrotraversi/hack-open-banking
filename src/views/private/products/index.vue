<template lang="pug">
#products
  MainTitle(:pageTitle="pageTitle" :pageSubtitle="pageSubtitle")

  .u-row--left.sectionHeader
    BaseButton.btn.c-btn--md-brand-filled(v-on:click="openProfile()") change your profile
    //BaseButton.btn.c-btn--md-brand-stroked(v-on:click="openInterest()") define your interests
    BaseButton.btn.c-btn--md-brand-stroked(v-on:click="openIA()") set up artificial intelligence
  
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

  .o-popup(v-if="popupVisible")
    .o-popup__overlay(v-on:click="popupVisible = false")
    .o-popup__wrapper
      .u-row--middle-center-distributed
        .o-popup__title.u-text--left.u-text--bold.u-text--italic {{filterName}}
        .o-popup__close(v-on:click="popupVisible = false")
          BaseButton.c-btn.c-btn--sm-brand-circular-filled
            font-awesome-icon(icon="times")/
      .o-popup__body
        FiltersProfile(v-if="filterPos === 0")
        FiltersIA(v-if="filterPos === 1")
        //FiltersUser(v-if="filterPos === 2")
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component';
import componentMap from '@/components/components.map'; // @ is an alias to /src


@Options({
  components: {
    BaseButton: componentMap.BaseButton,
    BaseCard: componentMap.BaseCard,
    MainTitle: componentMap.MainTitle,
    FiltersIA: componentMap.FiltersIA,
    FiltersProfile: componentMap.FiltersProfile,
    FiltersUser: componentMap.FiltersUser
  }
})
export default class Products extends Vue {
  pageTitle = 'Recommended product list'
  pageSubtitle = 'short subtitle or call to actions'

  filterName = 'Set your preferences'
  filterPos = 0
  popupVisible = true

  mainEntityProduct = {
    productCompany: 'BNY Mellon Banco S.A.',
    productCategories: ['Multiestratégia', 'Multimercado'],
    productName: 'BNY Mellon Serviços Financeiros DTVM S.A.',
    productDetails: ['0.07%', '0.07%', '0.07%', 'CDI', 'D+0', '3000R$']
  }

  openProfile () {
    this.popupVisible = true
    this.filterName = 'Your investor profile'
    this.filterPos = 0
  }
  openInterest () {
    this.popupVisible = true
    this.filterName = 'Show us your interests'
    this.filterPos = 1
  }
  openIA () {
    this.popupVisible = true
    this.filterName = 'Set up your IA'
    this.filterPos = 1
  }
}
</script>

<style lang="scss" scoped>
.btn{
  min-width: 200px;
  margin-right: 20px;
}

.sectionHeader{
  margin-bottom: 150px;
}
</style>
