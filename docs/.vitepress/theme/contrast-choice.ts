/**
 * More contrast, switched on by the reader with the button in the header (D-088, docs/komponenten/header.md): the
 * choice sets the attribute `data-dbf-contrast` of the root element, which the CSS package reads. It only adds to the
 * setting of the device: whoever has asked their device for more contrast does not see the button.
 *
 * Unlike the switch for light and dark mode it needs no pause between two changes (2.3.1): text, lines and small areas
 * get stronger, and no large area changes its lightness by more than a tenth.
 *
 * The choice is kept in `localStorage`, not in a cookie: it never leaves the device.
 *
 * @module
 */
import { type Ref, onMounted, onUnmounted, ref, watch } from 'vue'

/** Key of the choice in `localStorage`. Not set while the button is off. */
const CONTRAST_KEY = 'dbf-contrast'

/** What the button needs to show and change the choice. */
export interface ContrastChoice {
  /** Whether the button is on. The page renders it off; the stored choice follows on mounting. */
  isOn: Ref<boolean>
  /** Whether the button works and shows the stored choice. */
  ready: Ref<boolean>
}

/**
 * Reads the stored choice.
 *
 * @returns Whether the reader has switched the button on; `false` when the storage is blocked.
 */
function readContrast(): boolean {
  try {
    return localStorage.getItem(CONTRAST_KEY) === 'more'
  } catch {
    return false
  }
}

/**
 * Keeps a choice and shows it on the page.
 *
 * @param isOn - Whether the button is on.
 */
function applyContrast(isOn: boolean): void {
  if (isOn) document.documentElement.setAttribute('data-dbf-contrast', 'more')
  else document.documentElement.removeAttribute('data-dbf-contrast')
  try {
    if (isOn) localStorage.setItem(CONTRAST_KEY, 'more')
    else localStorage.removeItem(CONTRAST_KEY)
  } catch {
    // Storage is blocked: the choice holds until the page is left.
  }
}

/**
 * Connects the choice to the page while the component that calls it is mounted. It follows other tabs, also after the
 * way back to a page that the browser has kept.
 *
 * @returns The choice, and whether the button works.
 */
export function useContrastChoice(): ContrastChoice {
  const isOn = ref(false)
  const ready = ref(false)

  function follow(): void {
    isOn.value = readContrast()
  }

  watch(isOn, applyContrast)

  onMounted(() => {
    follow()
    ready.value = true
    window.addEventListener('storage', follow)
    window.addEventListener('pageshow', follow)
  })

  onUnmounted(() => {
    window.removeEventListener('storage', follow)
    window.removeEventListener('pageshow', follow)
  })

  return { isOn, ready }
}

/**
 * Runs in the head of every page, before anything is drawn (config.ts): shows the stored choice. It stands alone,
 * because it is written into the page as text, and repeats the key and the attribute.
 */
export function showStoredContrastEarly(): void {
  try {
    if (localStorage.getItem('dbf-contrast') === 'more')
      document.documentElement.setAttribute('data-dbf-contrast', 'more')
  } catch {
    // Storage is blocked: the setting of the device applies.
  }
}
