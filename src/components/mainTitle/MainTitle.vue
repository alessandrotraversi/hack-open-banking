<template lang="pug">
.c-title-wrapper.u-text--left
  .c-title.u-text--bold.u-text--italic {{pageTitle}}
  .c-subtitle {{pageSubtitle}}

</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component'

import './concept.title.scss'

@Options({
  props: {
    pageTitle: {
      type: String,
      default: 'Title page'
    },
    pageSubtitle: {
      type: String,
      default: 'Subtitle or call to action'
    }
  }
})
export default class MainTitle extends Vue {}
</script>
