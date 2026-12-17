/**
 * Custom VitePress theme of the manual, built from the design system's own CSS.
 *
 * @module
 */
import type { Theme } from 'vitepress'
import Layout from './Layout.vue'
import './style.css'

export default {
  Layout,
} satisfies Theme
