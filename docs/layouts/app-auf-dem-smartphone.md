---
title: App auf dem Smartphone
description: Der Aufbau unserer Apps für Android und iOS – Bereiche, Titel, Listen, Einstellungen, der erste Start und was ohne Internet zu sehen ist.
outline: [2, 3]
---

# App auf dem Smartphone

<p class="lead">Ein Smartphone zeigt immer nur einen kleinen Ausschnitt. Darum hat jede Seite einer App eine einzige Aufgabe, und die Bereiche bleiben an ihrem Platz.</p>

Die Regeln auf dieser Seite können sich noch ändern.

Hier geht es um Apps, die Menschen auf ihrem Smartphone oder Tablet installieren. Für Programme im Browser gibt es die Seite [App im Browser](/layouts/app-im-browser).

Die Bilder sind Zeichnungen: So soll unsere eigene App auf einem Gerät mit Android einmal aussehen. Was auf iOS anders ist, steht unter [Android und iOS](#android-und-ios).

## Aufbau {#aufbau}

<div class="picture-with-list picture-with-list-phone">

<figure class="example"><div class="example-stage"><div class="numbered-picture"><picture><source srcset="/layouts/phone-news_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/phone-news_light.webp" alt="„Nachrichten“ mit Zahlen am Rand, die zu den Teilen in der Liste gehören" width="784" height="1696" loading="lazy"></picture><span class="picture-number" style="--at: 8.5%" aria-hidden="true">1</span><span class="picture-number" style="--at: 14.2%" aria-hidden="true">2</span><span class="picture-number" style="--at: 29%" aria-hidden="true">3</span><span class="picture-number" style="--at: 60%" aria-hidden="true">4</span><span class="picture-number" style="--at: 94%" aria-hidden="true">5</span></div></div><figcaption class="example-caption">Die erste Seite der App. Die Liste dazu erklärt die Zahlen.</figcaption></figure>

1. Der Titel sagt, wo man gerade ist.
2. „Stand“ sagt, wie alt die Nachrichten sind. Mit „Aktualisieren“ holt man neue.
3. Ein Bild zeigt, worum es in der neuesten Nachricht geht. Es steht nur auf dieser ersten Seite.
4. Jede Zeile führt zu einer Nachricht.
5. Die Bereiche sind die Navigation der App. Auf dem Smartphone stehen sie am unteren Rand.

</div>

Das Bild braucht so viel Platz wie zwei bis drei Nachrichten. Gibt es kein passendes, beginnt gleich die Liste.

## Bereiche {#bereiche}

- Eine App hat drei bis fünf Bereiche. Jeder hat ein Symbol und ein Wort.
- Die Bereiche sind auf jeder Seite zu sehen, auch beim Scrollen. Sonst vergessen Menschen leicht, in welchem sie sind (Apple 2026a).
- Jeder Bereich merkt sich seine Stelle. Wer in „Nachrichten“ weit unten war und kurz zu „Verein“ wechselt, findet „Nachrichten“ danach an derselben Stelle wieder.
- Wer noch einmal auf denselben Bereich tippt, kommt an seinen Anfang.
- Den Bereich wechselt man mit einem Tippen, nie mit einer Wischbewegung. Wer vom Rand wischt, geht auf beiden Systemen schon zurück.

Wartet in einem Bereich etwas, steht an seinem Symbol eine [Zahl](/komponenten/badge#zahl).

## Titel und Weg zurück {#titel}

<figure class="example"><div class="example-stage"><div class="demo-columns demo-columns-of-phones"><div class="demo-column"><p class="example-side-title">Eine Nachricht</p><picture><source srcset="/layouts/phone-message_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/phone-message_light.webp" alt="Über dem Titel „Nachrichten“ mit einem Pfeil, darunter Datum und Text" width="568" height="1230" loading="lazy"></picture></div><div class="demo-column"><p class="example-side-title">Ein Bereich</p><picture><source srcset="/layouts/phone-association_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/phone-association_light.webp" alt="„Verein“ mit Mail-Adresse, Telefonnummer, zwei Dateien und drei Links" width="568" height="1230" loading="lazy"></picture></div></div></div><figcaption class="example-caption">Der Weg zurück fehlt nur auf der ersten Seite eines Bereichs.</figcaption></figure>

- Der Titel sagt, wo man ist. Er heißt so wie die Zeile, die zu ihm geführt hat. Der Name der App steht nie dort.
- Der Titel darf mehrere Zeilen haben und wird nie abgeschnitten. Überschriften sind eine Stufe kleiner als auf Websites, damit trotzdem viel vom Inhalt zu sehen ist.
- Der Weg zurück nennt die Seite, zu der er führt. Er kommt zur Geste und zur Taste des Systems dazu, denn nicht alle können wischen.
- Der Weg zurück bleibt beim Scrollen stehen, außer in einem niedrigen Fenster.
- Wer zurückgeht, findet die Liste noch an derselben Stelle. So muss sie niemand noch einmal durchsuchen.
- Eine Mitteilung öffnet gleich ihre Nachricht. Auch von dort führt der Weg zurück zu „Nachrichten“.

## Zeilen {#zeilen}

Einer Zeile sieht man an, was beim Tippen passiert:

| Was die Zeile tut | So sieht sie aus |
| --- | --- |
| Führt zu einer Seite in der App | Titel in der Farbe der Links, am Ende das Symbol „Weiter“ |
| Führt aus der App hinaus, etwa zu unserer Website oder zu einer Datei | Unterstrichener [Link](/komponenten/link) mit dem Symbol „Im Browser öffnen“ |
| Öffnet das Programm für E-Mails oder zum Telefonieren | Unterstrichener Link ohne Symbol |
| Sagt nur etwas | Weder Farbe noch Symbol. Sie reagiert nicht auf Tippen. |

- Zu sehen sind Titel und Datum, nicht der ganze Text. So passen mehr Nachrichten ins Fenster.
- Nichts wird abgeschnitten, auch kein langer Titel.
- Die ganze Zeile ist die Trefferfläche. Sie ist auf Android mindestens 48&#8239;dp hoch, auf iOS 44&#8239;pt. Besser sind 56&#8239;dp und 56&#8239;pt.
- Für Screenreader ist jede Zeile ein Element, mit dem Titel zuerst. In einer Liste sind nur die Titel von Gruppen Überschriften, zum Beispiel „Kontakt“.
- Eine lange Liste bekommt eine Suche über der ersten Zeile, wie die [Suche in einer App im Browser](/layouts/app-im-browser#suche).

## Aktualisieren {#aktualisieren}

- Der Button „Aktualisieren“ steht immer da. Viele ziehen die Liste dafür nach unten. Nicht alle kennen diese Geste, und nicht alle können sie machen.
- „Stand“ sagt, wann die App zuletzt nachgesehen hat. Nach dem Tippen steht dort auch, ob etwas dazugekommen ist, etwa „nichts Neues“.
- Beim Start sieht die App selbst nach. Während jemand liest, ändert sich die Liste nicht von allein.

### Ohne Internet {#ohne-internet}

<figure class="example"><div class="example-stage"><div class="demo-columns demo-columns-of-phones"><div class="demo-column"><p class="example-side-title">Mit älteren Nachrichten</p><picture><source srcset="/layouts/phone-offline_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/phone-offline_light.webp" alt="Notice „Keine Verbindung zum Internet“ über den Nachrichten von gestern" width="568" height="1230" loading="lazy"></picture></div><div class="demo-column"><p class="example-side-title">Ohne Nachrichten</p><picture><source srcset="/layouts/phone-failed_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/phone-failed_light.webp" alt="Notice „Die Nachrichten konnten nicht geladen werden“ mit einem Button" width="568" height="1230" loading="lazy"></picture></div></div></div><figcaption class="example-caption">Was schon geladen war, bleibt lesbar. Gibt es noch nichts, hilft nur ein neuer Versuch.</figcaption></figure>

- Ältere Nachrichten bleiben stehen. Eine [Notice](/komponenten/notice) sagt, warum keine neuen da sind.
- Gibt es noch keine Nachrichten, steht dort nur die Notice mit „Erneut versuchen“. „Keine Nachrichten“ wäre falsch, denn vielleicht gibt es welche (siehe [Wenn es nichts zu sehen gibt](/layouts/app-im-browser#nichts-zu-sehen)).

## Einstellungen {#einstellungen}

<figure class="example"><div class="example-stage"><div class="demo-columns demo-columns-of-phones"><div class="demo-column"><p class="example-side-title">Alle Einstellungen</p><picture><source srcset="/layouts/phone-settings_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/phone-settings_light.webp" alt="Drei Zeilen: „Darstellung“, „Mitteilungen“ und „Über diese App“" width="568" height="1230" loading="lazy"></picture></div><div class="demo-column"><p class="example-side-title">Darstellung</p><picture><source srcset="/layouts/phone-display_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/phone-display_light.webp" alt="Vier Textgrößen, dreimal „Hell oder dunkel“ und der Switch „Mehr Kontrast“" width="568" height="1230" loading="lazy"></picture></div></div></div><figcaption class="example-caption">Unter „Darstellung“ und „Mitteilungen“ steht, was gerade gilt.</figcaption></figure>

- Man sieht gleich, was gilt, und muss dafür nichts öffnen. Unter „Mitteilungen“ steht zum Beispiel „Aus“.
- Jede Wahl wirkt sofort, ohne einen Button zum Speichern.
- „Über diese App“ führt zu Impressum, Datenschutz, Barrierefreiheit und Lizenzen und nennt die Version.

### Darstellung {#darstellung}

Apple und Google raten davon ab, Einstellungen des Geräts in einer App zu wiederholen (Apple 2026b, Google 2026b). Drei davon bieten wir trotzdem an. In einer Studie mit 14&nbsp;älteren Menschen fiel es den Befragten schwer, solche Hilfen auf ihrem Gerät zu finden (Franz und andere 2019).

- Bei der Textgröße stehen die Größe des Geräts und drei größere zur Wahl, etwa das 1,2-, 1,4- und 1,6-Fache davon. Jede steht in ihrer eigenen Größe da. So sieht man schon vor dem Tippen, was sie bewirkt.
- Bei „Hell oder dunkel“ ist „Wie dein Gerät“ voreingestellt.
- „Mehr Kontrast“ kann den Kontrast nur erhöhen. Ist er auf dem Gerät schon höher, ist der Switch an und nicht verfügbar. Ein Hilfetext sagt, warum.

### Der erste Start {#erster-start}

<div class="picture-with-list picture-with-list-phone">

<figure class="example"><div class="example-stage"><picture><source srcset="/layouts/phone-start_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/phone-start_light.webp" alt="„Willkommen“ mit denselben Fragen und dem Button „Zu den Nachrichten“" width="784" height="1696" loading="lazy"></picture></div><figcaption class="example-caption">Der erste Start. „Mehr Kontrast“ folgt beim Scrollen.</figcaption></figure>

- Der erste Start ist eine einzige Seite mit denselben Fragen wie unter „Darstellung“.
- Alles ist schon so eingestellt wie das Gerät. Wer nichts ändern will, tippt nur auf den Button.
- Der Button bleibt am unteren Rand stehen. So kommt man jederzeit weiter.
- Eine Tour gibt es nicht. In einem Test mit 70&nbsp;Personen und vier Apps kamen die Aufgaben den Menschen nach einer Tour sogar schwerer vor (Kendrick 2020).
- Ob sie Mitteilungen schicken darf, fragt die App erst später, zum Beispiel nach der ersten gelesenen Nachricht. Google rät, Menschen eine App zuerst kennenlernen zu lassen (Google 2026a).
- Mit der Frage sagt die App, wozu. In einer Studie mit 15&nbsp;Apps stimmten Menschen dann 12&#8239;% häufiger zu (Rosala 2019).

</div>

## Große Schrift {#grosse-schrift}

<div class="picture-with-list picture-with-list-phone">

<figure class="example"><div class="example-stage"><picture><source srcset="/layouts/phone-news-large_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/phone-news-large_light.webp" alt="Dieselbe Seite mit doppelt so großer Schrift, „Aktualisieren“ unter „Stand“" width="784" height="1696" loading="lazy"></picture></div><figcaption class="example-caption">Die erste Seite mit 200&#8239;% Schriftgröße. Android vergrößert große Schrift weniger als kleine.</figcaption></figure>

- Was nebeneinander keinen Platz hat, steht untereinander, hier „Stand“ und „Aktualisieren“.
- Passen die Bereiche nicht mehr nebeneinander, stehen sie in zwei Reihen. So sind immer alle zu sehen.
- Ist ein Wort länger als eine Zeile, trennt es das Gerät mit einem Trennstrich, in Titeln und in jedem anderen Text.

</div>

## Querformat und Tablets {#querformat}

<figure class="example"><div class="example-stage"><picture><source srcset="/layouts/phone-news-low_dark.webp" media="screen and (prefers-color-scheme: dark)"><img class="window-picture" src="/layouts/phone-news-low_light.webp" alt="Titel, „Stand“, „Aktualisieren“ und zwei Nachrichten über den drei Bereichen" width="1696" height="784" loading="lazy"></picture></div><figcaption class="example-caption">Die erste Seite im Querformat. Die Zeilen sind höchstens so breit, wie man gut lesen kann.</figcaption></figure>

- Die App lässt sich immer drehen. Manche haben ihr Gerät fest montiert, etwa an einem Rollstuhl, und können es selbst nicht drehen (W3C 2026).
- Nach dem Drehen ist man noch an derselben Stelle, und alles, was jemand eingegeben hat, ist noch da.
- In einem Fenster unter 480&#8239;dp Höhe entfällt das Bild der neuesten Nachricht. Es wäre höher als der Platz, der für den Inhalt bleibt.
- Auf einem Tablet stehen die Bereiche an der Seite. Der Inhalt bleibt in einer Spalte: erst die Liste, dann auf einer eigenen Seite die Nachricht.

## Konto und Organisation {#konto}

Unsere App braucht kein Konto. Hat deine eines, gilt dasselbe wie im Browser, für das [Konto](/layouts/app-im-browser#konto) und für das [Anmelden](/layouts/app-im-browser#anmelden):

- Das Konto ist die erste Zeile unter „Einstellungen“. „Abmelden“ steht auf seiner Seite.
- Der Name der Organisation steht auf jeder Seite unter dem Titel. Am Ende dieser Zeile steht „Wechseln“, so wie „Aktualisieren“ neben „Stand“.
- Für ein Passwort und für einen Code haben wir in Apps noch keine eigene Komponente. Nimm dort die Felder, die das System mitbringt.

## Android und iOS {#android-und-ios}

| Teil | Android | iOS |
| --- | --- | --- |
| Bereiche | Leiste am unteren Rand. In Fenstern ab 640&#8239;dp Breite steht sie an der Seite, außer in niedrigen, etwa im Querformat. | Tab-Leiste des Systems, auf dem iPhone unten, auf dem iPad oben |
| Weg zurück | Pfeil und Name der Seite über dem Titel | Button des Systems am oberen Rand. Ob ein Name dabeisteht, entscheidet iOS. |
| Größte Schrift | 200&#8239;% | etwa 310&#8239;% (Apple 2026c) |
| Größere Schrift in der App | das 1,2-, 1,4- und 1,6-Fache | zwei, drei oder vier Stufen mehr auf der Skala von iOS. Das sind bei normaler Schrift 21, 23 und 28&#8239;pt statt 17. |
| Symbole | „Zurück“ und „Im Browser öffnen“ kommen vom System. | „Zurück“ zeichnet iOS, „Im Browser öffnen“ kommt vom System. |

## In Jetpack Compose {#jetpack-compose}

Eine Seite ist ein `DbfScreen`. Darum herum liegt die [Navigation in Jetpack Compose](/komponenten/navigation#schnittstelle-jetpack-compose).

```kotlin
@Composable
fun DbfScreen(
    title: String,
    modifier: Modifier = Modifier,
    backTo: String? = null,
    onBack: (() -> Unit)? = null,
    updated: String? = null,
    refreshing: Boolean = false,
    onRefresh: (() -> Unit)? = null,
    state: LazyListState = rememberLazyListState(),
    content: LazyListScope.() -> Unit,
)
```

Eine Liste, die man aktualisieren kann:

```kotlin
DbfScreen(
    title = "Nachrichten",
    updated = "Stand: heute, 14:02 Uhr",
    refreshing = model.isLoading,
    onRefresh = model::refresh,
) {
    items(model.news, key = { it.id }) { message ->
        DbfCollectionItem(
            title = message.title,
            onClick = { navController.navigate(message) },
            facts = listOf(message.date),
        )
    }
}
```

Eine Nachricht mit dem Weg zurück:

```kotlin
DbfScreen(
    title = message.title,
    backTo = "Nachrichten",
    onBack = navController::navigateUp,
) {
    item {
        DbfStack {
            Text(message.text)
            DbfLink(
                "Auf unserer Website weiterlesen",
                message.url,
            )
        }
    }
}
```

- `title` steht als Überschrift über dem Inhalt. TalkBack liest den Titel vor, sobald die Seite erscheint (`paneTitle`).
- `backTo` ist der Titel der Seite, zu der es zurückgeht. TalkBack liest „Zurück zu Nachrichten“. Fehlt `onBack`, warnt die Komponente beim Entwickeln.
- `updated` steht unter dem Titel. Ändert sich der Text, liest TalkBack ihn vor (`LiveRegionMode.Polite`).
- `onRefresh` bringt den Button „Aktualisieren“ und die Geste mit (`PullToRefreshBox`). Solange `refreshing` gilt, zeigt der Button den Ring.
- `state` hält die Stelle in der Liste fest, auch wenn jemand das Gerät dreht.
- Der Inhalt bleibt frei von Kamera, Leisten und Tastatur (`WindowInsets.safeDrawing`) und ist höchstens so breit, wie man gut lesen kann.
- Überschriften sind in einem `DbfScreen` eine Stufe kleiner als sonst.
- Zeilen, die nur etwas sagen, sind eine Description List (siehe [Paare von Name und Wert in Jetpack Compose](/komponenten/description-list#schnittstelle-jetpack-compose)).

Damit jeder Bereich seine Stelle behält, bekommt er seinen eigenen Speicher:

```kotlin
val places = rememberSaveableStateHolder()

DbfNavigation(
    current = model.area,
    onNavigate = { model.area = it },
    destinations = areas,
) {
    places.SaveableStateProvider(model.area) {
        AreaScreen(model.area)
    }
}
```

## In SwiftUI {#swiftui}

Auch auf iOS ist eine Seite ein `DbfScreen`. Er steht im `NavigationStack` eines Bereichs, und darum herum liegt die [Navigation in SwiftUI](/komponenten/navigation#schnittstelle-swiftui).

```swift
public struct DbfScreen<Content: View>: View {
    public init(
        _ title: LocalizedStringKey,
        updated: LocalizedStringKey? = nil,
        onRefresh: (() async -> Void)? = nil,
        @ViewBuilder content: () -> Content
    )
}
```

Eine Liste, die man aktualisieren kann:

```swift
DbfScreen(
    "Nachrichten",
    updated: "Stand: heute, 14:02 Uhr",
    onRefresh: model.refresh
) {
    ForEach(model.news) { message in
        NavigationLink(value: message) {
            DbfCollectionItem(
                message.title,
                facts: [message.date]
            )
        }
    }
}
```

- Grundlage ist eine `List` mit `.listStyle(.plain)`. Sie behält ihre Stelle, wenn jemand zurückkommt.
- Der Titel steht im Inhalt statt in der Leiste am oberen Rand. So hat auch ein langer Titel Platz. Für VoiceOver ist er eine Überschrift (`.accessibilityAddTraits(.isHeader)`).
- Als `.navigationTitle` bekommt das System den Titel trotzdem, für den Weg zurück. In der Leiste erscheint er nicht noch einmal (`.toolbar(removing: .title)`).
- `onRefresh` bringt den Button „Aktualisieren“ und die Geste mit (`.refreshable`).
- Ändert sich `updated`, sagt VoiceOver den neuen Text an (`AccessibilityNotification.Announcement`).
- Wie iOS den Weg zurück bei langen Titeln zeigt, ist auf einem Gerät noch zu prüfen.

## Quellen

- Apple (2026a): [Human Interface Guidelines: Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars){lang=en}.
- Apple (2026b): [Human Interface Guidelines: Settings](https://developer.apple.com/design/human-interface-guidelines/settings){lang=en}.
- Apple (2026c): [Human Interface Guidelines: Typography](https://developer.apple.com/design/human-interface-guidelines/typography){lang=en} – Fließtext wächst von 17 auf 53&#8239;pt.
- Franz, Wobbrock, Cheng, Findlater (2019): [<span lang="en">Perception and Adoption of Mobile Accessibility Features by Older Adults Experiencing Ability Changes</span> <span class="file-link-details">(PDF, 888&#8239;KB)</span>](https://par.nsf.gov/servlets/purl/10134436){.file-link}.
- Google (2026a): [Notification runtime permission](https://developer.android.com/develop/ui/compose/notifications/notification-permission){lang=en}. <span lang="en">Android Developers</span>.
- Google (2026b): [Settings](https://developer.android.com/design/ui/mobile/guides/patterns/settings){lang=en}. <span lang="en">Android Developers</span>.
- Google (2026c): [Navigation bar](https://m3.material.io/components/navigation-bar){lang=en}. <span lang="en">Material Design</span> – drei bis fünf Bereiche, kein Wischen zwischen ihnen und was ein zweites Tippen tut.
- Kendrick (2020): [Mobile Tutorials: Wasted Effort or Efficiency Boost?](https://www.nngroup.com/articles/mobile-tutorials/){lang=en}. <span lang="en">Nielsen Norman Group</span>.
- Rosala (2019): [3 Design Considerations for Effective Mobile-App Permission Requests](https://www.nngroup.com/articles/permission-requests/){lang=en}. <span lang="en">Nielsen Norman Group</span>.
- W3C (2026): [Understanding Success Criterion 1.3.4: Orientation](https://www.w3.org/WAI/WCAG22/Understanding/orientation.html){lang=en}.

Die Zeichnung in den Bildern hat ein Programm mit künstlicher Intelligenz (KI) gemacht.
