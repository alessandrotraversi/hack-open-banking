import { Vue, Options } from 'vue-class-component'

@Options({
  props: {
    label: {
      type: String,
      default: ''
    },
    error: {
      type: String,
      default: ''
    },
    value: [String, Number]
  },

  methods: {
    updateValue(event: { target: { value: string | number | Date } }) {
      this.$emit('input', event.target.value)
    }
  }
})
export class FormFieldMixin extends Vue {
  inheritAttrs = false  
}
