/**
 * Custom VitePress theme of the manual, built from the design system's own CSS. Its pages know every
 * component of the library of Vue components by its name (D-083).
 *
 * @module
 */
import { dbfComponents } from '@digitale-barrierefreiheit/vue'
import type { Theme } from 'vitepress'
import Layout from './Layout.vue'
import './style.css'

export default {
  Layout,
  enhanceApp: ({ app }) => {
    app.use(dbfComponents)
  },
} satisfies Theme
