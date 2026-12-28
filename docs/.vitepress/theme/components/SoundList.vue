<script setup lang="ts">
/**
 * Sounds of the design system, each with its name, how long it lasts, what is heard, a player and its files (D-119). The
 * pages „Klang“ and „Gesprochene Texte“ show them. They come from sounds/sounds.json, so a new entry there joins the page
 * by itself.
 *
 * A link to a file downloads it, because a browser that opened it would play it at once, and nothing on this page starts
 * by itself.
 */
import { withBase } from 'vitepress'
import { data } from '../../sounds.data'
import SoundPicture from './SoundPicture.vue'
import SoundPlayer from './SoundPlayer.vue'

const {
  group,
  use,
  level = 4,
  player = true,
  links = true,
} = defineProps<{
  /** Which sounds it shows, such as `telephone`. */
  group: string
  /** What stands before the name of a sound where that alone says too little, such as „Warteschleife“ before „Jazz“. */
  use?: string
  /** The level of the titles: one below the heading that stands before the list. */
  level?: 3 | 4
  /** Whether it shows the player. A figure above it can have it instead, as for the sound logo. */
  player?: boolean
  /** Whether it links to the files. A sample is there to listen to, and nobody builds it into something. */
  links?: boolean
}>()
const sounds = data.filter((sound) => sound.group === group)
/** A sound that has a chapter for itself needs no title of its own, and one thing is no list. */
const single = sounds.length === 1

const nameOf = (title: string) => (use ? `${use}: ${title}` : title)
/** What a sound is for, if its title does not say so, and how long it lasts. */
const aboutOf = (seconds: number) =>
  [use, `${Math.round(seconds)}\u00a0Sekunden`].filter(Boolean).join(', ')
/** An English word among German ones, so that screen readers say it in English. */
const langOf = (title: string) => (title === 'Dance' ? 'en' : undefined)
</script>

<template>
  <component
    :is="single ? 'div' : 'ul'"
    class="sound-list"
    :class="{ 'sound-list-below-player': !player }"
    :role="single ? undefined : 'list'"
  >
    <component
      :is="single ? 'div' : 'li'"
      v-for="{ name, title, heard, for: when, seconds, picture, files } in sounds"
      :id="single ? undefined : name"
      :key="name"
      class="sound"
    >
      <div class="sound-words">
        <component :is="`h${level}`" v-if="!single" class="sound-title">
          <!-- The same six names stand in four lists, so each title says what its piece is for. -->
          <span :lang="langOf(title)">{{ title }}</span>{{ ' ' }}
          <span v-if="!picture" class="sound-about">{{ aboutOf(seconds) }}</span>
        </component>
        <SoundPicture v-if="!single && picture" :name="name" />
        <p v-if="when">{{ when }}</p>
        <p>{{ heard }}</p>
      </div>
      <div class="sound-files">
        <SoundPlayer v-if="player" :name="name" :label="nameOf(title)" />
        <ul v-if="links" class="link-list" role="list">
          <li v-for="{ path, purpose, format, size } in files" :key="path">
            <a class="file-link" :href="withBase(path)" download
              ><template v-if="use">{{ use }}: </template
              ><span :lang="langOf(title)">{{ title }}</span
              >{{ purpose ? ` ${purpose}` : '' }}
              <span class="file-link-details">({{ format }}, {{ size }})</span></a
            >
          </li>
        </ul>
      </div>
    </component>
  </component>
</template>
