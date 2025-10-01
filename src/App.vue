<script setup lang="ts">
import './styles/ui.css'
import ToastContainer from './components/ui/ToastContainer.vue'
import { onMounted, ref, watch, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import { gsap } from 'gsap'

const heroRef = ref<HTMLElement | null>(null)
const route = useRoute()

function animateHero() {
  if (!heroRef.value) return
  const letters = heroRef.value.querySelectorAll('span')
  gsap.fromTo(
    letters,
    { y: 24, opacity: 0, rotateX: -45, filter: 'blur(3px)' },
    { y: 0, opacity: 1, rotateX: 0, filter: 'blur(0px)', stagger: 0.06, duration: 0.7, ease: 'back.out(1.7)' }
  )
}

onMounted(() => {
  if (route.name === 'login') animateHero()
})

watch(
  () => route.name,
  async (name) => {
    if (name === 'login') {
      await nextTick()
      animateHero()
    }
  }
)
</script>

<template>
  <div class="ui-app">
    <div class="ui-container">
      <div class="hero" v-if="$route.name === 'login'" style="text-align:center;">
        <div ref="heroRef" class="suitpay-hero" style="font-weight:900; font-size:42px; letter-spacing:4px; margin-bottom:8px; display:inline-block;">
          <span>S</span><span>U</span><span>I</span><span>T</span><span>P</span><span>A</span><span>Y</span>
        </div>
        <div class="hero-title">
          CONSTRUINDO A NOVA <span class="hero-accent">GERAÇÃO DE NEGÓCIOS</span><br/>
          DIGITAIS NO BRASIL
        </div>
      </div>
      <router-view />
    </div>
    <ToastContainer />
  </div>
</template>
