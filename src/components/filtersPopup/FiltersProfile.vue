<template lang="pug">
.c-filter--profile
  // Step 1
  .c-filter__group
    .c-filter__question.u-text--bold.u-text--italic Você acha fácil investir?
    .u-row--middle-center-group
      .c-filter__input-group.u-row--left
        input(type="radio" id="a1" v-model="profileInvestorAnswer[0]" value="1.1")/
        label(for="a1") Sim, acho fácil
      .c-filter__input-group.u-row--left
        input(type="radio" id="a2" v-model="profileInvestorAnswer[0]" value="1.2")/
        label(for="a2") Não, acho difícil

  // Step 2
  .c-filter__group
    .c-filter__question.u-text--bold.u-text--italic Você possui aluma experiência ou formação na área financeira?
    .u-row--middle-center-group
      .c-filter__input-group.u-row--left
        input(type="radio" id="b1" v-model="profileInvestorAnswer[1]" value="2.1")/
        label(for="b1") Sim, possuo
      .c-filter__input-group.u-row--left
        input(type="radio" id="b2" v-model="profileInvestorAnswer[1]" value="2.2")/
        label(for="b2") Não possuo

  // Step 3
  .c-filter__group
    .c-filter__question.u-text--bold.u-text--italic E antes de tomar qualquer decisão sobre investir, o que você procura fazer?
    .u-row--middle-center-group
      .c-filter__input-group.u-row--left
        input(type="radio" id="c1" v-model="profileInvestorAnswer[2]" value="3.1")/
        label(for="c1") Converso com amigos e familiares
      .c-filter__input-group.u-row--left
        input(type="radio" id="c2" v-model="profileInvestorAnswer[2]" value="3.2")/
        label(for="c2") Consulto um especialista
      .c-filter__input-group.u-row--left
        input(type="radio" id="c3" v-model="profileInvestorAnswer[2]" value="3.3")/
        label(for="c3") Leio notícias sobre o mercado

  // Step 4
  .c-filter__group
    .c-filter__question.u-text--bold.u-text--italic Agora, em qual grupo de investimentos você possui mais familiaridade e aplicou frequentemente a maior parte dos seus recursos, nos últimos 12 meses?
    .u-row--middle-center-group
      .c-filter__input-group.u-row--left
        input(type="radio" id="d1" v-model="profileInvestorAnswer[3]" value="4.1")/
        label(for="d1") Grupo 1 - Poupança, CDB, LCI, ou Fundos DI
      .c-filter__input-group.u-row--left
        input(type="radio" id="d2" v-model="profileInvestorAnswer[3]" value="4.2")/
        label(for="d2") Grupo 2 - Grupo 1 + Fundos Cambiais ou Fundos de Ações
      .c-filter__input-group.u-row--left
        input(type="radio" id="d3" v-model="profileInvestorAnswer[3]" value="4.3")/
        label(for="d3") Grupo 3 - Grupo 2 + Ações, Derivativos ou COE
      .c-filter__input-group.u-row--left
        input(type="radio" id="d4" v-model="profileInvestorAnswer[3]" value="4.4")/
        label(for="d4") Nenhum

  // Step 5
  .c-filter__group
    .c-filter__question.u-text--bold.u-text--italic E o que você mais valoriza ao investir?
    .u-row--middle-center-group
      .c-filter__input-group.u-row--left
        input(type="radio" id="e1" v-model="profileInvestorAnswer[4]" value="5.1")/
        label(for="e1") Ganhar sempre mais
      .c-filter__input-group.u-row--left
        input(type="radio" id="e2" v-model="profileInvestorAnswer[4]" value="5.2")/
        label(for="e2") Evitar perder capital

  // Step 6
  .c-filter__group
    .c-filter__question.u-text--bold.u-text--italic Caso seus investimentos variassem entre retornos positivos e negativos, o que você faria?
    .u-row--middle-center-group
      .c-filter__input-group.u-row--left
        input(type="radio" id="f1" v-model="profileInvestorAnswer[5]" value="6.1")/
        label(for="f1") Analisaria com tranquilidade, pois esse cenário pode apresentar risco
      .c-filter__input-group.u-row--left
        input(type="radio" id="f2" v-model="profileInvestorAnswer[5]" value="6.2")/
        label(for="f2") Resgataria tudo
      .c-filter__input-group.u-row--left
        input(type="radio" id="f3" v-model="profileInvestorAnswer[5]" value="6.3")/
        label(for="f3") Analisaria com tranquilidade, pois esse cenário pode apresentar oportunidade

  // Step 7
  .c-filter__group
    .c-filter__question.u-text--bold.u-text--italic Qual é o seu principal objetivo ao investir?
    .u-row--middle-center-group
      .c-filter__input-group.u-row--left
        input(type="radio" id="g1" v-model="profileInvestorAnswer[6]" value="7.1")/
        label(for="g1") Economizar para a aposentadoria
      .c-filter__input-group.u-row--left
        input(type="radio" id="g2" v-model="profileInvestorAnswer[6]" value="7.2")/
        label(for="g2") Realizar um sonho
      .c-filter__input-group.u-row--left
        input(type="radio" id="g3" v-model="profileInvestorAnswer[6]" value="7.3")/
        label(for="g3") Aumentar meus recursos

  // Step 8
  .c-filter__group
    .c-filter__question.u-text--bold.u-text--italic Em quanto tempo você pretende atingir esse objetivo?
    .u-row--middle-center-group
      .c-filter__input-group.u-row--left
        input(type="radio" id="h1" v-model="profileInvestorAnswer[7]" value="8.1")/
        label(for="h1") Até 1 ano
      .c-filter__input-group.u-row--left
        input(type="radio" id="h2" v-model="profileInvestorAnswer[7]" value="8.2")/
        label(for="h2") Entre 1 a 5 anos
      .c-filter__input-group.u-row--left
        input(type="radio" id="h3" v-model="profileInvestorAnswer[7]" value="8.3")/
        label(for="h3") Entre 5 a 10 anos
      .c-filter__input-group.u-row--left
        input(type="radio" id="h4" v-model="profileInvestorAnswer[7]" value="8.4")/
        label(for="h4") Acima de 10 anos

  // Step 9
  .c-filter__group
    .c-filter__question.u-text--bold.u-text--italic Qual é a sua renda mensal atualmente?
    .u-row--middle-center-group
      .c-filter__input-group.u-row--left
        input(type="radio" id="i1" v-model="profileInvestorAnswer[8]" value="9.1")/
        label(for="i1") Até R$ 4.000,00
      .c-filter__input-group.u-row--left
        input(type="radio" id="i2" v-model="profileInvestorAnswer[8]" value="9.2")/
        label(for="i2") Entre R$ 4.000,00 e R$ 10.000,00
      .c-filter__input-group.u-row--left
        input(type="radio" id="i3" v-model="profileInvestorAnswer[8]" value="9.3")/
        label(for="i3") Acima de R$ 10.000,00

  // Step 10
  .c-filter__group
    .c-filter__question.u-text--bold.u-text--italic O que você costuma fazer quando recebe um recurso extra?
    .u-row--middle-center-group
      .c-filter__input-group.u-row--left
        input(type="radio" id="j1" v-model="profileInvestorAnswer[9]" value="10.1")/
        label(for="j1") Acerto minha vida financeira
      .c-filter__input-group.u-row--left
        input(type="radio" id="j2" v-model="profileInvestorAnswer[9]" value="10.2")/
        label(for="j2") Gasto a maior parte com experiência que me dão prazer e invisto o restante
      .c-filter__input-group.u-row--left
        input(type="radio" id="j3" v-model="profileInvestorAnswer[9]" value="10.3")/
        label(for="j3") Reservo alguma parte, mantendo minha estratégia de investimentos
      .c-filter__input-group.u-row--left
        input(type="radio" id="j4" v-model="profileInvestorAnswer[9]" value="10.4")/
        label(for="j4") Aproveito para aplicar uma parte em opções mais arrojadas

  // Step 11
  .c-filter__group
    .c-filter__question.u-text--bold.u-text--italic Considerando somente suas aplicações financeiras em bancos e corretoras, quanto possui em investimentos hoje?
    .u-row--middle-center-group
      .c-filter__input-group.u-row--left
        input(type="radio" id="k1" v-model="profileInvestorAnswer[10]" value="11.1")/
        label(for="k1") Até R$ 150.000,00
      .c-filter__input-group.u-row--left
        input(type="radio" id="k2" v-model="profileInvestorAnswer[10]" value="11.2")/
        label(for="k2") Entre 150.000,00 e R$ 400.000,00
      .c-filter__input-group.u-row--left
        input(type="radio" id="k3" v-model="profileInvestorAnswer[10]" value="11.3")/
        label(for="k3") Entre 400.000,00 e R$ 1.000.000,00
      .c-filter__input-group.u-row--left
        input(type="radio" id="k4" v-model="profileInvestorAnswer[10]" value="11.4")/
        label(for="k4") Acima de R$ 1.000.000,00



</template>

<script lang="ts">
import { Vue } from 'vue-class-component'

import './concept.filter.scss'

export default class FiltersProfile extends Vue {
  profileInvestorAnswer = []
}
</script>
