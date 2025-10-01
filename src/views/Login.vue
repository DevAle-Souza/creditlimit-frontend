<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { authLogin } from '../lib/creditApi'
import BaseButton from '../components/ui/BaseButton.vue'
import BaseInput from '../components/ui/BaseInput.vue'
import { User, Lock, LogIn } from 'lucide-vue-next'

const username = ref('')
const password = ref('')
const loading = ref(false)
const errorMsg = ref('')
const showPassword = ref(false)
const auth = useAuthStore()
const router = useRouter()

const isValid = computed(() => Boolean(username.value.trim() && password.value.trim()))

async function handleSubmit() {
  loading.value = true
  errorMsg.value = ''
  if (!isValid.value) {
    loading.value = false
    errorMsg.value = 'Preencha usuário e senha.'
    return
  }
  try {
    const { accessToken, refreshToken, roles } = await authLogin({ username: username.value, password: password.value })
    auth.login(username.value, password.value)
    auth.setTokens(accessToken, refreshToken, roles)
    auth.markVerified()
    router.push({ name: 'dashboard' })
  } catch (e: any) {
    errorMsg.value = e?.response?.data?.message || e?.message || 'Falha ao autenticar'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="ui-card" style="max-width:520px; margin: 12px auto 80px;">
    <div class="ui-card-header">Entrar</div>
    <div class="ui-card-body">
      <div class="ui-alert" v-if="errorMsg">{{ errorMsg }}</div>
      <form @submit.prevent="handleSubmit">
        <div style="margin-bottom:14px;">
          <BaseInput v-model="username" label="Usuário" placeholder="Seu usuário" :icon="User" />
        </div>
        <div style="margin-bottom:8px;">
          <BaseInput v-model="password" :label="'Senha'" :type="showPassword ? 'text' : 'password'" placeholder="Sua senha" :icon="Lock" />
        </div>
        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:12px;">
          <label style="display:flex; align-items:center; gap:8px; color: var(--color-muted); font-size: 12px;">
            <input type="checkbox" v-model="showPassword" /> Mostrar senha
          </label>
          <span style="color: var(--color-muted); font-size: 12px;">Dica: admin/admin ou user/user</span>
        </div>
        <BaseButton :disabled="loading || !isValid" type="submit"><LogIn style="width:18px; height:18px; margin-right:8px;" />Acessar</BaseButton>
      </form>
    </div>
  </div>
</template>


