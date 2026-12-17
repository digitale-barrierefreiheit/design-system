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
| `color.tokens.json` | Markenfarben, Farbskalen von 50 bis 950 für Blau und Grau, Statusfarben, Diagrammfarben |
| `typography.tokens.json` | Schriftfamilien, Schriftstärken, Schriftgrößen, Zeilenabstände |
| `space.tokens.json` | Abstände auf einem 4-px-Raster, Seitenränder, Mindestgrößen für Bedienelemente |
| `shape.tokens.json` | Ecken, Linienstärken, Fokusrahmen |
| `motion.tokens.json` | Dauer und Kurven von Bewegungen |

Ein Grundwert sieht so aus:

```json
"brand": {
  "blue": {
    "$value": "#1d71b8",
    "$description": "Logo blue (blue-600). Surfaces with white text (5.1:1), large type, icons. Never small text on light backgrounds."
  }
}
```

Grundwerte verwendest du in Produkten nicht direkt. Sie sind der Vorrat, aus dem die Rollen schöpfen.

### Farbrollen (semantic)

Im Ordner `tokens/semantic/` stehen die Farbrollen, eine Datei pro Modus: `light.tokens.json` für den hellen Modus, `dark.tokens.json` für den dunklen und `print.tokens.json` für den Druck. Jede Rolle verweist mit geschweiften Klammern auf einen Grundwert:

```json
"link": { "$value": "{color.blue.700}" }
```

Im dunklen Modus verweist dieselbe Rolle auf `{color.blue.300}`, im Druck auf Anthrazit. Die Rollen sind die eigentliche Schnittstelle: Text, Fläche, Link, Rahmen, Aktion, Fokus und die Statusfarben für Fehler, Warnung, Erfolg und Hinweis.

<ul class="swatches"><li class="swatch"><div class="swatch-color" style="background: var(--dbf-color-role-action)"></div><div class="swatch-text"><p><strong>Aktion</strong></p><p><code>--dbf-color-role-action</code></p><p>Hell: <code>blue-700</code> · dunkel: <code>blue-300</code></p></div></li><li class="swatch"><div class="swatch-color" style="background: var(--dbf-color-role-surface-calm)"></div><div class="swatch-text"><p><strong>Ruhiges Band</strong></p><p><code>--dbf-color-role-surface-calm</code></p><p>Hell: <code>blue-75</code> · dunkel: <code>neutral-900</code></p></div></li><li class="swatch"><div class="swatch-color" style="background: var(--dbf-color-role-surface-emphasis)"></div><div class="swatch-text"><p><strong>Betontes Band</strong></p><p><code>--dbf-color-role-surface-emphasis</code></p><p>Hell: <code>blue-800</code> · dunkel: <code>blue-900</code></p></div></li></ul>

Diese Felder zeigen die Rollen im aktuellen Modus deines Geräts. Stellst du dein Gerät auf den dunklen Modus um, ändern sich die Farben.

## Der Generator

Das Skript `scripts/build-tokens.mjs` liest alle Dateien in `tokens/`, löst die Verweise auf und schreibt die Tokens für jede Plattform in eine eigene Datei. Die erzeugten Dateien tragen oben den Hinweis „do not edit“. Wer sie von Hand ändert, verliert die Änderung beim nächsten Lauf.

| Ausgabe | Für wen |
| --- | --- |
| `packages/tokens/css/tokens.css` | Alle Websites: CSS-Variablen `--dbf-…` |
| `packages/css/theme.css` | Tailwind CSS: macht die Variablen als Utilities verfügbar |
| `packages/tokens/compose/DbfTokens.kt` | Android-Apps mit Jetpack Compose |
| `packages/tokens/swift/DbfTokens.swift` | iOS-Apps mit SwiftUI |
| `packages/tokens/json/tokens.json` | Andere Werkzeuge: Figma, Office-Vorlagen, Tests |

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

@media screen and (prefers-color-scheme: dark) {
  :root {
    --dbf-color-role-link: var(--dbf-color-blue-300);
  }
}

@media print {
  :root {
    --dbf-color-role-link: var(--dbf-color-brand-anthracite);
  }
}
```

Der dunkle Modus gilt nur für Bildschirme. Ein Ausdruck ist deshalb immer hell, auch wenn das Gerät gerade dunkel eingestellt ist.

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
        public static let brandBlue = Color(.sRGB, red: 0.1137, green: 0.4431, blue: 0.7216)
    }
    public enum LightRoles {
        public static let action = Color(.sRGB, red: 0.0667, green: 0.3333, blue: 0.5569)
    }
    public enum Sizes {
        public static let focusOutline: CGFloat = 3
    }
}
```

### JSON für andere Werkzeuge

`tokens.json` enthält alle Grundwerte und die Rollen der drei Modi als flache Liste mit Punkt-Namen. Daraus lassen sich Farbfelder für Figma oder Office-Designs anlegen, und Tests lesen die Werte von hier.

```json
{
  "primitive": { "color.brand.blue": "#1d71b8", "…": "…" },
  "roles": {
    "light": { "color.role.background": "#ffffff", "color.role.surface-emphasis": "#0d3f6b" },
    "dark": { "…": "…" },
    "print": { "…": "…" }
  }
}
```

## Flächen setzen Rollen neu

Eine Fläche mit eigener Hintergrundfarbe bestimmt die Farbrollen für alles, was auf ihr steht. Das betonte Band `.band-emphasis` ist marineblau. Es setzt deshalb die Rolle für Text auf Weiß, die Rolle für Aktionen auf ein helles Blau und die Rolle für Schrift auf Aktionen auf Neutral 950:

```css
.band-emphasis {
  --dbf-color-role-background: var(--dbf-color-role-surface-emphasis);
  --dbf-color-role-text: var(--dbf-color-role-emphasis-text);
  --dbf-color-role-action: var(--dbf-color-role-emphasis-action);
  --dbf-color-role-on-action: var(--dbf-color-role-emphasis-on-action);
}
```

Ein Button, ein Link oder eine Überschrift im Band muss davon nichts wissen. Jedes Element fragt nur nach seiner Rolle und bekommt die passende Farbe. Deshalb gilt: Komponenten verwenden immer Rollen, nie Grundwerte. Sonst steht eines Tages blaue Schrift auf blauem Grund. Mehr dazu auf der Seite [Bausteine für Seiten](/digital/bausteine).

## Ein Token ändern

1. Ändere den Wert in der JSON-Datei unter `tokens/`. Ein neuer Grundwert gehört nach `tokens/primitive/`, eine neue Rolle in alle drei Dateien unter `tokens/semantic/`.
2. Schreib in `$description` auf Englisch, wofür der Wert da ist und wofür nicht.
3. Erzeuge die Ausgaben neu mit `npm run tokens:build`. Der Befehl kopiert auch die Logos und Motive für das Handbuch.
4. Führe die Tests aus. Die Kontrasttests rechnen für jede Paarung aus Schrift und Fläche das Kontrastverhältnis nach WCAG aus – im hellen und dunklen Modus und im Druck. Fließtext braucht 7&#8239;:&#8239;1, große Schrift 4,5&#8239;:&#8239;1, Rahmen, Symbole und der Fokusrahmen 3&#8239;:&#8239;1.
5. Sieh dir die Änderung im Handbuch an, im hellen und dunklen Modus und in der Druckansicht.

Ändert sich ein Markenwert, etwa eine Farbe des Logos, entscheidet darüber der Verein. Schreib einen Vorschlag in `DECISIONS.md` und warte auf die Entscheidung.

## Quellen

- W3C Design Tokens Community Group (2025): Design Tokens Format Module 2025.10. [w3.org: Design Tokens Format Module 2025.10](https://www.w3.org/community/reports/design-tokens/CG-FINAL-format-20251028/)
- W3C Design Tokens Community Group (2025): Design tokens specification reaches first stable version. [w3.org: Design tokens specification reaches first stable version](https://www.w3.org/community/design-tokens/2025/10/28/design-tokens-specification-reaches-first-stable-version/)
- Tailwind Labs (2026): Theme variables – `@theme` und `inline`. [tailwindcss.com: Theme variables](https://tailwindcss.com/docs/theme)
- W3C (2023): WCAG 2.2, Erfolgskriterien 1.4.6 Kontrast (erweitert), 1.4.11 Nicht-Text-Kontrast und 2.4.13 Fokus-Darstellung. [w3.org: WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- Google (2026): Compose Material 3 – Release Notes. [developer.android.com: Compose Material 3 releases](https://developer.android.com/jetpack/androidx/releases/compose-material3)
