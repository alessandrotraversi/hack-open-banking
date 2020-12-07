<template lang="pug">
form(v-on:submit.prevent="signIn")
  BaseInput(
    label="Username"
    type="text"
    placeholder="username"
    name="username"
    :disabled="loading"
    :error="err"
  )
  BaseInput(
    label="Password"
    type="password"
    name="passaword"
    :disabled="loading"
    :error="err"
  )
  input(type="submit" :disabled="loading" value="Enter")
</template>

<script>
import { Options, Vue } from 'vue-class-component'
import componentMap from '@/components/components.map'
import AuthService from '@/core/services/authService'

import AuthConfig from '@/core/config/_api.auth'

@Options({
  components: {
    BaseButton: componentMap.BaseButton,
    BaseInput: componentMap.BaseInput
  }
})
export default class Products extends Vue {
  loading = false

  async signIn () {
    try {
      this.loading = true;

      await AuthService.makeLogin()

      window.location.reload();
    } catch (error) {
      console.log(error);
    } finally {
      this.loading = false;
    }
  }
}
</script>