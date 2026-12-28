# How our computer voices speak

The rules by which two computer voices speak the announcements and texts of [Digitale Barrierefreiheit e.V.](https://digitale-barrierefreiheit.org/): which voices, how fast, how long the pauses are, and how a written German text becomes one that they read correctly. The page [Gesprochene Texte](https://design.digitale-barrierefreiheit.org/marke/gesprochene-texte) of the manual explains them in German and lets you listen.

| File                       | What it holds                                                                                                                                                                                    |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [`voice.json`](voice.json) | The two voices of [Azure AI Speech](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/text-to-speech), their speed, the pauses in milliseconds and words that they read wrongly |
| [`spoken.mjs`](spoken.mjs) | Turns German text into SSML, the W3C's markup for speech. It calls no service and needs no other package                                                                                         |

## Use it

```js
import { say } from './spoken.mjs'

const ssml = say(
  [
    { kind: 'heading', text: 'Barriere melden' },
    { kind: 'paragraph', text: 'Du erreichst uns freitags von 12–16 Uhr.' },
    { kind: 'item', text: 'Telefon: 0911 4779424-0' },
  ],
  'woman', // or 'man'
)
```

Send the result to Azure AI Speech, for example with its [interface for the web](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/rest-text-to-speech). It takes a heading, a paragraph and an item of a list; a plain text is one paragraph. Two signs in a text ask for a longer pause:

| Sign | Pause       | Before                  | Example                                                                   |
| ---- | ----------- | ----------------------- | ------------------------------------------------------------------------- |
| `‖`  | 0.5 seconds | what somebody can do    | `Wenn du lieber Ruhe möchtest, ‖ drück die 1.`                            |
| `‖‖` | 3 seconds   | something to write down | `Nimm dir etwas zum Mitschreiben. ‖‖ Ich sage dir die Adresse zweimal: …` |

## Good to know

- **Record a page when you publish it,** not when somebody listens, and deliver the file from your own server. Then the key for Azure never reaches a browser, and Microsoft learns nothing about the people who listen.
- **Colons in gender forms** such as „Leser:innen“ have to be real characters, because both voices make a short pause there. On our websites CSS draws them: put a colon in the place of every `<span class="gender-colon"></span>` first.
- **Pauses are those that people hear.** Each voice adds something to every pause by itself; `adds` says how much, and `say` asks for that much less. After a colon a voice makes no pause of its own, so `say` asks for the whole one there. Measure both anew before you take another voice.
- **A person listens to every recording** before others do. The list of words holds what we have found so far. If a voice reads something else wrongly, please tell us: <verein@digitale-barrierefreiheit.org>.
- **Say that a computer speaks.** Microsoft [demands it](https://learn.microsoft.com/en-us/legal/ai-code-of-conduct) from everybody who uses its voices.

## Licence

MIT for both files. The voices belong to Microsoft, and [our recordings](../../sounds/README.md) are under no licence of this repository, as [`LICENSE`](../../LICENSE) says. No use may sound as if it came from the association or as if the association endorsed it.
