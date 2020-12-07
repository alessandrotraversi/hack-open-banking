<template lang="pug">
.c-filter--interest bbb
  .c-filter__title Define your interests and your aims (keywords)
  .c-filter__resultado(v-for="(interest, index) in interests" :key="index") {{interest}}
  .c-filter__input

</template>

<script lang="ts">
import { Vue } from 'vue-class-component'

import './concept.filter.scss'

export default class FiltersUser extends Vue {
  interests = ['travel', 'vegan', 'Juventus'] 
}
</script>
