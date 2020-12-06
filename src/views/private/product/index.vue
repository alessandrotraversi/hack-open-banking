<template lang="pug">
#product
  MainTitle(
    :pageTitle="pageTitle"
    :pageSubtitle="pageSubtitle"
  )  

  .u-row--left.actions
    BaseButton.btn.c-btn--md-brand-filled add to wallet

  MainTitle(
    :pageTitle="mainEntityProduct.productName"
    :pageSubtitle="mainEntityProduct.productDescription"
  )
  
  SectionTitle.sectionHeader(text="Info product")
  InfoSection

  SectionTitle.sectionHeader(text="History - annual profit")
  TablesSection

  SectionTitle.sectionHeader(text="Your own rules")    
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component';
import componentMap from '@/components/components.map'; // @ is an alias to /src


@Options({
  components: {
    BaseButton: componentMap.BaseButton,
    MainTitle: componentMap.MainTitle,
    SectionTitle: componentMap.SectionTitle,
    InfoSection: componentMap.InfoSection,
    TablesSection: componentMap.TablesSection
  }
})
export default class Dashboard extends Vue {
  pageTitle = 'Financial product'
  pageSubtitle = 'short subtitle or call to actions'

  mainEntityProduct = {
    productCompany: 'BNY Mellon Banco S.A.',
    productDescription: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.',
    productCategories: ['Multiestratégia', 'Multimercado'],
    productName: 'BNY Mellon Serviços Financeiros DTVM S.A.',
    productDetails: ['0.07%', '0.07%', '0.07%', 'CDI', 'D+0', '3000R$']
  }
}
</script>

<style lang="scss" scoped>
$m: 100px;
.sectionHeader, .actions{
  width: 100%;
  margin-left: $m;
  margin-right: $m;
}

.sectionHeader{
  margin-top: 150px;
}
.actions{
  margin-top: 50px;
  margin-bottom: 100px;
}

.btn{
  min-width: 200px;
  margin-right: 20px;
}
</style>
