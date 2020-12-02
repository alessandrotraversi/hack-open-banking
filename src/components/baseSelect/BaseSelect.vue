<template lang="pug">
.c-field-group.u-text--left.u-text--italic
  label.c-field__label(v-if="label") {{label}}

  select.c-field__select.c-field__input--error(:value="value" @change="updateValue" v-bind="$attrs" v-on="$listeners")
    option.c-field__option(
      v-for="option in options"
      :value="option"
      :key="option.id"
      :selected="option === value"
    ) {{ option.value }}

  .c-field__error(v-if="error != ''") {{ error }}

</template>

<script lang="ts">
import { Options, mixins } from 'vue-class-component'
import {FormFieldMixin} from '@/mixins/formFieldMixin'

import './concept.select.scss'

@Options({
  props: {
    options: {
      type: Array,
      required: true
    }
  }
})

export default class BaseSelect extends mixins(FormFieldMixin) {}
</script>
