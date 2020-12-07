<template lang="pug">
.c-filter--IA
  .c-filter__group
    label.c-filter__title.u-text--bold.u-text--italic VALOR A SER APLICADO
    .c-filter__input
      input.c-filter__input-range(type="range" :min="lyze.valorAplicado[0]" :max="lyze.valorAplicado[3]" step="1" v-model="lyze.valorAplicado[1]")/
      .u-row--middle-center-distributed
        div {{lyze.valorAplicado[0]}}
        div {{lyze.valorAplicado[1]}}
        div {{lyze.valorAplicado[3]}}
      input.c-filter__input-range(type="range" :min="lyze.valorAplicado[0]" :max="lyze.valorAplicado[3]" step="1" v-model="lyze.valorAplicado[2]")/
      .u-row--middle-center-distributed
        div {{lyze.valorAplicado[0]}}
        div {{lyze.valorAplicado[2]}}
        div {{lyze.valorAplicado[3]}}

  .c-filter__group
    label.c-filter__title.u-text--bold.u-text--italic TEMPO DE APLICAÇÃO (COTIZAÇÃO DE RESGATE)
    input.c-filter__input(type="range" :min="lyze.tempoAplicado[0]" :max="lyze.tempoAplicado[2]" step="1" v-model="lyze.tempoAplicado[1]")/
    .u-row--middle-center-distributed
      div {{lyze.tempoAplicado[0]}}
      div {{lyze.tempoAplicado[1]}}
      div {{lyze.tempoAplicado[2]}}

  .c-filter__group
    .c-filter__title.u-text--bold.u-text--italic TIPO DE FUNDO (RISCO BAIXO, MÉDIO, ALTO)
    .u-row--middle-center-group
      .c-group__input
        input.c-group__input(type="checkbox" id="conservador" v-model="lyze.tipoInvestimento[0]")/
        label.c-group__label(for="conservador") conservador
      .c-group__input
        input.c-group__input(type="checkbox" id="moderado" v-model="lyze.tipoInvestimento[1]")/
        label.c-group__label(for="moderado") moderado
      .c-group__input
        input.c-group__input(type="checkbox" id="agressivo" v-model="lyze.tipoInvestimento[2]")/
        label.c-group__label(for="agressivo") agressivo  

  .c-filter__group
    label.c-filter__title.u-text--bold.u-text--italic RENTABILIDADE DO ANO
    input.c-filter__input.u-text--center(type="text" v-model="lyze.rentabilidadeAno")/

  .c-filter__group
    label.c-filter__title.u-text--bold.u-text--italic Variação Negativa (12 meses)
    input.c-filter__input.u-text--center(type="text" v-model="lyze.variacaoNegativa")/

  .c-filter__group
    label.c-filter__title.u-text--bold.u-text--italic Meses Negativos
    input.c-filter__input.u-text--center(type="text" v-model="lyze.mesesNegativos")/
</template>

<script lang="ts">
import { Vue } from 'vue-class-component'

import './concept.filter.scss'

export default class FiltersIA extends Vue {
  lyze = {
    valorAplicado: [100,1000,50000,1000000],
    tempoAplicado: [1,61,360],
    tipoInvestimento: [true,false,true],
    rentabilidadeAno: '3',
    variacaoNegativa: '-9',
    mesesNegativos: '3',
  }  
}
</script>
