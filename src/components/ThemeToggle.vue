<script lang="ts" setup>
import { computed, ref, watch } from 'vue'
import { lang } from '../composables/useLang'
import { theme, toggleTheme } from '../composables/useTheme'

const dark = computed(() => theme.value === 'dark')

/**
 * Degrees the sky has turned. It only ever grows, so each change carries one
 * body down to the right and brings the other up from the left.
 */
const turn = ref(dark.value ? 180 : 0)
watch(dark, () => (turn.value += 180))

const label = computed(() => {
  if (lang.value === 'fr') return dark.value ? 'Passer au mode clair' : 'Passer au mode sombre'
  return dark.value ? 'Switch to light mode' : 'Switch to dark mode'
})
</script>

<template>
  <button
    type="button"
    class="toggle"
    :class="{ dark }"
    :aria-label="label"
    :title="label"
    @click="toggleTheme"
  >
    <svg
      class="orb sun"
      :style="{ transform: `rotate(${turn}deg)` }"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.4"
      stroke-linecap="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" fill="currentColor" />
      <path
        d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"
      />
    </svg>
    <svg
      class="orb moon"
      :style="{ transform: `rotate(${turn + 180}deg)` }"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.4"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />
    </svg>
  </button>
</template>

<style scoped>
/* The box clips, so its bottom edge acts as the horizon. */
.toggle {
  position: relative;
  width: 56px;
  height: 28px;
  overflow: hidden;
  color: var(--gray);
  transition: color 0.3s ease;
}

.toggle:hover {
  color: var(--ink);
}

/*
 * The icon shows the current mode: sun by day, moon by night. Both circle a
 * point 22px below the resting place, half a turn apart.
 */
.orb {
  position: absolute;
  top: 4px;
  left: 18px;
  width: 20px;
  height: 20px;
  transform-origin: 10px 32px;
  transition: transform 0.9s cubic-bezier(0.45, 0, 0.25, 1);
}

.sun {
  color: #f5b301;
}
</style>
