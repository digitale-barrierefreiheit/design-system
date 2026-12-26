<script setup lang="ts">
/**
 * All our drawings at a glance: small pictures side by side, each with its name, which leads to its place on the page
 * „Bilder“ (D-102). Pictures that look like photos are missing here, because each of them needs its label (D-033).
 */
import { withBase } from 'vitepress'
import { data } from '../../pictures.data'

const drawings = data.filter(({ group }) => group)
</script>

<template>
  <ul class="link-list picture-overview" role="list">
    <li v-for="{ name, title, image, width, height } in drawings" :key="name">
      <a :href="`#${name}`"
        ><img :src="withBase(image)" alt="" :width="width" :height="height" />{{ title }}</a
      >
    </li>
  </ul>
</template>
