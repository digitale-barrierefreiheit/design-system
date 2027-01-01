<script setup lang="ts">
/**
 * Pictures of the design system, each with its name, what it is for, its files, its alternative text and what else it
 * shows (D-102). The page „Bilder“ shows them. They come from pictures/pictures.json, so a new entry there joins the
 * page by itself.
 *
 * The picture stands above its name, but comes after it in the HTML: whoever goes from heading to heading with a
 * screen reader hears the name first and then the picture that belongs to it. A link to a picture leads to the whole
 * entry, because the picture would stay above the window otherwise. The alternative text also stands there for
 * everybody, in a line of its own, so that people can take it along with the file.
 */
import { withBase } from 'vitepress'
import { data } from '../../pictures.data'

const { group } = defineProps<{
  /** Which drawings it shows, such as `association`; without it, the pictures that look like photos. */
  group?: string
}>()
const pictures = data.filter((picture) => picture.group === group)
</script>

<template>
  <ul class="picture-list" role="list">
    <li
      v-for="{
        name,
        title,
        alt,
        shows,
        for: use,
        opening,
        compared,
        checked,
        image,
        width,
        height,
        files,
      } in pictures"
      :id="name"
      :key="name"
    >
      <component :is="group ? 'h4' : 'h3'" class="picture-title">{{ title }}</component>
      <figure>
        <img :src="withBase(image)" :alt="alt" :width="width" :height="height" />
        <figcaption v-if="!group">KI-generiertes Bild</figcaption>
      </figure>
      <p>Passt zu Texten über {{ use }}.</p>
      <ul class="link-list" role="list">
        <li v-for="{ path, format, size } in files" :key="path">
          <a class="file-link" :href="withBase(path)"
            >{{ title }} <span class="file-link-details">({{ format }}, {{ size }})</span></a
          >
        </li>
      </ul>
      <dl class="picture-words">
        <div>
          <dt>Alternativtext</dt>
          <dd>{{ alt }}</dd>
        </div>
        <div v-if="shows">
          <dt>Außerdem zu sehen</dt>
          <dd>{{ shows }}</dd>
        </div>
        <div v-if="group">
          <dt>Landingpage</dt>
          <dd v-if="!opening">Für den Anfang einer Landingpage ist diese Zeichnung zu breit.</dd>
          <dd v-else>
            <template v-if="opening.position"
              >Ausschnitt <code>object-position: {{ opening.position }}</code></template
            ><template v-if="opening.position && opening.ground">, </template
            ><template v-if="opening.ground"
              >Hintergrund <code>--dbf-color-{{ opening.ground }}</code></template
            >
          </dd>
        </div>
        <div v-if="compared">
          <dt>Prüfung</dt>
          <dd>
            Mit echten Fotos verglichen haben wir {{ compared }}. Menschen mit eigener Erfahrung
            haben das Bild {{ checked ? 'geprüft' : 'noch nicht geprüft' }}.
          </dd>
        </div>
      </dl>
    </li>
  </ul>
</template>
