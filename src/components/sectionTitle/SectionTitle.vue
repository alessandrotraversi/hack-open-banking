<template lang="pug">
.c-title--section.u-text--bold.u-text--italic.u-text--left {{text}}

</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component'

import './concept.title.scss'

@Options({
  props: {
    text: {
      type: String,
      default: 'Section title'
    }
  }
})
export default class SectionTitle extends Vue {}
</script>
