<template lang="pug">
header
  .c-header.u-row--middle-center-distributed
    .c-header__logo
      img(src="../../assets/images/logo-lyze.svg" alt="logo")/

    .c-header__nav.u-row--middle-right
      a.c-header__link.u-text--regular(href="#" title="") Benefits
      a.c-header__link.u-text--regular(href="#" title="") Prices
      a.c-header__link--evidence(href="#" title="") Start plan

</template>

<script lang="ts">
import { Vue } from 'vue-class-component'

import './concept.header.scss'

export default class MainHeader extends Vue {}
</script>
