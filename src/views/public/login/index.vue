<template>
  <div>
    <form @submit.stop.prevent="signIn">
      <div class="row">
        <div class="col-12 col-md-4">
          <label for="username">Username</label>
          <input
            type="text"
            :disabled="loading"
          >
        </div>
      </div>

      <div class="row">
        <div class="col-12 col-md-4">
          <label for="password">Password</label>
          <input
            type="password"
            :disabled="loading"
          >
        </div>
      </div>

      <div class="row">
        <div class="col-12 col-md-4">
          <button
            type="submit"
            :disabled="loading"
          >Enter</button>
        </div>
      </div>
    </form>
  </div>
</template>

<script>
import axios from "axios";

export default {
  data () {
    return {
      loading: false,
      authUri: "https://auth.lyze.faas.orufin.io/auth/realms/faas/protocol/openid-connect/token",
      headers: {
        'Authorization': "Basic bm9kZS1haXNwLWFwcDpwYXNzd29yZDEyMw==",
        "Content-Type": "application/x-www-form-urlencoded",
      }
    }
  },

  methods: {
    async signIn () {
      try {
        this.loading = true;

        const config = { headers: this.headers };

        const params = new URLSearchParams();
        params.append("grant_type", "client_credentials");

        const { data } = await axios.post(this.authUri, params, config);

        window.localStorage.setItem("lyze-token", data.access_token);
        window.location.reload();
      } catch (error) {
        console.log(error);
      } finally {
        this.loading = false;
      }
    }
  }
}
</script>