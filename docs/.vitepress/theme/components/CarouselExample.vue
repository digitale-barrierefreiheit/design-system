<script setup lang="ts">
/**
 * The three Carousels that people can use on the page of the component (docs/komponenten/carousel.md, D-107), until the
 * library of Vue components has one (D-083): some of our drawings with arrows and dots, a whole talk with words on the
 * buttons, and components of this manual as Cards.
 *
 * Here stands only their HTML, as the page prints it. What moves them is the script that the page prints for websites
 * without Vue, which the page itself runs (../run-page-scripts.ts): so people try out exactly what they can copy.
 */
import { withBase } from 'vitepress'
import { useId } from 'vue'
import { data } from '../../pictures.data'
import { TALK } from '../talk'

const { show } = defineProps<{ show: 'pictures' | 'slides' | 'cards' }>()

/** Drawings with calm edges, so that the arrows cover nothing that matters. */
const DRAWINGS = ['round-table', 'calendar', 'my-topic', 'standard', 'law'].map((name) =>
  data.find((picture) => picture.name === name)!,
)

/** Components that people often weigh against a Carousel, each with what it is in one sentence. */
const COMPONENTS = [
  {
    name: 'Card',
    path: '/komponenten/card',
    text: 'Eine Fläche mit Titel und kurzem Text, die oft zu einer Seite führt.',
  },
  {
    name: 'Tabs',
    path: '/komponenten/tabs',
    text: 'Zeigen einen von zwei bis vier Abschnitten, jeder mit einem Namen.',
  },
  {
    name: 'Accordion',
    path: '/komponenten/accordion',
    text: 'Mehrere Titel untereinander. Jeder klappt seinen Bereich auf.',
  },
  {
    name: 'Pagination',
    path: '/komponenten/pagination',
    text: 'Führt Seite für Seite durch eine lange Liste, etwa mit Terminen.',
  },
  {
    name: 'Disclosure',
    path: '/komponenten/disclosure',
    text: 'Klappt eine Erklärung auf, die nur manche Menschen brauchen.',
  },
]

/** The word for one of its contents, the names of its buttons and how many there are. */
const { item, back, forward, count } = {
  pictures: {
    item: 'Zeichnung',
    back: 'Vorige Zeichnung',
    forward: 'Nächste Zeichnung',
    count: DRAWINGS.length,
  },
  slides: {
    item: 'Folie',
    back: 'Vorige Folie',
    forward: 'Nächste Folie',
    count: TALK.length,
  },
  cards: {
    item: 'Komponente',
    back: 'Vorige Komponente',
    forward: 'Nächste Komponente',
    count: COMPONENTS.length,
  },
}[show]

const id = useId()
</script>

<template>
  <div class="stack">
    <p v-if="show === 'slides'">
      Das sind die Folien des Vortrags „Inklusion beginnt online“.<span class="example-on-screen">
        Alle Wörter darauf stehen unter den Bildern auch als Text.</span
      >
    </p>
    <div
      class="carousel"
      :class="{ 'carousel-with-words': show === 'slides' }"
      role="group"
      :aria-label="
        {
          pictures: 'Beispiel: Zeichnungen aus unserer Sammlung',
          slides: 'Beispiel: Folien des Vortrags „Inklusion beginnt online“',
          cards: 'Beispiel: Komponenten dieses Handbuchs',
        }[show]
      "
      :data-item-label="item"
    >
      <ul class="carousel-list" role="list" tabindex="0">
        <template v-if="show === 'pictures'">
          <li
            v-for="({ name, alt, image, width, height }, index) in DRAWINGS"
            :key="name"
            class="carousel-item"
          >
            <img
              :src="withBase(image)"
              :alt="alt"
              :width="width"
              :height="height"
              :loading="index > 1 ? 'lazy' : undefined"
            />
          </li>
        </template>
        <template v-else-if="show === 'slides'">
          <li v-for="({ name, alt }, index) in TALK" :key="name" class="carousel-item">
            <img
              :src="withBase(`/slides/${name}.png`)"
              :alt="alt"
              width="1280"
              height="720"
              :loading="index > 1 ? 'lazy' : undefined"
            />
          </li>
        </template>
        <template v-else>
          <li
            v-for="{ name, path, text } in COMPONENTS"
            :key="name"
            class="carousel-item card card-raised"
          >
            <h4 class="card-title">
              <a :href="withBase(path)" :lang="name === 'Tabs' ? undefined : 'en'">{{ name }}</a>
            </h4>
            <p>{{ text }}</p>
          </li>
        </template>
      </ul>
      <div class="carousel-controls">
        <template v-if="show === 'slides'">
          <div class="carousel-buttons">
            <button type="button" class="button-secondary button-backward">{{ back }}</button>
            <button type="button" class="button-secondary">{{ forward }}</button>
          </div>
          <p :id="id" class="carousel-count">{{ item }} 1 von {{ count }}</p>
        </template>
        <template v-else>
          <button type="button" class="button-secondary button-icon-only">
            <span class="icon icon-back" aria-hidden="true"></span>
            <span class="visually-hidden">{{ back }}</span>
          </button>
          <div class="carousel-dots" aria-hidden="true"></div>
          <button type="button" class="button-secondary button-icon-only">
            <span class="icon icon-forward" aria-hidden="true"></span>
            <span class="visually-hidden">{{ forward }}</span>
          </button>
        </template>
      </div>
      <p v-if="show !== 'slides'" :id="id" class="carousel-count visually-hidden">
        {{ item }} 1 von {{ count }}
      </p>
      <p class="visually-hidden" role="status"></p>
    </div>
    <ul v-if="show === 'cards'" class="link-list">
      <li><a :href="withBase('/komponenten/')">Alle Komponenten</a></li>
    </ul>
    <details v-if="show === 'slides'" class="disclosure example-on-screen">
      <summary class="disclosure-title">Text aller Folien</summary>
      <div class="disclosure-content">
        <ol class="demo-slide-texts">
          <li v-for="{ name, title, text } in TALK" :key="name">
            <strong>{{ title }}</strong><br />{{ text }}
          </li>
        </ol>
      </div>
    </details>
  </div>
</template>
