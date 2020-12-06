<template lang="pug">
.home
  img(alt="Vue logo" src="../../../assets/images/logo.png")/
  HelloWorld(msg="Welcome to Your Vue.js + TypeScript App")/
  
  BaseButton.c-btn--sm-brand-filled Nuova azione
  br/
  BaseInput.custom(
    label="Nome completo"
    placeholder="nome cognome"
    name="name"
    :error="err"
  )/
  br/
  BaseSelect.custom(:options="optionList" :error="err" name="selectasdfs" :value="optionList[1]")
  br/
  AppFeedback(:notification="notificationMsg")
  BaseCard.testingCard()
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component';
import componentMap from '@/components/components.map'; // @ is an alias to /src


@Options({
  components: {
    HelloWorld: componentMap.HelloWorld,
    BaseInput: componentMap.BaseInput,
    BaseButton: componentMap.BaseButton,
    BaseSelect: componentMap.BaseSelect,
    BaseCard: componentMap.BaseCard,
    AppFeedback: componentMap.AppFeedback
  },
})
export default class Home extends Vue {
 err = 'Errore generico'

 optionList = [
   {id:1, value: 'val1'},
   {id:2, value: 'val2'},
   {id:3, value: 'val3'}
 ]

 notificationMsg = {
   status: 1,
   body: 'messaggio di feedback'
 }
}
</script>

<style lang="scss" scoped>
.custom{
  width: 250px;
}
.testingCard{margin: 100px;}
</style>
