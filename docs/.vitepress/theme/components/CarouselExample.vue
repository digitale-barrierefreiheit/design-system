<script setup lang="ts">
/**
 * The three Carousels that people can use on the page of the component (docs/komponenten/carousel.md, D-107), built from
 * the library of Vue components (D-083): some of our drawings with arrows and dots, a whole talk with words on the
 * buttons, and components of this manual as Cards.
 */
import {
  DbfCard,
  DbfCarousel,
  DbfCarouselItem,
  DbfDisclosure,
  DbfLink,
  DbfLinkList,
} from '@digitale-barrierefreiheit/vue'
import { withBase } from 'vitepress'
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
</script>

<template>
  <DbfCarousel
    v-if="show === 'pictures'"
    label="Beispiel: Zeichnungen aus unserer Sammlung"
    item-label="Zeichnung"
    previous-label="Vorige Zeichnung"
    next-label="Nächste Zeichnung"
  >
    <DbfCarouselItem v-for="{ name, alt, image, width, height } in DRAWINGS" :key="name">
      <img :src="withBase(image)" :alt :width :height />
    </DbfCarouselItem>
  </DbfCarousel>
  <div v-else-if="show === 'slides'" class="stack">
    <p>
      Das sind die Folien des Vortrags „Inklusion beginnt online“.<span class="example-on-screen">
        Alle Wörter darauf stehen unter den Bildern auch als Text.</span
      >
    </p>
    <DbfCarousel
      label="Beispiel: Folien des Vortrags „Inklusion beginnt online“"
      item-label="Folie"
      previous-label="Vorige Folie"
      next-label="Nächste Folie"
      words
    >
      <DbfCarouselItem v-for="{ name, alt } in TALK" :key="name">
        <img :src="withBase(`/slides/${name}.png`)" :alt width="1280" height="720" />
      </DbfCarouselItem>
    </DbfCarousel>
    <DbfDisclosure title="Text aller Folien" class="example-on-screen">
      <ol class="demo-slide-texts">
        <li v-for="{ name, title, text } in TALK" :key="name">
          <strong>{{ title }}</strong><br />{{ text }}
        </li>
      </ol>
    </DbfDisclosure>
  </div>
  <div v-else class="stack">
    <DbfCarousel
      label="Beispiel: Komponenten dieses Handbuchs"
      item-label="Komponente"
      previous-label="Vorige Komponente"
      next-label="Nächste Komponente"
    >
      <DbfCard
        v-for="{ name, path, text } in COMPONENTS"
        :key="name"
        :heading-level="4"
        :to="withBase(path)"
      >
        <template #title>
          <span :lang="name === 'Tabs' ? undefined : 'en'">{{ name }}</span>
        </template>
        {{ text }}
      </DbfCard>
    </DbfCarousel>
    <DbfLinkList>
      <li><DbfLink :to="withBase('/komponenten/')">Alle Komponenten</DbfLink></li>
    </DbfLinkList>
  </div>
</template>
