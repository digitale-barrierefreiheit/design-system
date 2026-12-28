<script setup lang="ts">
/**
 * A sound as dots and stripes, as in our logo (D-119): a short note is a dot, a long one a stripe, round where it begins.
 * The higher it lies, the higher it sounds.
 *
 * It says nothing that does not stand in the words beside it, so screen readers pass it over.
 */
import { data, type Note } from '../../sounds.data'

const { name, last = 0 } = defineProps<{
  /** The name of the sound in sounds/sounds.json. */
  name: string
  /**
   * How many notes at the end stand in a row of their own on a phone. A picture with such a row fills the width of its
   * place, any other keeps the size of its notes.
   */
  last?: number
}>()
const notes = data.find((one) => one.name === name)!.picture!

/** How long one unit of time is, how thick a note, how far apart two half tones, and the room for the line around a note. */
const [UNIT, THICK, STEP, ROOM] = [20, 16, last ? 14 : 7, 2]
const highest = Math.max(...notes.map(([note]) => note))
const height = (highest - Math.min(...notes.map(([note]) => note))) * STEP + THICK

/** The rows, both in one scale and with the same heights: each with its notes, where it begins and how long it is. */
const rows = (last ? [notes.slice(0, -last), notes.slice(-last)] : [notes]).map((row, i, all) => {
  const from = row[0][1] * UNIT
  const next = all[i + 1]?.[0][1] ?? Math.max(...row.map(([, at, long]) => at + long))
  return { row, from, width: next * UNIT - from }
})
const longest = Math.max(...rows.map(({ width }) => width))

/** A stripe that is round where it begins and straight where it ends; the shortest is a dot. */
function shape([note, from, long]: Note): string {
  const r = THICK / 2
  const line = long * UNIT - (UNIT - THICK) - THICK
  const start = `M${from * UNIT + r} ${(highest - note) * STEP}`
  if (line <= 0) return `${start}a${r} ${r} 0 0 1 0 ${THICK}a${r} ${r} 0 0 1 0 ${-THICK}z`
  return `${start}h${line + r}v${THICK}h${-line - r}a${r} ${r} 0 0 1 0 ${-THICK}z`
}
</script>

<template>
  <div class="sound-picture" :class="{ 'sound-picture-wide': last }" aria-hidden="true">
    <svg
      v-for="{ row, from, width } in rows"
      :key="from"
      :style="{ '--units': width / UNIT, '--part': width / longest }"
      :viewBox="`${from - ROOM} ${-ROOM} ${width} ${height + 2 * ROOM}`"
      focusable="false"
    >
      <path
        v-for="(note, index) in row"
        :key="index"
        :class="note[3] ? 'sound-picture-home' : 'sound-picture-note'"
        :d="shape(note)"
      />
    </svg>
  </div>
</template>
