---
title: Android-Apps
description: Wie du unsere Bibliothek für Jetpack Compose in eine Android-App einbindest und mit ihr ganze Seiten baust.
outline: [2, 3]
---

# Android-Apps

<p class="lead">Unsere Bibliothek „InCL Android“ bringt die Komponenten dieses Handbuchs in Apps für Smartphones und Tablets mit Android. Hier steht, wie du die Bibliothek einbindest und mit ihr ganze Seiten baust.</p>

„InCL“ ist die Abkürzung für „<span lang="en">Inclusive Component Library</span>“, auf Deutsch „inklusive Komponentenbibliothek“. Die Bibliothek verwendet Jetpack Compose, die Technik von Google für die Oberflächen von Android-Apps. Was eine Komponente tut und wann du sie verwendest, steht auf ihrer eigenen Seite im Kapitel [Komponenten](/komponenten/).

Über die Regeln, die nur auf dieser Seite stehen, hat der Verein noch nicht entschieden. Sie tragen den Zusatz „(Vorschlag)“ und stehen gesammelt im Vorschlag D&#8209;086. Regeln aus anderen Kapiteln gelten hier so, wie sie dort stehen.

## Bibliothek einbinden

Die Bibliothek ist ein Paket für Gradle. Gradle ist das Programm, mit dem Android-Apps gebaut werden. Es lädt Pakete aus dem Internet und baut sie in deine App ein.

<p><strong>Noch nicht veröffentlicht.</strong> Der Name des Pakets und die Version in diesem Abschnitt gelten, sobald die erste Version der Bibliothek erscheint.</p>

Bis dahin baust du das Paket selbst. Die Anleitung dafür steht auf GitHub: [InCL Android selbst bauen (englisch)](https://github.com/digitale-barrierefreiheit/incl-android#until-the-first-release).

Trag das Paket in der Datei `build.gradle.kts` deiner App ein:

```kts
dependencies {
    implementation(
        "org.digitale-barrierefreiheit:incl-android:0.1.0"
    )
}
```

Deine App braucht dafür mindestens diese Versionen (Vorschlag):

| Was | Mindestens |
| --- | --- |
| Android auf dem Gerät (`minSdk`) | Android&nbsp;8, API-Level&nbsp;26 |
| Android, mit dem du die App baust (`compileSdk`) | API-Level&nbsp;37.1 |
| Android-Plugin für Gradle | 9.1 |
| Kotlin und der Compose-Compiler | 2.4, beide in derselben Version |

Farben, Symbole und [Design-Tokens](/digital/tokens) sind schon dabei, ebenso die Schrift Inter, Jetpack Compose und Material&nbsp;3. Design-Tokens sind die gespeicherten Werte für Farben, Größen und Abstände. Material&nbsp;3 ist die Sammlung von Komponenten, die Google für Android-Apps anbietet. Darauf bauen unsere Komponenten auf.

Brauchst du nur Farben, Größen und Symbole und keine Komponenten, etwa für ein Widget, reicht das Paket `incl-android-design`.

### Das Theme: `DbfTheme`

Ein Theme umschließt alles, was deine App zeigt. Es gibt allen Teilen darin Farben, Schrift und Formen. Unser Theme heißt `DbfTheme`. Du setzt es einmal, ganz außen:

```kotlin
setContent {
    DbfTheme {
        App()
    }
}
```

```kotlin
@Composable
fun DbfTheme(
    darkMode: Boolean = isSystemInDarkTheme(),
    moreContrast: Boolean = false,
    content: @Composable () -> Unit,
)
```

- Eine neue App legst du in Android Studio mit der Vorlage <span lang="en">Empty Activity</span> an. Sie bringt ein eigenes Theme mit. Ersetz es durch `DbfTheme`.
- Der helle und der dunkle Modus folgen der Einstellung des Geräts. Deine App bietet die Wahl außerdem selbst an (siehe [Hell oder dunkel wählen](#hell-oder-dunkel-wahlen)).
- Wer auf dem Gerät mehr Kontrast eingestellt hat, sieht von selbst die [Farben mit mehr Kontrast](/marke/farben#mehr-kontrast). Android nennt die Einstellung „Farbkontrast“. Sie hat drei Stufen, und unsere Farben ändern sich ab der mittleren (Vorschlag).
- Deine App kann mehr Kontrast auch selbst anbieten (Entscheidung D&#8209;088). Das hilft vor allem auf Geräten mit Android&nbsp;14 oder älter, denn dort fehlen die drei Stufen meist noch. Die Wahl gibst du als `moreContrast` weiter (Vorschlag). Sie erhöht den Kontrast, senkt ihn aber nie: Was auf dem Gerät eingestellt ist, gilt immer (Vorschlag).
- Auch Komponenten von Material&nbsp;3, die dieses Handbuch nicht beschreibt, bekommen unsere Farben und unsere Schrift. Ein Beispiel ist der Kalender, in dem man ein Datum wählt.
- Mit Balken und Kreisen zeigt Material&nbsp;3, dass etwas lädt oder wie weit es ist. Gib ihnen `trackColor = Color.Transparent` mit (Vorschlag). Sonst haben der volle und der leere Teil dieselbe Farbe, und man kann sie kaum unterscheiden.
- Farben aus dem Hintergrundbild des Geräts übernimmt das Theme nicht (siehe [Material&nbsp;3 in unseren Farben](/komponenten/#android-material-3-in-unseren-farben)).

### Hell oder dunkel wählen

Android-Apps bieten in ihren Einstellungen drei Möglichkeiten an: hell, dunkel oder wie das Gerät (Entscheidung D&#8209;064, siehe [Umschalter für den hellen und dunklen Modus](/marke/farben#schalter-fur-den-hellen-und-dunklen-modus)). Voreingestellt ist, was auf dem Gerät gilt. Die Wahl brauchen das Theme und auch die Leisten am Rand des Bildschirms (Vorschlag):

```kotlin
val activity = LocalActivity.current as ComponentActivity
LaunchedEffect(darkMode) {
    val bars = SystemBarStyle.auto(
        lightScrim = Color.TRANSPARENT,
        darkScrim = Color.TRANSPARENT,
    ) { darkMode }
    activity.enableEdgeToEdge(bars, bars)
}
DbfTheme(darkMode) {
    App()
}
```

- `darkMode` ist `true`, wenn jemand „Dunkel“ gewählt hat. Bei „Wie dein Gerät“ nimmst du den Wert von `isSystemInDarkTheme()`.
- In den Leisten stehen zum Beispiel die Uhrzeit und der Ladestand des Akkus. Ohne diesen Aufruf richten sich die Zeichen nach dem Gerät. Ist nur deine App dunkel, stehen sie dann dunkel auf dunklem Grund.
- `Color` ist hier die Klasse aus `android.graphics`, nicht die aus Compose.

### Eigene Schriftgröße

Unsere Komponenten wachsen mit der Schrift, die jemand auf dem Gerät eingestellt hat. Deine App kann zusätzlich eine eigene Schriftgröße anbieten. Sie kommt zur Einstellung des Geräts dazu und ersetzt sie nie (Entscheidung D&#8209;089, siehe [Schriftgrößen am Bildschirm](/marke/typografie#schriftgroßen-am-bildschirm)). Dafür vergrößerst du die Schrift um `DbfTheme` herum (Vorschlag):

```kotlin
val device = LocalDensity.current
val chosen = Density(
    density = device.density,
    fontScale = device.fontScale * textSize,
)
CompositionLocalProvider(LocalDensity provides chosen) {
    DbfTheme {
        App()
    }
}
```

- `textSize` ist die Wahl in deiner App, etwa `1.3f` für „Groß“. Mit `1f` ist die Schrift so groß wie auf dem Gerät.
- Unsere Komponenten übernehmen diese Größe überall, auch in der offenen Liste eines Dropdowns.
- Gerät und App zusammen können die Schrift auf mehr als 200&#8239;% vergrößern. Texte in unseren [Textstilen](#farben-schrift-und-symbole) wachsen auch dort gleichmäßig weiter (Vorschlag). Einen Text mit einer eigenen Größe vergrößert Jetpack Compose dort plötzlich viel stärker, eine Überschrift fast auf das Doppelte.
- Ein Dialog von Material&nbsp;3 ist ein eigenes Fenster. Darin gilt wieder nur die Größe des Geräts. Gib seinem Inhalt darum die Größe deiner App noch einmal mit, ebenfalls über `LocalDensity`.

### Die erste Seite

Eine Seite ist ein `Scaffold` von Material&nbsp;3, in dem eine Spalte mit Abschnitten steht. Die Spalte scrollt. So kann man die Seite auch bei sehr großer Schrift ganz lesen.

```kotlin
@Composable
fun WorkScreen() {
    Scaffold(
        contentWindowInsets = WindowInsets.safeDrawing,
    ) { margins ->
        Column(
            Modifier
                .padding(margins)
                .verticalScroll(rememberScrollState()),
        ) {
            DbfSection {
                DbfHeading("Unsere Arbeit", level = 1)
                Text(
                    "Wir schaffen Bewusstsein für " +
                        "digitale Barrieren.",
                )
            }
        }
    }
}
```

- `Scaffold` färbt den Hintergrund der Seite.
- `WindowInsets.safeDrawing` hält den Inhalt frei von den Leisten am Rand des Bildschirms und von der Bildschirmtastatur. Sonst kann die Tastatur ein Feld verdecken, in das jemand gerade schreibt.
- Damit deine App die Höhe der Tastatur erfährt, ruft ihre Activity beim Start `enableEdgeToEdge()` auf. Im Manifest steht bei der Activity `android:windowSoftInputMode="adjustResize"`.
- Bekommt eine Komponente den Fokus, scrollt die Seite zu ihr. Dabei bleibt Platz für den Fokusrahmen, wie im Web (Vorschlag). Öffnet sich die Bildschirmtastatur, rückt das Feld mit seinem Fokusrahmen darüber (Vorschlag). Beides tun die Komponenten von selbst.

## Farben, Schrift und Symbole

Nicht für alles gibt es eine Komponente. Baust du einen Teil deiner App selbst, nimmst du auch dafür die Werte des Design-Systems:

```kotlin
Column(
    Modifier
        .background(DbfTheme.colors.surfaceRaised)
        .padding(DbfTokens.Sizes.space4),
) {
    Row(
        horizontalArrangement =
            Arrangement.spacedBy(DbfTokens.Sizes.space2),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        DbfIcon(DbfIcons.Captions)
        Text("Mit Untertiteln")
    }
    Text(
        "Quelle: Digitale Barrierefreiheit e.V.",
        color = DbfTheme.colors.textMuted,
        style = MaterialTheme.typography.bodySmall,
    )
}
```

```kotlin
object DbfTheme {
    val colors: DbfColors
    val hasMoreContrast: Boolean
}

@Composable
fun DbfIcon(
    icon: ImageVector,
    modifier: Modifier = Modifier,
)
```

- `DbfTheme.colors` enthält die [Farbrollen](/digital/tokens#farbrollen-semantic). Eine Farbrolle sagt, wofür eine Farbe da ist, etwa `text`, `textMuted` oder `link`. Sie hat von selbst die richtige Farbe für den hellen und den dunklen Modus und für die Fläche, auf der sie steht. Auch mehr Kontrast bringt sie von selbst mit. Im Code verwendest du nie feste Farbwerte.
- `DbfTheme.hasMoreContrast` sagt dir, ob gerade die Farben mit mehr Kontrast gelten. Für die Farben selbst brauchst du das nicht. Du kannst damit aber etwas zusätzlich zeigen, wie der [Switch](/komponenten/switch) sein Häkchen (Vorschlag).
- `DbfIcon` zeigt ein Symbol neben einem Wort. Unsere Symbole stehen in `DbfIcons`. Das Symbol hat die Farbe des Wortes und wächst mit ihm. TalkBack, der Screenreader von Android, überspringt es, weil das Wort schon alles sagt.
- Darum zeigst du mit `DbfIcon` nie ein Symbol ohne Wort. Dafür gibt es [`DbfIconButton`](/komponenten/button#schnittstelle-jetpack-compose). Welche Symbole ohne Wort stehen dürfen, steht unter [Symbole ohne Wort](/marke/symbole#symbole-ohne-wort).
- Abstände und Größen stehen in `DbfTokens.Sizes`.

Für Texte, die du selbst setzt, nimmst du die Textstile von Material&nbsp;3. In `DbfTheme` haben sie unsere Schrift und unsere [Schriftgrößen am Bildschirm](/marke/typografie#schriftgroßen-am-bildschirm):

| Textstil | Wofür |
| --- | --- |
| `bodyLarge` | Fließtext. So sieht jeder `Text` ohne Angabe aus. |
| `labelLarge` | Beschriftungen und kurze Texte, die genauso auffallen sollen |
| `bodySmall` | Bildunterschriften und Quellen |

Überschriften setzt du mit [`DbfHeading`](#uberschrift-dbfheading), Dachzeilen mit [`DbfKicker`](#dachzeile-dbfkicker) und den Vorspann mit [`DbfLead`](#vorspann-dbflead).

## Bausteine für Android

Unsere Bausteine gliedern eine Seite und ordnen die Komponenten darauf. Im Web ist ein Baustein eine CSS-Klasse, in der App ein Teil der Bibliothek. Die Bausteine für Android entsprechen den [Bausteinen für Seiten](/digital/bausteine) und den Klassen für Formulare im Web (Vorschlag). Auch ihre Maße sind dieselben (Vorschlag): 1&#8239;rem im Web sind 16&#8239;dp in der App.

| Baustein | Wofür | Klasse oder Element im Web |
| --- | --- | --- |
| [`DbfSection`](#abschnitt-dbfsection) | Ein Abschnitt der Seite | `.section`, `.page-content`, `.stack` |
| [`DbfBand`](#band-dbfband) | Ein Abschnitt auf einer farbigen Fläche | `.band` |
| [`DbfSplit`](#zwei-spalten-dbfsplit) | Einleitung und Hauptinhalt nebeneinander | `.split` |
| [`DbfStack`](#stapel-dbfstack) | Inhalte untereinander, mit gleichem Abstand | `.stack` |
| [`DbfForm`](#formular-dbfform-und-dbfformsection) | Die Felder eines Formulars | `.form` |
| [`DbfFormSection`](#formular-dbfform-und-dbfformsection) | Felder, die zusammengehören, mit Überschrift | `.form-section` |
| [`DbfActions`](#buttons-nebeneinander-dbfactions) | Buttons, die zusammengehören | `.actions` |
| [`DbfHeading`](#uberschrift-dbfheading) | Überschrift | `<h1>` bis `<h4>` |
| [`DbfKicker`](#dachzeile-dbfkicker) | Das Thema über einer Überschrift | `.kicker` |
| [`DbfLead`](#vorspann-dbflead) | Der erste Absatz, größer gesetzt | `.lead` |
| [`dbfReadingWidth()`](#lesebreite-dbfreadingwidth) | Zeilen, die nicht zu lang werden | `.reading` |

Zwischen den Bereichen einer App wechselt man mit [`DbfNavigation`](/komponenten/navigation#schnittstelle-jetpack-compose).

Alle Abstände bleiben gleich, auch wenn jemand auf dem Gerät eine größere Schrift eingestellt hat (Vorschlag). So bekommt die Schrift den Platz.

Bei großer Schrift in einem schmalen Fenster machen auch Symbole den Wörtern Platz (Vorschlag). Toggle Buttons und Segmente lassen ihr Symbol weg, wie im Web in schmalen Zeilen. In einem Button steht es dann über den Wörtern, ebenso ein Switch. In einem Dropdown und einer Disclosure rückt es unter die Wörter, sobald ein Wort daneben keinen Platz hat. In der offenen Liste eines Dropdowns steht das Häkchen dann über den Wörtern.

Manche Maße hängen davon ab, ob das Fenster breit oder schmal ist. Breit ist es ab 640&#8239;dp, wie im Web (Vorschlag). Nur der Ring im Band und die zwei Spalten haben eine eigene Grenze, 768&#8239;dp (Vorschlag). Bei größerer Schrift liegen beide Grenzen höher, weil sie mehr Platz braucht (Vorschlag).

### Abschnitt: `DbfSection`

Ein Abschnitt stellt seine Inhalte untereinander, mit 24&#8239;dp Abstand. Darüber und darunter bleiben 96&#8239;dp frei, in schmalen Fenstern 56&#8239;dp. Dieser Abstand macht die Gliederung der Seite sichtbar, ohne Linien oder Kästen.

Links und rechts bleiben 36&#8239;dp frei, in schmalen Fenstern 20&#8239;dp. Mit diesen Rändern wird ein Abschnitt höchstens 1.280&#8239;dp breit. In breiteren Fenstern steht er in der Mitte.

```kotlin
DbfSection {
    DbfHeading("Unsere Arbeit", level = 2)
    Text("Unabhängig und gemeinnützig.")
}
```

```kotlin
@Composable
fun DbfSection(
    modifier: Modifier = Modifier,
    content: @Composable ColumnScope.() -> Unit,
)
```

### Band: `DbfBand`

Ein Band ist ein Abschnitt auf einer eigenen Fläche, die von einem Rand des Fensters zum anderen reicht. Es trennt stärker als ein Abstand. Überschriften, Texte, Links und Buttons auf dem Band bekommen von selbst die passenden Farben.

```kotlin
DbfBand(emphasis = true) {
    DbfKicker("Mitglied werden")
    DbfHeading(
        "Gemeinsam bauen wir Barrieren ab.",
        level = 2,
    )
    DbfLead(
        "Mitglieder bestimmen mit, " +
            "wofür sich der Verein einsetzt.",
    )
    DbfButton(onClick = ::openApplication) {
        Text("Antrag ausfüllen")
    }
}
```

```kotlin
@Composable
fun DbfBand(
    modifier: Modifier = Modifier,
    emphasis: Boolean = false,
    hideRing: Boolean = false,
    content: @Composable ColumnScope.() -> Unit,
)
```

<figure class="example"><div class="example-stage"><picture><source srcset="/android/layout-band_dark.png" media="screen and (prefers-color-scheme: dark)"><img src="/android/layout-band_light.png" alt="Überschrift und ein Absatz auf einer eigenen Fläche" width="360" height="284"></picture></div><figcaption class="example-caption">Ein ruhiges Band auf einem Smartphone.</figcaption></figure>

<figure class="example"><div class="example-stage"><picture><source srcset="/android/layout-band-emphasis-tablet_dark.png" media="screen and (prefers-color-scheme: dark)"><img src="/android/layout-band-emphasis-tablet_light.png" alt="Band mit Dachzeile, Überschrift, Text und Button, rechts ein Bogen" width="1024" height="420"></picture></div><figcaption class="example-caption">Ein betontes Band auf einem Tablet. Am Rand scheint der Ring aus dem Logo durch.</figcaption></figure>

- Ohne Angabe ist das Band ruhig: hellblau im hellen und dunkelgrau im dunklen Modus. Es setzt einen Abschnitt leicht ab.
- Mit `emphasis = true` ist das Band betont: Marineblau im hellen Modus, Blau&nbsp;900 im dunklen. Verwende es höchstens einmal pro Seite, für das, worum es auf der Seite eigentlich geht.
- Ist ein betontes Band mindestens 768&#8239;dp breit, scheint oben am Zeilenende, im Deutschen also rechts, ein Bogen des Rings aus dem Logo durch (Vorschlag). Die Inhalte enden vor ihm.
- Mit `hideRing = true` fehlt der Bogen. Das ist nötig, wenn im Band schon ein Ring steht, etwa im Logo.
- Bänder und Abschnitte stehen in einer `Column` ohne Abstand. Sonst bleiben zwischen ihnen Streifen frei.
- Ein Formular steht nie auf einem Band. Die Farbe für Fehler ist dort im hellen Modus nicht gut genug zu lesen (siehe [Größen und Abstände des Text Fields](/komponenten/text-field#großen-und-abstande)).

### Zwei Spalten: `DbfSplit`

Zwei Spalten im Verhältnis 2&#8239;:&#8239;3: Die zweite Spalte ist breiter und trägt den Hauptinhalt. Die erste ordnet ihn ein, etwa mit einer Überschrift. Zwischen den Spalten liegen 64&#8239;dp. In jeder Spalte stehen die Inhalte untereinander, mit 24&#8239;dp Abstand.

```kotlin
DbfSplit(
    introduction = {
        DbfHeading("Unsere Arbeit", level = 2)
    },
) {
    Text("Wir schaffen Bewusstsein für digitale Barrieren.")
    Text("Unabhängig und gemeinnützig.")
}
```

```kotlin
@Composable
fun DbfSplit(
    introduction: @Composable ColumnScope.() -> Unit,
    modifier: Modifier = Modifier,
    content: @Composable ColumnScope.() -> Unit,
)
```

<figure class="example"><div class="example-stage"><picture><source srcset="/android/layout-split-tablet_dark.png" media="screen and (prefers-color-scheme: dark)"><img src="/android/layout-split-tablet_light.png" alt="Links eine Überschrift, rechts daneben Text" width="1024" height="356"></picture></div><figcaption class="example-caption">Auf einem Tablet stehen die Spalten nebeneinander.</figcaption></figure>

<figure class="example"><div class="example-stage"><picture><source srcset="/android/layout-split_dark.png" media="screen and (prefers-color-scheme: dark)"><img src="/android/layout-split_light.png" alt="Eine Überschrift, darunter Text" width="360" height="428"></picture></div><figcaption class="example-caption">Auf einem Smartphone stehen die Spalten untereinander.</figcaption></figure>

- Ist der Platz schmaler als 768&#8239;dp, stehen die Spalten untereinander, mit 32&#8239;dp Abstand (Vorschlag).
- TalkBack liest erst die ganze Einleitung und dann den Hauptinhalt, auch wenn beide nebeneinanderstehen.

### Stapel: `DbfStack`

Ein Stapel stellt Inhalte untereinander, mit 24&#8239;dp Abstand. So entsteht derselbe Rhythmus, egal ob eine Überschrift, ein Text oder ein Button folgt. In einem Abschnitt, einem Band und den Spalten eines `DbfSplit` ist das schon so. Du brauchst `DbfStack` nur für Teile, die du selbst baust.

```kotlin
DbfStack {
    DbfHeading("Barriere melden", level = 3)
    Text("Schreib uns, wo du nicht weiterkommst.")
}
```

```kotlin
@Composable
fun DbfStack(
    modifier: Modifier = Modifier,
    content: @Composable ColumnScope.() -> Unit,
)
```

### Formular: `DbfForm` und `DbfFormSection`

`DbfForm` stellt die Teile eines Formulars untereinander: die [Error Summary](/komponenten/error-summary) mit allen Fehlern, die Felder und am Ende die Buttons. Die Zeilen sind höchstens so breit wie Fließtext, etwa 70&nbsp;Zeichen.

`DbfFormSection` ist ein Abschnitt in einem längeren Formular. Seine Überschrift sagt, was die Felder gemeinsam haben und ob ihre Angaben Pflicht oder freiwillig sind (Entscheidung D&#8209;068).

```kotlin
DbfForm {
    DbfFormSection("Anschrift (Pflichtangaben)") {
        DbfTextField(street, "Straße und Hausnummer")
        DbfTextField(town, "Ort")
    }
    DbfButton(onClick = ::send) {
        Text("Anmeldung absenden")
    }
}
```

```kotlin
@Composable
fun DbfForm(
    modifier: Modifier = Modifier,
    content: @Composable () -> Unit,
)

@Composable
fun DbfFormSection(
    title: String,
    modifier: Modifier = Modifier,
    content: @Composable () -> Unit,
)
```

<figure class="example"><div class="example-stage"><picture><source srcset="/android/layout-form_dark.png" media="screen and (prefers-color-scheme: dark)"><img src="/android/layout-form_light.png" alt="Überschrift, darunter zwei Felder und ein Button" width="360" height="404"></picture></div><figcaption class="example-caption">Ein Formular mit einem Abschnitt.</figcaption></figure>

Die Abstände zeigen, was zusammengehört. Sie sind dieselben wie im Web (Vorschlag):

| Teil | Abstand zu seinen Nachbarn |
| --- | --- |
| Ein Feld, eine [Notice](/komponenten/notice) mit einer Meldung, eine Reihe von Buttons oder Toggle Buttons, ein Segmented Button | 32&#8239;dp |
| Eine Gruppe von Checkboxen oder Radio Buttons | 48&#8239;dp |
| Ein Abschnitt | 64&#8239;dp |

- Treffen zwei Abstände aufeinander, gilt der größere (Vorschlag).
- Die Überschrift eines Abschnitts steht 24&#8239;dp über seinem ersten Feld.
- Springt jemand direkt in ein Feld, etwa aus der Error Summary, liest TalkBack die Überschrift des Abschnitts nicht vor. Compose bietet dafür noch nichts an. Darum muss die Beschriftung jedes Felds auch allein verständlich sein (Vorschlag).
- Ein Formular steht in einer `Column`, die scrollt, nie in einer `LazyColumn`. Die `LazyColumn` lässt Felder weg, die gerade nicht zu sehen sind. Zu ihnen kann die Error Summary nicht springen.

### Buttons nebeneinander: `DbfActions`

`DbfActions` stellt [Buttons](/komponenten/button), die zusammengehören, nebeneinander, mit 16&#8239;dp Abstand. Reicht der Platz nicht, rutschen sie in die nächste Zeile.

```kotlin
DbfActions {
    DbfButton(onClick = ::send) {
        Text("Antrag absenden")
    }
    DbfButton(
        onClick = ::save,
        variant = DbfButtonVariant.Secondary,
    ) {
        Text("Entwurf speichern")
    }
}
```

```kotlin
@Composable
fun DbfActions(
    modifier: Modifier = Modifier,
    content: @Composable () -> Unit,
)
```

<figure class="example"><div class="example-stage"><picture><source srcset="/android/button-disabled-in-row-tablet_dark.png" media="screen and (prefers-color-scheme: dark)"><img src="/android/button-disabled-in-row-tablet_light.png" alt="Zwei Buttons nebeneinander, darunter steht, warum der erste grau ist" width="1024" height="152"></picture></div><figcaption class="example-caption">Zwei Buttons auf einem Tablet. Der Grund steht unter der ganzen Zeile.</figcaption></figure>

<figure class="example"><div class="example-stage"><picture><source srcset="/android/button-disabled-in-row_dark.png" media="screen and (prefers-color-scheme: dark)"><img src="/android/button-disabled-in-row_light.png" alt="Zwei Buttons untereinander, zwischen ihnen steht, warum der erste grau ist" width="360" height="244"></picture></div><figcaption class="example-caption">Dieselben Buttons auf einem Smartphone. Dort steht der Grund direkt unter seinem Button.</figcaption></figure>

- Der Hauptbutton steht zuerst. Nur in zwei Fällen steht ein anderer Button vor ihm. In den Schritten eines Formulars ist es „Zurück“ (siehe [Größen und Abstände des Buttons](/komponenten/button#großen-und-abstande)). In einem Dialog ist es „Abbrechen“, wenn beide Buttons in einer Zeile Platz haben (Vorschlag D&#8209;094, siehe [Schnittstelle des Dialogs in Jetpack Compose](/komponenten/dialog#schnittstelle-jetpack-compose)).
- Auch [Toggle Buttons](/komponenten/toggle-button) stellst du in `DbfActions`.
- Warum ein Button oder Toggle Button nicht verfügbar ist, steht unter der ganzen Zeile (Vorschlag). Der Abstand beträgt 8&#8239;dp, die Farbe ist die von Hilfetexten (`textMuted`). Gilt ein Grund für mehrere, steht er nur einmal da.
- Hat jeder Button eine Zeile für sich, steht jeder Grund direkt unter seinem Button (Vorschlag). So siehst du, wozu er gehört. Ein gemeinsamer Grund steht unter dem letzten Button, für den er gilt.

### Überschrift: `DbfHeading`

Eine Überschrift bekommt ihre Größe aus ihrer Ebene in der Gliederung der Seite, 1 bis 4.

```kotlin
DbfHeading("Unsere Arbeit", level = 1)
```

```kotlin
@Composable
fun DbfHeading(
    text: String,
    level: Int,
    modifier: Modifier = Modifier,
)
```

- Jede Seite hat genau eine Überschrift der Ebene 1. Lass darunter keine Ebene aus.
- Wer TalkBack nutzt, springt von Überschrift zu Überschrift. Die Ebene nennt TalkBack nicht, denn Android bietet dafür nichts an. Auch ohne die Ebene muss klar sein, worum es in einem Abschnitt geht.
- In breiten Fenstern sind Überschriften größer, wie im Web (siehe [Schriftgrößen am Bildschirm](/marke/typografie#schriftgroßen-am-bildschirm)). Hat jemand auf dem Gerät größere Schrift eingestellt, wachsen sie weniger als der Fließtext, in breiten Fenstern am wenigsten (Vorschlag). So bleiben lange Wörter eher ganz.
- Ist ein Wort länger als eine ganze Zeile, trennt es das Gerät mit einem Trennstrich (Entscheidung D&#8209;017). Alle anderen Wörter bleiben ganz (Vorschlag).

### Dachzeile: `DbfKicker`

Eine Dachzeile ist eine kurze Zeile über einer Überschrift. Sie nennt das Thema. Vor ihr steht ein Streifen aus dem Logo.

```kotlin
DbfKicker("Veranstaltung")
DbfHeading(
    "Barrierefreie PDFs in der Praxis",
    level = 1,
)
```

```kotlin
@Composable
fun DbfKicker(
    text: String,
    modifier: Modifier = Modifier,
)
```

- Die Dachzeile steht in Großbuchstaben. Du schreibst sie in normaler Groß- und Kleinschreibung, und so bekommt sie auch TalkBack.
- Bei sehr großer Schrift in einem schmalen Fenster steht der Streifen über den Wörtern. So haben lange Wörter die ganze Zeile.

### Vorspann: `DbfLead`

Der Vorspann ist der erste Absatz einer Seite oder eines Abschnitts, größer gesetzt. Er sagt in ein bis zwei Sätzen, worum es geht.

```kotlin
DbfLead(
    "Du lernst, wie aus einem Textdokument eine " +
        "PDF-Datei wird, die alle lesen können.",
)
```

```kotlin
@Composable
fun DbfLead(
    text: String,
    modifier: Modifier = Modifier,
)
```

<figure class="example"><div class="example-stage"><picture><source srcset="/android/texts_dark.png" media="screen and (prefers-color-scheme: dark)"><img src="/android/texts_light.png" alt="Dachzeile „Veranstaltung“, Überschrift, Vorspann und ein Absatz" width="360" height="407"></picture></div><figcaption class="example-caption">Dachzeile, Überschrift, Vorspann und Fließtext am Anfang einer Seite.</figcaption></figure>

### Lesebreite: `dbfReadingWidth()`

Begrenzt einen Text auf Zeilen mit etwa 70&nbsp;Zeichen. In längeren Zeilen findet das Auge den Anfang der nächsten Zeile schlechter. `DbfLead`, `DbfForm` und die meisten Komponenten halten diese Breite schon ein. Du brauchst `dbfReadingWidth()` nur für Texte, die du selbst setzt.

```kotlin
Text(
    "Wir geben digitaler Inklusion eine Stimme.",
    Modifier.dbfReadingWidth(),
)
```

```kotlin
@Composable
fun Modifier.dbfReadingWidth(): Modifier
```

## Wörter übersetzen

Einige Wörter bringen die Komponenten selbst mit, etwa „(freiwillig)“ und „Fehler:“. Diese Wörter sind Deutsch. Gibt es deine App auch in einer anderen Sprache, übersetzt du sie dort.

Leg dafür in deiner App einen Text mit demselben Namen an. Für „(freiwillig)“ auf Englisch steht in `res/values-en/strings.xml`: `<string name="dbf_optional">(optional)</string>`. Alle Namen beginnen mit `dbf_`. Sie stehen bei der Bibliothek in der Datei `ui/src/main/res/values/strings.xml`.

Übersetz auch den Text `dbf_language`. Er nennt die Sprache der Wörter, etwa `en` für Englisch. Nach ihren Regeln trennt das Gerät lange Wörter in Überschriften (Vorschlag).

## Hinweise beim Entwickeln

Manche Fehler sieht man einer App nicht an. Ein Beispiel ist ein Toggle Button, der nicht verfügbar ist und nicht sagt, warum. Solange du deine App entwickelst, schreibt die Bibliothek dazu einen Hinweis in das Protokoll des Geräts. Du findest ihn in Android Studio im Fenster Logcat unter dem Namen `DbfUi`. In der fertigen App schreibt die Bibliothek nichts.

## Bibliothek ausprobieren

Zur Bibliothek gehört eine App, die jede Komponente und jeden Baustein mit Beispielen zeigt. Auf ihrer ersten Seite wechselst du zwischen dem hellen und dem dunklen Modus und schaltest mehr Kontrast ein. Aus dieser App stammen auch die Bilder der Android-Komponenten in diesem Handbuch. Wie du die App startest, steht auf GitHub: [Beispiel-App von InCL Android (englisch)](https://github.com/digitale-barrierefreiheit/incl-android#try-it).

Prüfe deine eigene App auf dieselbe Weise, auch mit sehr großer Schrift, und bediene sie mit TalkBack.

## Lizenz

Der Code der Bibliothek soll unter der <span lang="en">MIT-</span>Lizenz stehen, wie der übrige Code des Design-Systems (Vorschlag). Das ist eine kurze, weit verbreitete Lizenz für Software (siehe [Lizenzen](/lizenzen)). Für die Schrift Inter und die Symbole aus den Sammlungen Material Symbols und Tabler Icons gelten die Lizenzen, die der Bibliothek beiliegen.

Der Ring aus dem Logo erscheint in der Bibliothek an zwei Stellen: im betonten Band und im Button, während er lädt. Dieser Ring steht nicht unter der <span lang="en">MIT-</span>Lizenz. Für ihn soll dasselbe gelten wie im CSS-Paket (Vorschlag): Du darfst ihn als Teil der Bibliothek verwenden und weitergeben, auch wenn du nicht für den Verein gestaltest. Dabei muss er unverändert bleiben, und er darf nur an diesen beiden Stellen erscheinen. Außerhalb der Bibliothek bleibt er dem Verein vorbehalten wie alle Motive.

Noch hat der Verein das nicht entschieden. Arbeitest du nicht für ihn, frag ihn deshalb vorher.

## Quellen

- Google (2026): [Quick start](https://developer.android.com/develop/ui/compose/setup){lang=en} – eine neue App mit der Vorlage <span lang="en">Empty Activity</span>.
- Google (2026): [Set up the Compose Compiler Gradle plugin](https://developer.android.com/develop/ui/compose/setup-compose-dependencies-and-compiler){lang=en} – der Compose-Compiler und die Versionen, die er braucht.
- Google (2026): [About window insets](https://developer.android.com/develop/ui/compose/system/insets){lang=en} – die Leisten am Rand des Bildschirms und die Bildschirmtastatur.
- Google (2026): [Material Design&nbsp;3 in Compose](https://developer.android.com/develop/ui/compose/designsystems/material3){lang=en} – Themes, Textstile und Farben aus dem Hintergrundbild.
- Google (2026): [Test your app's accessibility](https://developer.android.com/guide/topics/ui/accessibility/testing){lang=en} – Prüfen mit TalkBack und anderen Werkzeugen.
