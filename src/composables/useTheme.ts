import { ref, watch } from 'vue'

export type Theme = 'light' | 'dark'

/** Also read by the inline script in index.html — keep the two in step. */
const STORAGE_KEY = 'theme'

const system = matchMedia('(prefers-color-scheme: dark)')
const systemTheme = (): Theme => (system.matches ? 'dark' : 'light')

function initialTheme(): Theme {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'light' || stored === 'dark') return stored
  } catch {
    // private mode or blocked storage — fall through to the system preference
  }
  return systemTheme()
}

export const theme = ref<Theme>(initialTheme())

/**
 * Only a choice that differs from the system is remembered. Toggling back to
 * match it forgets the override, so the site follows the system again.
 */
export function toggleTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
  try {
    if (theme.value === systemTheme()) localStorage.removeItem(STORAGE_KEY)
    else localStorage.setItem(STORAGE_KEY, theme.value)
  } catch {
    // nothing to do — the choice just won't persist
  }
}

// Follow the system as it changes, unless the visitor has chosen otherwise.
system.addEventListener('change', () => {
  theme.value = initialTheme()
})

watch(
  theme,
  (next) => {
    document.documentElement.dataset.theme = next
    // drop the pre-paint colour set by index.html; the stylesheet has it now
    document.documentElement.style.background = ''
  },
  { immediate: true }
)
