---
title: Design-Tokens
description: Wo die Werte für Farben, Schriften, Abstände und Bewegung gespeichert sind, wie sie für Web, Android und iOS übersetzt werden und wie du einen Wert änderst.
---

# Design-Tokens

<p class="lead">Design-Tokens sind die gespeicherten Entscheidungen des Design-Systems: jede Farbe, jede Schriftgröße, jeder Abstand mit einem Namen. Website, Android-App und iOS-App lesen dieselben Werte aus einer Quelle.</p>

## Was ein Token ist

Ein Token ist ein Name mit einem Wert. `color.brand.blue` hat den Wert `#1d71b8`, `space.4` den Wert 1&#8239;rem. Wer gestaltet oder programmiert, verwendet den Namen, nie den Wert selbst.

Das hat zwei Gründe. Erstens bleibt das Design-System an allen Orten gleich: Ändert sich ein Wert, ändert er sich überall. Zweitens trägt der Name die Absicht. `color.role.link` sagt, wofür eine Farbe da ist – und dass sie im dunklen Modus anders aussehen darf.

## Die Quelle: `tokens/`

Alle Tokens stehen in JSON-Dateien im Ordner `tokens/` des Repositorys. Das Format folgt der Spezifikation der W3C Design Tokens Community Group (DTCG) in der stabilen Fassung 2025.10. Ein Token ist dort ein Objekt mit `$value`; `$type` und `$description` sind optional.

Die Tokens sind in zwei Stufen geordnet.

### Grundwerte (primitive)

Im Ordner `tokens/primitive/` stehen die Grundwerte, nach Art getrennt:

| Datei | Inhalt |
| --- | --- |
| `color.tokens.json` | Markenfarben, Farbskalen für Blau (50 bis 950) und Neutral (0 bis 950), zehn dunkle, leicht getönte Grautöne für Notices im dunklen Modus (fünf davon für mehr Kontrast), gedämpftes Blau für besuchte Links, Gelb 700 und 800 für die Markierung, Statusfarben, vier Farbtöne für Codebeispiele, Diagrammfarben, die Deckkraft der Tönung unter dem Mauszeiger |
| `typography.tokens.json` | Schriftfamilien, Schriftstärken, Schriftgrößen, Zeilenabstände |
| `space.tokens.json` | Abstände auf einem 4-px-Raster, Seitenränder, Breiten, bei denen Komponenten ihr Layout ändern, die Größe von Checkbox, Radio Button und Switch, Mindestgrößen für Bedienelemente |
| `shape.tokens.json` | Ecken, Linienstärken, Fokusrahmen, Unterstreichung von Links, Schatten von Cards und Popovern |
| `motion.tokens.json` | Dauer und Kurven von Bewegungen |
| `icon.tokens.json` | Größe der [Symbole](/marke/symbole) im Verhältnis zur Schrift daneben |

Ein Grundwert sieht so aus:

```json
{
  "brand": {
    "blue": {
      "$value": "#1d71b8",
      "$description": "Logo blue (blue-600). Surfaces with white text (5.1:1), large type, icons. Never small text on light backgrounds."
    }
  }
}
```

Grundwerte verwendest du in Produkten nicht direkt. Sie sind der Vorrat, aus dem die Rollen schöpfen.

### Farbrollen (semantic)

Im Ordner `tokens/semantic/` stehen die Farbrollen, eine Datei pro Modus: `light.tokens.json` für den hellen Modus, `dark.tokens.json` für den dunklen und `print.tokens.json` für den Druck. Jede Rolle verweist mit geschweiften Klammern auf einen Grundwert:

```json
{
  "link": { "$value": "{color.blue.700}" }
}
```

Im dunklen Modus verweist dieselbe Rolle auf `{color.blue.300}`, im Druck auf Anthrazit. Die Rollen sind die eigentliche Schnittstelle: Text, Fläche, Link, Rahmen, Aktion, Fokus, Code und die Statusfarben für Fehler, Warnung, Hinweis, Erfolg und „Wichtig“.

Zwei weitere Dateien gelten für Menschen, die mehr Kontrast eingestellt haben: `light-more-contrast.tokens.json` und `dark-more-contrast.tokens.json`. Diese Dateien enthalten nur die Rollen, die dann eine andere Farbe bekommen (siehe [Mehr Kontrast](#mehr-kontrast)).

<ul class="swatches"><li class="swatch"><div class="swatch-color" style="background: var(--dbf-color-role-action)"></div><div class="swatch-text"><p><strong>Aktion</strong></p><p><code class="token-name"><span>--dbf-color-role-</span><span>action</span></code></p><p>Hell: <code>blue-700</code></p><p>Dunkel: <code>blue-300</code></p></div></li><li class="swatch"><div class="swatch-color" style="background: var(--dbf-color-role-surface-calm)"></div><div class="swatch-text"><p><strong>Ruhiges Band</strong></p><p><code class="token-name"><span>--dbf-color-role-</span><span>surface-calm</span></code></p><p>Hell: <code>blue-75</code></p><p>Dunkel: <code>neutral-900</code></p></div></li><li class="swatch"><div class="swatch-color" style="background: var(--dbf-color-role-surface-emphasis)"></div><div class="swatch-text"><p><strong>Betontes Band</strong></p><p><code class="token-name"><span>--dbf-color-role-</span><span>surface-emphasis</span></code></p><p>Hell: <code>blue-800</code></p><p>Dunkel: <code>blue-900</code></p></div></li></ul>

Diese Felder zeigen die Rollen im Modus, in dem du diese Seite gerade siehst. Wählst du oben auf der Seite einen anderen Modus (Entscheidung D&#8209;064), ändern sich auch die Farben der Felder. Ohne JavaScript folgen sie der Einstellung deines Geräts. Hast du auf deinem Gerät mehr Kontrast eingestellt, zeigen „Aktion“ und „Betontes Band“ andere Farben als die, die hier stehen. Bei „Betontes Band“ gilt das nur im hellen Modus. Auf Papier sind alle drei Felder weiß.

## Der Generator

Das Skript `scripts/build-tokens.mjs` liest alle Dateien in `tokens/`, löst die Verweise auf und schreibt die Tokens für jede Plattform in eine eigene Datei. Die erzeugten Dateien tragen oben den Vermerk „<span lang="en">do not edit</span>“. Wer sie von Hand ändert, verliert die Änderung beim nächsten Lauf.

| Ausgabe | Für wen |
| --- | --- |
| `packages/tokens/css/tokens.css` | Websites ohne unser CSS-Paket: CSS-Variablen `--dbf-…` |
| `packages/css/tokens.css` | Websites mit unserem CSS-Paket: dieselben CSS-Variablen. Das Paket enthält sie schon. |
| `packages/css/theme.css` | Tailwind CSS: macht die Variablen als Utilities verfügbar |
| `packages/tokens/compose/DbfTokens.kt` | Android-Apps mit Jetpack Compose. Unsere [Bibliothek für Android](/digital/android) enthält die Werte schon. |
| `packages/tokens/swift/DbfTokens.swift` | iOS-Apps mit SwiftUI |
| `packages/tokens/json/tokens.json` | Andere Werkzeuge: Figma, Office-Vorlagen, Tests |

Die Tokens und alles, was der Generator daraus erzeugt, stehen unter der <span lang="en">MIT-</span>Lizenz, einer kurzen, weit verbreiteten Lizenz für Software. Du darfst sie auch für eigene Projekte verwenden. Was dabei gilt, steht unter [Lizenzen](/lizenzen).

### CSS-Variablen

Jedes Token wird zu einer CSS-Variable mit dem Präfix `--dbf-` und dem Pfad des Tokens, getrennt durch Bindestriche. Aus `color.role.link` wird `--dbf-color-role-link`. Verweise bleiben Verweise:

```css
:root {
  --dbf-color-brand-blue: #1d71b8;
  --dbf-color-blue-700: #11558e;
  --dbf-text-size-body: 1.125rem;
  --dbf-focus-outline: 3px;
  --dbf-color-role-link: var(--dbf-color-blue-700);
}

@media screen and (forced-colors: none)
  and (prefers-color-scheme: dark) {
  :root:where(:not([data-dbf-color-scheme='light'])) {
    --dbf-color-role-link: var(--dbf-color-blue-300);
  }
}

@media screen and (forced-colors: none) {
  :root:where([data-dbf-color-scheme='dark']) {
    --dbf-color-role-link: var(--dbf-color-blue-300);
  }
}

@media screen and (forced-colors: active)
  and (prefers-color-scheme: dark) {
  :root {
    --dbf-color-role-link: var(--dbf-color-blue-300);
  }
}

@media print {
  :root {
    --dbf-color-role-link:
      var(--dbf-color-brand-anthracite);
  }
}
```

Der dunkle Modus gilt nur für Bildschirme. Ein Ausdruck ist deshalb immer hell, auch wenn das Gerät oder die Seite gerade dunkel eingestellt ist.

Ein Umschalter auf deiner Website kann das Attribut `data-dbf-color-scheme` am Element `html` setzen (Entscheidung D&#8209;064). Mit `light` oder `dark` gilt dann dieser Modus statt der Einstellung des Geräts (siehe [Umschalter für den hellen und dunklen Modus](/marke/farben#schalter-fur-den-hellen-und-dunklen-modus)). Ersetzt ein [Kontrastmodus](/marke/farben#erzwungene-farben-und-hoher-kontrast) die Farben, etwa ein Kontrastdesign von Windows, entscheidet er allein zwischen hell und dunkel.

### Tailwind-Theme

`theme.css` übersetzt die Variablen in das Theme von Tailwind CSS. Die Utilities heißen dann wie die Rollen: `bg-action`, `text-link`, `border-border-control`. Weil die Werte Variablen bleiben (`@theme inline`), folgt jede Klasse dem Modus und der Fläche, auf der sie steht.

```css
@theme inline {
  --color-*: initial;
  --color-text: var(--dbf-color-role-text);
  --color-link: var(--dbf-color-role-link);
  --color-action: var(--dbf-color-role-action);
  --text-body: var(--dbf-text-size-body);
  --radius-stripe: var(--dbf-radius-stripe);
}
```

Die Standardfarben von Tailwind sind abgeschaltet (`initial`). Wer `bg-indigo-500` schreibt, bekommt nichts. So gelangt keine fremde Farbe aus Versehen in ein Produkt.

### Jetpack Compose

Für Android entsteht ein Kotlin-Objekt. Farben sind `Color`-Werte, Abstände `dp`, Schriftgrößen `sp` – damit sie mit der Schriftgröße des Systems wachsen.

```kotlin
object DbfTokens {
    object Colors {
        val brandBlue = Color(0xFF1D71B8)
        val blue700 = Color(0xFF11558E)
    }
    object LightRoles {
        val action = Color(0xFF11558E)
        val onAction = Color(0xFFFFFFFF)
    }
    object Sizes {
        val targetAndroid = 48.dp
        val textSizeBody = 18.sp
    }
}
```

### SwiftUI

Für iOS entsteht ein Swift-Enum mit `Color`-Werten und Größen in Punkt. Schriftgrößen sind Grundgrößen, die mit Dynamic Type skaliert werden.

```swift
public enum DbfTokens {
    public enum Colors {
        public static let brandBlue = Color(
            .sRGB,
            red: 0.1137,
            green: 0.4431,
            blue: 0.7216
        )
    }
    public enum LightRoles {
        public static let action = Color(
            .sRGB,
            red: 0.0667,
            green: 0.3333,
            blue: 0.5569
        )
    }
    public enum Sizes {
        public static let focusOutline: CGFloat = 3
    }
}
```

### Mehr Kontrast

Viele Rollen haben eine zweite Farbe für Menschen, die auf ihrem Gerät oder in einer App mehr Kontrast eingestellt haben (Entscheidung D&#8209;088). Welche Rollen das sind, steht unter [Farben mit mehr Kontrast](/marke/farben#mehr-kontrast).

Auf Websites musst du nichts tun, wenn du die Farbrollen nutzt. `tokens.css` setzt sie neu, sobald auf dem Gerät mehr Kontrast eingestellt ist:

```css
@media screen and (forced-colors: none)
  and (prefers-contrast: more) {
  :root {
    --dbf-color-role-link: var(--dbf-color-blue-800);
  }
}
```

Für den dunklen Modus enthält `tokens.css` weitere Regeln. Sie machen die Farben heller, nur die Flächen der Notices werden dunkler.

Eine eigene Regel schreibst du nur, wenn sich mehr ändern soll als eine Farbe, etwa die Breite einer Linie. Dafür gibt es im CSS-Paket die Variante `more-contrast:`. Sie wirkt auch auf Papier. Eine Regel, die nur am Bildschirm gelten soll, schreibst du deshalb in `@media screen`. Auch in den meisten Kontrastmodi von Windows wirkt die Variante.

Die Dateien für Apps enthalten vier vollständige Sätze von Rollen: `LightRoles` und `DarkRoles` mit den üblichen Farben, `LightRolesMoreContrast` und `DarkRolesMoreContrast` mit mehr Kontrast. Deine App wählt den Satz nach dem Modus und nach der Einstellung des Geräts (Vorschlag D&#8209;088). Kann man mehr Kontrast auch in der App einschalten, genügt eines von beiden: die Einstellung des Geräts oder die Wahl in der App (Vorschlag D&#8209;088). In Compose fragst du beides so ab:

```kotlin
val moreContrast = chosenInApp ||
    Build.VERSION.SDK_INT >= 34 &&
    uiModeManager.contrast > 0f
val link =
    if (moreContrast) DbfTokens.LightRolesMoreContrast.link
    else DbfTokens.LightRoles.link
```

In SwiftUI liest du die Einstellung des Geräts aus der Umgebung (`@Environment`):

```swift
@Environment(\.colorSchemeContrast) private var contrast

var link: Color {
    chosenInApp || contrast == .increased
        ? DbfTokens.LightRolesMoreContrast.link
        : DbfTokens.LightRoles.link
}
```

Die Seiten der Komponenten nennen oft nur `LightRoles` und `DarkRoles`. Mit mehr Kontrast kommen dieselben Rollen aus `LightRolesMoreContrast` und `DarkRolesMoreContrast` (Vorschlag D&#8209;088).

Android hat außerdem eine Einstellung für Text mit hohem Kontrast. Ist sie eingeschaltet, gibt Android der Schrift von sich aus mehr Kontrast. Abfragen musst du diese Einstellung nur, wenn deine App ihre Schrift selbst zeichnet (Google 2026).

### JSON für andere Werkzeuge

`tokens.json` enthält alle Grundwerte und die Rollen der drei Modi als flache Liste mit Punkt-Namen. Auch die Rollen für mehr Kontrast stehen dort. Daraus lassen sich Farbfelder für Figma oder Office-Designs anlegen, und Tests lesen die Werte von hier.

```json
{
  "primitive": { "color.brand.blue": "#1d71b8", "…": "…" },
  "roles": {
    "light": {
      "color.role.background": "#ffffff",
      "color.role.surface-emphasis": "#0d3f6b"
    },
    "dark": { "…": "…" },
    "print": { "…": "…" },
    "light-more-contrast": { "…": "…" },
    "dark-more-contrast": { "…": "…" }
  }
}
```

## Flächen setzen Rollen neu

Eine Fläche mit eigener Hintergrundfarbe bestimmt die Farbrollen für alles, was auf ihr steht. Das betonte Band `.band-emphasis` ist im hellen Modus Marineblau, im dunklen Modus Blau 900. Es setzt die Rollen deshalb neu, unter anderem so: `text` verweist auf Weiß, `action` auf ein helles Blau und `on-action` auf Neutral 950. Alle Rollen, die das Band ändert, stehen gesammelt in der <span lang="en">Utility-</span>Klasse `roles-emphasis`. Sie gehört nicht ins Markup: Das Band bindet sie mit `@apply` ein:

```css
/* packages/css/reference.css, Auszug */
@utility roles-emphasis {
  --dbf-color-role-background:
    var(--dbf-color-role-surface-emphasis);
  --dbf-color-role-text:
    var(--dbf-color-role-emphasis-text);
  --dbf-color-role-action:
    var(--dbf-color-role-emphasis-action);
  --dbf-color-role-on-action:
    var(--dbf-color-role-emphasis-on-action);
  /* … dazu Überschrift, Nebentext,
     Links, auch unter dem Mauszeiger und besucht,
     die Farbe von Aktionen unter dem Mauszeiger,
     den Fokus eines Links im Text,
     Linien, Rahmen, Ornamente, Markierung,
     den Schatten und alles,
     was nicht verfügbar ist */
}

/* packages/css/bricks/layout.css, Auszug */
.band-emphasis {
  @apply roles-emphasis bg-surface-emphasis;
}
```

Ebenso setzt das ruhige Band seine Rollen mit `roles-calm`. Jede [Notice](/komponenten/notice) setzt ihre Rollen mit der <span lang="en">Utility-</span>Klasse ihrer Art, etwa `roles-notice-error`. Das gilt auch für die Notice „Wichtig“ (Entscheidung D&#8209;040). Die [schlichte Card](/komponenten/card#karten-mit-schatten) setzt mit `roles-raised` nur ihre Fläche neu: Im dunklen Modus ist sie eine Stufe heller als die Seite (Entscheidung D&#8209;072).

Ein Button, ein Link oder eine Überschrift im Band muss davon nichts wissen. Jedes Element fragt nur nach seiner Rolle und bekommt die passende Farbe. Deshalb gilt: Komponenten verwenden immer Rollen, nie Grundwerte. Sonst steht eines Tages blaue Schrift auf blauem Grund. Mehr dazu auf der Seite [Bausteine für Seiten](/digital/bausteine).

## Ein Token ändern

1. Ändere den Wert in der JSON-Datei unter `tokens/`. Ein neuer Grundwert gehört nach `tokens/primitive/`, eine neue Rolle in die drei Dateien für hell, dunkel und Druck unter `tokens/semantic/`. Soll die Rolle eine andere Farbe haben, wenn mehr Kontrast eingestellt ist, trägst du diese Farbe in `light-more-contrast.tokens.json`, in `dark-more-contrast.tokens.json` oder in beide ein.
2. Schreib in `$description` auf Englisch, wofür der Wert da ist und wofür nicht.
3. Gilt ein Wert nur für Websites, schreib unter `$extensions` dazu: `"org.digitale-barrierefreiheit": { "platforms": ["web"] }`. Dann fehlt er in den Dateien für Compose und SwiftUI. So ist es beim Abstand des Fokusrahmens im Kontrastmodus (`focus.gap`, Entscheidung D&#8209;067), denn Apps kennen keinen Kontrastmodus, der Farben ersetzt. Auch der Fokusrahmen um einen Link im Text gilt nur für Websites (`focus.text*`, Entscheidung D&#8209;077): Compose zeichnet keine Linie um ein Stück Text. Ebenso ist es bei der Unterstreichung von Links (`link.underline*`): Apps zeichnen die Unterstreichung ihres Systems.
4. Erzeuge die Ausgaben neu mit `npm run tokens:build`. Der Befehl kopiert auch die Logos und Motive für das Handbuch.
5. Führe die Tests aus. Die Kontrasttests rechnen für jede Paarung aus Schrift und Fläche das Kontrastverhältnis nach WCAG aus – im hellen und dunklen Modus und im Druck. Fließtext braucht 7&#8239;:&#8239;1, große Schrift 4,5&#8239;:&#8239;1, Rahmen, Symbole und der Fokusrahmen 3&#8239;:&#8239;1. Mit mehr Kontrast sind es 13&#8239;:&#8239;1 für Fließtext, 9&#8239;:&#8239;1 für andere Schrift und 4,5&#8239;:&#8239;1 für Linien, Rahmen und Symbole (Vorschlag D&#8209;088). Weniger genügt dann nur für Schrift auf der Markierung (7&#8239;:&#8239;1) und für alles, was nicht verfügbar ist (Vorschlag D&#8209;088).
6. Sieh dir die Änderung im Handbuch an, im hellen und dunklen Modus, auch mit mehr Kontrast, und in der Druckansicht.

Ändert sich ein Markenwert, etwa eine Farbe des Logos, entscheidet darüber der Verein. Schreib einen Vorschlag in `DECISIONS.md` und warte auf die Entscheidung.

## Quellen

- W3C <span lang="en">Design Tokens Community Group</span> (2025): [Design Tokens Format Module 2025.10](https://www.w3.org/community/reports/design-tokens/CG-FINAL-format-20251028/){lang=en}.
- W3C <span lang="en">Design Tokens Community Group</span> (2025): [Design tokens specification reaches first stable version](https://www.w3.org/community/design-tokens/2025/10/28/design-tokens-specification-reaches-first-stable-version/){lang=en}.
- Tailwind Labs (2026): [Theme variables](https://tailwindcss.com/docs/theme){lang=en} – `@theme` und `inline`.
- W3C (2023): [WCAG 2.2](https://www.w3.org/TR/WCAG22/), Erfolgskriterien 1.4.6, 1.4.11 und 2.4.13.
- Google (2026): [Compose Material 3 – Release Notes](https://developer.android.com/jetpack/androidx/releases/compose-material3){lang=en}.
- Google (2026): [AccessibilityManager](https://developer.android.com/reference/android/view/accessibility/AccessibilityManager){lang=en}. <span lang="en">Android Developers</span>, `isHighContrastTextEnabled()` – wann eine App diese Einstellung abfragen muss.
