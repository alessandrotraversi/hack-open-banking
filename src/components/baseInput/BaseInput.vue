<template lang="pug">
.c-field-group.u-text--left.u-text--italic
  label.c-field__label(v-if="label") {{label}}

  input.c-field__input.c-field__input--error(
    :value="value" 
    @input="update" 
    v-bind="$attrs" 
    v-on="listeners"
  )/

  .c-field__error(v-if="error != ''") {{ error }}

</template>

<script lang="ts">
import { Options, mixins } from 'vue-class-component'
import {FormFieldMixin} from '@/mixins/formFieldMixin'

import './concept.input.scss'

@Options({
  computed: {
    listeners() {
      return {
        ...this.$listeners,
        input: this.updateValue
      }
    }
  }
})

export default class BaseInput extends mixins(FormFieldMixin) {}
</script>
