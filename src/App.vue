<template lang="pug">
#nav
  MainHeader/

.o-width--1450
  router-view/
</template>

<script lang="ts">
import { Options, Vue } from 'vue-class-component';
import componentMap from '@/components/components.map'; // @ is an alias to /src


@Options({
  components: {
    MainHeader: componentMap.MainHeader,
  },
})
export default class Main extends Vue {}
</script>

<style lang="scss">
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
}

#nav {
  padding: 30px;

  a {
    font-weight: bold;
    color: #2c3e50;

    &.router-link-exact-active {
      color: #42b983;
    }
  }
}
</style>
