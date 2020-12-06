<template lang="pug">
#investment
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
    BaseButton.btn.c-btn--md-brand-filled Invest now
    BaseButton.btn.c-btn--md-brand-stroked Withdraw money
    BaseButton.btn.c-btn--md-brand-stroked Set your own rules
  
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

.btn{
  min-width: 200px;
  margin-right: 20px;
}
</style>
