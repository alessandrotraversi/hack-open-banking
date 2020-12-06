<template lang="pug">
table.c-product__tables
  tr.c-product-table__row--header
    th.c-product-table__header Year
    th.c-product-table__header January
    th.c-product-table__header February
    th.c-product-table__header March
    th.c-product-table__header April
    th.c-product-table__header May
    th.c-product-table__header June
    th.c-product-table__header July
    th.c-product-table__header August
    th.c-product-table__header September
    th.c-product-table__header October
    th.c-product-table__header November
    th.c-product-table__header December
    th.c-product-table__header Acum
  tr.c-product-table__row
    th.c-product-table__header 2020
    td.c-product-table__col +11.11
    td.c-product-table__col +11.11
    td.c-product-table__col +11.11
    td.c-product-table__col +11.11
    td.c-product-table__col +11.11
    td.c-product-table__col +11.11
    td.c-product-table__col +11.11
    td.c-product-table__col +11.11
    td.c-product-table__col +11.11
    td.c-product-table__col +11.11
    td.c-product-table__col +11.11
    td.c-product-table__col +11.11
    th.c-product-table__header +22.11
  tr.c-product-table__row--variant
    th.c-product-table__header 2019
    td.c-product-table__col +11.11
    td.c-product-table__col +11.11
    td.c-product-table__col +11.11
    td.c-product-table__col +11.11
    td.c-product-table__col +11.11
    td.c-product-table__col +11.11
    td.c-product-table__col +11.11
    td.c-product-table__col +11.11
    td.c-product-table__col +11.11
    td.c-product-table__col +11.11
    td.c-product-table__col +11.11
    td.c-product-table__col +11.11
    th.c-product-table__header +22.11
  tr.c-product-table__row
    th.c-product-table__header 2018
    td.c-product-table__col +11.11
    td.c-product-table__col +11.11
    td.c-product-table__col +11.11
    td.c-product-table__col +11.11
    td.c-product-table__col +11.11
    td.c-product-table__col +11.11
    td.c-product-table__col +11.11
    td.c-product-table__col +11.11
    td.c-product-table__col +11.11
    td.c-product-table__col +11.11
    td.c-product-table__col +11.11
    td.c-product-table__col +11.11
    th.c-product-table__header +22.11
  tr.c-product-table__row--variant
    th.c-product-table__header 2017
    td.c-product-table__col +11.11
    td.c-product-table__col +11.11
    td.c-product-table__col +11.11
    td.c-product-table__col +11.11
    td.c-product-table__col +11.11
    td.c-product-table__col +11.11
    td.c-product-table__col +11.11
    td.c-product-table__col +11.11
    td.c-product-table__col +11.11
    td.c-product-table__col +11.11
    td.c-product-table__col +11.11
    td.c-product-table__col +11.11
    th.c-product-table__header +22.11
  </table>     

</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component'

import './concept.product.tables.scss'

@Options({
  props: {
    productHistory: {
      type: Object,
      default: {}
    }
  },
})

export default class BaseInput extends Vue {}
</script>
