<script setup lang="ts">
/**
 * The player of a sound (D-119): that of the browser, because people know it, and because it works with the keyboard and
 * without JavaScript. It stands in the lists of SoundList.vue and in the figures of the page „Klang“.
 */
import { withBase } from 'vitepress'
import { data } from '../../sounds.data'

const { name, label } = defineProps<{
  /** The name of the sound in sounds/sounds.json. */
  name: string
  /** What screen readers call the player where the title of the sound alone says too little. */
  label?: string
}>()
const sound = data.find((one) => one.name === name)!

/** Two sounds at once are noise: whoever starts one stops the others. */
function stopOthers({ target }: Event) {
  for (const player of document.querySelectorAll<HTMLAudioElement>('.sound-player'))
    if (player !== target) player.pause()
}

/**
 * Nothing loads before somebody comes near a player. Then it learns how long its sound is, because until then Chrome and
 * Edge do not let anybody turn it down. It still does not sound.
 */
function prepare({ currentTarget }: Event) {
  const player = currentTarget as HTMLAudioElement
  if (player.preload === 'none') player.preload = 'metadata'
}
</script>

<template>
  <audio
    class="sound-player"
    controls
    preload="none"
    :src="withBase(sound.audio)"
    :aria-label="label ?? sound.title"
    @play="stopOthers"
    @focusin="prepare"
    @pointerenter="prepare"
  ></audio>
</template>
