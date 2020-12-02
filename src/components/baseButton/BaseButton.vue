<template lang="pug">
.c-btn.u-row--middle-center(v-on="$listeners")
  slot/
</template>

<script lang="ts">
import { Vue } from 'vue-class-component'
import './concept.button.scss'

export default class BaseButton extends Vue {
  inheritAttrs!: false
}
</script>
