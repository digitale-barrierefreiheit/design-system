/**
 * What people paste into a Rich Text Editor or drag onto it (docs/komponenten/rich-text-editor.md, D-109), in every
 * engine: from Word, PowerPoint, Google Docs, mails and websites come headings, lists, links and bold words, whatever
 * these programs write for them, and nothing that nobody meant to publish, such as a comment; an address becomes a link
 * or makes one; and a picture stays out, says so to screen readers and changes nothing. What another editor has stored
 * takes the same way, with its languages and its links to places in the text, and a message warns before that.
 *
 * @module
 */
import { expect, type Page } from '@playwright/test'
import {
  FIELD_WITH_MORE,
  heard,
  marked,
  openEditor,
  select,
  sentText,
  settled,
  textOf,
} from './rich-text-editor'

/** What lies in a clipboard or is dragged: HTML, the same words as plain text, and the names of files. */
interface Contents {
  html?: string
  text?: string
  files?: string[]
}

/**
 * Hands something to the text as the browser does, with an event that carries it, so that everything from there on is
 * the editor's own.
 *
 * @returns Whether the editor has taken it. Otherwise the browser would do so, and show a file in the place of the page.
 */
const hand = (page: Page, kind: 'paste' | 'drop', contents: Contents): Promise<boolean> =>
  textOf(page).evaluate(
    (element, { kind, html, text, files = [] }) => {
      const data = new DataTransfer()
      const words = () => new DOMParser().parseFromString(html!, 'text/html').body.textContent
      if (html) data.setData('text/html', html)
      if (text || html) data.setData('text/plain', text ?? words())
      for (const name of files) {
        const type = name.endsWith('.pdf') ? 'application/pdf' : 'image/png'
        data.items.add(new File(['x'], name, { type }))
      }
      const { left, top } = element.firstElementChild!.getBoundingClientRect()
      const place = { clientX: left + 4, clientY: top + 4 }
      const isPasted = kind === 'paste'
      const event = new (isPasted ? ClipboardEvent : DragEvent)(kind, {
        ...place,
        bubbles: true,
        cancelable: true,
      })
      // Not every browser takes the contents from a script that makes the event.
      Object.defineProperty(event, isPasted ? 'clipboardData' : 'dataTransfer', { value: data })
      return !element.dispatchEvent(event)
    },
    { kind, ...contents },
  )

/** An entry of a list as Word on a computer writes it: a paragraph with the number of its list, its level and a sign. */
const wordEntry = (list: number, level: number, sign: string, words: string): string =>
  `<p class=MsoListParagraphCxSpMiddle style='text-indent:-18.0pt;mso-list:l${list} level${level} lfo1'><![if !supportLists]><span style='font-family:Symbol'><span style='mso-list:Ignore'>${sign}<span style='font:7.0pt "Times New Roman"'>&nbsp;&nbsp;&nbsp; </span></span></span><![endif]>${words}<o:p></o:p></p>\n`

/** A paragraph as Word in the browser writes it, and an entry, which is a list of its own there. */
const webParagraph = (words: string, attributes = ''): string =>
  `<p class="Paragraph SCXW1 BCX0" ${attributes}><span class="TextRun"><span class="NormalTextRun">${words}</span></span><span class="EOP" data-ccp-props="{}">&nbsp;</span></p>`
const webEntry = (name: 'ul' | 'ol', start: number, level: number, words: string): string =>
  `<div class="ListContainerWrapper SCXW1 BCX0"><${name} role="list" start="${start}"><li data-aria-level="${level}" role="listitem" class="OutlineElement Ltr">${webParagraph(words)}</li></${name}></div>`

/** A line of a slide as PowerPoint writes it, a bullet or a number before it. */
const slideEntry = (kind: string, sign: string, words: string, level = ''): string =>
  `<div ${level} style='text-indent:-.25in'><span style='font-size:18.0pt'><span style='mso-special-format:${kind};font-family:Arial'>${sign}</span></span><span style='font-size:18.0pt'>${words}</span></div>\n`

const list = (name: 'ul' | 'ol', ...entries: string[]): string =>
  `<${name}>${entries.map((words) => `<li><p>${words}</p></li>`).join('')}</${name}>`

/** What people copy elsewhere, and what comes into the text. */
const COPIES: Record<string, [html: string, text: string]> = {
  'a website': [
    '<h1 style="color:red">Titel</h1><p style="text-align:center"><span style="font-size:30px;color:#777">Grau</span> und <b>fett</b>, <i>kursiv</i>, <u>unterstrichen</u>.</p><h3>Teil</h3><p><a href="javascript:alert(1)">böse</a> <a href="https://www.w3.org/" target="_blank" class="x">gut</a></p><img src="x.png" alt="Bild"><blockquote>Zitat</blockquote><pre>Code</pre><script>alert(1)</script>',
    '<h2>Titel</h2><p>Grau und <strong>fett</strong>, kursiv, unterstrichen.</p><h3>Teil</h3><p>böse <a href="https://www.w3.org/">gut</a></p><p>Zitat</p><p>Code</p>',
  ],
  'headings that begin at level 3': [
    '<h3>Eins</h3><p>Text</p><h4>Tiefer</h4><p>Text</p><h5>Noch tiefer</h5><h3>Zwei</h3>',
    '<h2>Eins</h2><p>Text</p><h3>Tiefer</h3><p>Text</p><h3>Noch tiefer</h3><h2>Zwei</h2>',
  ],
  'bold words in a heading': ['<h2>Ein <b>fettes</b> Wort</h2>', '<h2>Ein fettes Wort</h2>'],
  'words that stand below each other without a space': [
    '<a href="https://www.w3.org/"><span style="display: block;">Titel</span><span style="color: red; display: block;">Untertitel</span></a>',
    '<p><a href="https://www.w3.org/">Titel Untertitel</a></p>',
  ],
  'a drawing with words in it': [
    '<p>Ein <svg viewBox="0 0 9 9"><text>Logo</text></svg>Bild</p>',
    '<p>Ein Bild</p>',
  ],
  'a link around several blocks': [
    '<a href="https://www.w3.org/"><h3>Titel</h3><div>Text</div></a>',
    '<h2><a href="https://www.w3.org/">Titel</a></h2><p><a href="https://www.w3.org/">Text</a></p>',
  ],
  'a link to a place that stays behind': [
    '<p><a href="#anfahrt">Anfahrt</a> und <a href="https://www.w3.org/#x">mehr</a></p>',
    '<p>Anfahrt und <a href="https://www.w3.org/#x">mehr</a></p>',
  ],
  'one of our own pages': [
    '<p>10<span class="thousands-separator"></span>670 Nutzer<span class="gender-colon"></span>innen <a href="https://www.w3.org/">lesen<span class="visually-hidden"> (externer Link)</span></a> mit.</p>',
    '<p>10.670 Nutzer:innen <a href="https://www.w3.org/">lesen</a> mit.</p>',
  ],
  'a mail, whose lines stand in no paragraph': [
    'Hallo Mira,<div><br></div><div>die Seite ist fertig.</div><div><br></div>Gruß<br>Tom<br><br>Digitales Museum<br>&nbsp;<br><b>Neu:<br><br>Führungen</b>',
    '<p>Hallo Mira,</p><p>die Seite ist fertig.</p><p>Gruß<br>Tom</p><p>Digitales Museum</p><p><strong>Neu:</strong></p><p><strong>Führungen</strong></p>',
  ],
  'blocks with nothing between them': [
    'Eins<div></div>Zwei<p>&nbsp;</p>Drei<h2></h2>Vier<ul><li></li></ul>Fünf<hr>Sechs',
    '<p>Eins</p><p>Zwei</p><p>Drei</p><p>Vier</p><p>Fünf</p><p>Sechs</p>',
  ],
  'a list in a list': [
    '<ul><li>eins<ul><li>innen<ul><li>tief</li></ul></li></ul></li><li>zwei</li></ul><p>danach</p>',
    `${list('ul', 'eins', 'innen', 'tief', 'zwei')}<p>danach</p>`,
  ],
  'two lists in one entry': [
    '<ul><li>eins<ul><li>innen</li></ul><ol><li>noch eins</li></ol></li><li>zwei</li></ul>',
    list('ul', 'eins', 'innen', 'noch eins', 'zwei'),
  ],
  'an entry that holds only a list': [
    '<ol><li>eins</li><li style="list-style: none"><ol><li>innen</li></ol></li><li>zwei</li></ol>',
    list('ol', 'eins', 'innen', 'zwei'),
  ],
  'words behind a list in an entry': [
    '<ol><li>Nimm den Bus:<ul><li>Linie 36</li></ul> Steig am Markt aus.</li>\n<li>Geh los<ul><li>links</li></ul>\n</li></ol>',
    list('ol', 'Nimm den Bus:', 'Linie 36', 'Steig am Markt aus.', 'Geh los', 'links'),
  ],
  'cards, which are a list': [
    '<ul><li><h3>Museum</h3><p>Mit Führung</p></li><li><h3>Bücherei</h3><p>Mit Café</p></li></ul>',
    '<h2>Museum</h2><p>Mit Führung</p><h2>Bücherei</h2><p>Mit Café</p>',
  ],
  'one of these cards alone': [
    '<li><h3>Museum</h3><p>Mit Führung</p></li>',
    '<h2>Museum</h2><p>Mit Führung</p>',
  ],
  'a heading between two entries': [
    '<ol><li>eins</li><li><h2>Titel</h2></li><li>zwei</li><li>drei</li></ol>',
    `${list('ol', 'eins')}<h2>Titel</h2>${list('ol', 'zwei', 'drei')}`,
  ],
  'entries without their list': ['<li>eins</li><li>zwei</li>', list('ul', 'eins', 'zwei')],
  'a list with numbers of its own': [
    '<ol start="3" type="a"><li>drei</li><li>vier</li></ol>',
    list('ol', 'drei', 'vier'),
  ],
  'two lists with numbers': [
    '<ol><li>eins</li></ol><ol><li>noch eins</li></ol>',
    `${list('ol', 'eins')}${list('ol', 'noch eins')}`,
  ],
  'a date at the start of a line': [
    '<p>1. Januar 2027: Neujahr</p>',
    '<p>1. Januar 2027: Neujahr</p>',
  ],
  'a table': [
    '<table><caption>Führungen</caption><thead><tr><th>Tag</th><th>Uhrzeit</th></tr></thead><tbody><tr><td>Montag</td><td>18 Uhr</td></tr><tr><td></td><td></td></tr></tbody></table>',
    '<p>Führungen</p><p>Tag; Uhrzeit</p><p>Montag; 18 Uhr</p>',
  ],
  'a table whose cells hold several lines': [
    '<table><tr><td>Montag<br>und Dienstag</td><td><p>18 Uhr</p><p>20 Uhr</p></td><td><ul><li>Saal</li><li>Hof</li></ul></td></tr></table>',
    '<p>Montag und Dienstag; 18 Uhr 20 Uhr; Saal Hof</p>',
  ],
  'a table from Word, whose cells hold line breaks around a paragraph': [
    '<table class=MsoTableGrid>\n <tr>\n  <td>\n  <p class=MsoNormal>Montag<o:p></o:p></p>\n  </td>\n  <td>\n  <p class=MsoNormal>18 Uhr<o:p></o:p></p>\n  </td>\n </tr>\n</table>',
    '<p>Montag; 18 Uhr</p>',
  ],
  'a table with a link and bold words': [
    '<table><tbody><tr><th>Montag</th><td><a href="https://www.w3.org/">18 Uhr</a></td><td><b>Saal</b></td></tr></tbody></table>',
    '<p>Montag; <a href="https://www.w3.org/">18 Uhr</a>; <strong>Saal</strong></p>',
  ],
  'a table with a style sheet in a cell': [
    '<table><tr><th><style>.x{color:red}</style>Ort</th><td>Nürnberg</td></tr></table>',
    '<p>Ort; Nürnberg</p>',
  ],
  'a table that is only a frame': [
    '<table><tr><td><h2>Titel</h2><p>Eine <b>Zeile</b><br>und noch eine</p><ul><li>eins</li></ul></td></tr></table>',
    `<h2>Titel</h2><p>Eine <strong>Zeile</strong><br>und noch eine</p>${list('ul', 'eins')}`,
  ],
  'lines of code': ['<pre>eins\n  zwei</pre>', '<p>eins<br>zwei</p>'],
  'a video with words for browsers that show none': [
    '<p>Vorher</p><video controls><p>Dein Browser zeigt kein Video.</p></video><p>Nachher</p>',
    '<p>Vorher</p><p>Nachher</p>',
  ],
  Word: [
    `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta name=Generator content="Microsoft Word 15"><style><!-- p.MsoNormal {font-size:11.0pt} --></style></head><body lang=DE><!--StartFragment--><h1><span style='mso-fareast-font-family:"Times New Roman"'>Aus Word<o:p></o:p></span></h1><p class=MsoNormal><o:p>&nbsp;</o:p></p><p class=MsoNormal>Ein <b>fettes</b> <span lang=EN-US>Tooltip</span>.<o:p></o:p></p><h2 style='mso-list:l3 level1 lfo4'><![if !supportLists]><span style='mso-list:Ignore'>1<span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; </span></span><![endif]>Ort</h2><p class=MsoNormal>Saal:<span style='mso-tab-count:1'>&nbsp;&nbsp;&nbsp;&nbsp; </span>oben</p><p class=MsoNormal style='mso-list:none'>Ende</p>${wordEntry(0, 1, '·', 'Punkt')}${wordEntry(0, 1, '·', 'Noch einer')}<!--EndFragment--></body></html>`,
    `<h2>Aus Word</h2><p>Ein <strong>fettes</strong> Tooltip.</p><h3>1 Ort</h3><p>Saal: oben</p><p>Ende</p>${list('ul', 'Punkt', 'Noch einer')}`,
  ],
  'lists from Word, with deeper entries': [
    `${wordEntry(0, 1, '·', 'eins')}${wordEntry(0, 2, 'o', 'innen')}${wordEntry(0, 1, '·', 'zwei')}<p class=MsoNormal>dazwischen</p>${wordEntry(1, 1, '1.', 'drei')}${wordEntry(1, 2, '1.1', 'innen')}${wordEntry(2, 3, '§', 'tief')}${wordEntry(1, 1, '2.', 'vier')}`,
    `${list('ul', 'eins', 'innen', 'zwei')}<p>dazwischen</p>${list('ol', 'drei', 'innen', 'tief', 'vier')}`,
  ],
  'two lists from Word, one right behind the other': [
    `${wordEntry(1, 1, '1.', 'eins')}${wordEntry(1, 1, '2.', 'zwei')}${wordEntry(2, 1, 'a)', 'noch eins')}${wordEntry(2, 1, 'b)', 'noch zwei')}${wordEntry(3, 1, 'o', 'Punkt')}`,
    `${list('ol', 'eins', 'zwei')}${list('ol', 'noch eins', 'noch zwei')}${list('ul', 'Punkt')}`,
  ],
  'a frame from Word with a list in it': [
    `<table class=MsoTableGrid><tr><td><p class=MsoNormal>Drei Tipps</p>${wordEntry(1, 1, '1.', 'eins')}${wordEntry(1, 1, '2.', 'zwei')}<p class=MsoNormal>Ende</p></td></tr></table>`,
    `<p>Drei Tipps</p>${list('ol', 'eins', 'zwei')}<p>Ende</p>`,
  ],
  'comments and struck-out words from Word': [
    `<p class=MsoNormal><a style='mso-comment-reference:MT_1;mso-comment-date:20270104T1200'>Der Eintritt ist frei.</a><span class=MsoCommentReference><span style='font-size:8.0pt'><![if !supportAnnotations]><a class=msocomanchor id="_anchor_1" href="#_msocom_1" name="_msoanchor_1">[MT1]</a><![endif]><span style='mso-special-character:comment'>&nbsp;</span></span></span> Wir öffnen am <s>Montag</s> <del>Dienstag</del> <span style='text-decoration:line-through'>Mittwoch</span> Freitag.<a class=msocomanchor href="#_msocom_2" name="_msoanchor_2">[MT2]</a></p><div style='mso-element:comment-list'><![if !supportAnnotations]><hr class=msocomoff align=left size=1 width="33%"><![endif]><div style='mso-element:comment'><div id="_com_1" class=msocomtxt><p class=MsoCommentText>Stimmt das noch?</p></div></div></div>`,
    '<p>Der Eintritt ist frei. Wir öffnen am Freitag.</p>',
  ],
  'Word in the browser': [
    `<div class="OutlineElement Ltr">${webParagraph('Titel', 'role="heading" aria-level="1"')}</div><div class="OutlineElement Ltr">${webParagraph('Ein Absatz')}</div><div class="OutlineElement Ltr">${webParagraph('<span data-ccp-parastyle="heading 2">Teil</span>')}</div>${webEntry('ul', 1, 1, 'eins')}${webEntry('ul', 1, 2, 'innen')}${webEntry('ul', 1, 1, 'zwei')}${webEntry('ol', 1, 1, 'drei')}${webEntry('ol', 1, 2, 'innen')}${webEntry('ol', 2, 1, 'vier')}${webEntry('ol', 1, 1, 'noch eins')}`,
    `<h2>Titel</h2><p>Ein Absatz</p><h3>Teil</h3>${list('ul', 'eins', 'innen', 'zwei')}${list('ol', 'drei', 'innen', 'vier')}${list('ol', 'noch eins')}`,
  ],
  'headings with numbers from Word in the browser': [
    `<ol start="1"><li>${webParagraph('Ort', 'role="heading" aria-level="1"')}</li></ol>${webParagraph('Im Saal')}<ol start="2"><li>${webParagraph('Zeit', 'role="heading" aria-level="1"')}</li></ol>`,
    '<h2>Ort</h2><p>Im Saal</p><h2>Zeit</h2>',
  ],
  PowerPoint: [
    `<div class=T style='text-align:left'><span>Drei Tipps</span></div>${slideEntry('bullet', '•', 'eins')}${slideEntry('bullet', 'Ø', 'innen', 'class=O1')}${slideEntry('bullet', '•', 'zwei')}${slideEntry('bullet', '•', '')}${slideEntry('"numbullet3\\,1"', '1.', 'drei')}${slideEntry('"numbullet9\\,1"', 'a)', 'innen', 'class=O1')}${slideEntry('"numbullet3\\,1"', '2.', 'vier')}${slideEntry('"numbullet9\\,1"', 'a)', 'andere')}`,
    `<p>Drei Tipps</p>${list('ul', 'eins', 'innen', 'zwei')}${list('ol', 'drei', 'innen', 'vier')}${list('ol', 'andere')}`,
  ],
  'Google Docs': [
    `<html>\n<body>\n<!--StartFragment--><meta charset='utf-8'><b style="font-weight:normal;" id="docs-internal-guid-1"><h1 dir="ltr" style="line-height:1.38"><span style="font-size:20pt;font-weight:400">Titel</span></h1><br><p dir="ltr"><span style="font-weight:400">Text und </span><span style="font-weight:700">fett</span></p><br><ul><li dir="ltr" aria-level="1"><p dir="ltr" role="presentation"><span style="font-weight:400">eins</span></p></li><ul><li dir="ltr" aria-level="2"><p dir="ltr" role="presentation"><span style="font-weight:400">innen</span></p></li></ul></ul></b><br class="Apple-interchange-newline"><!--EndFragment-->\n</body>\n</html>`,
    `<h2>Titel</h2><p>Text und <strong>fett</strong></p>${list('ul', 'eins', 'innen')}`,
  ],
  'a word from Google Docs': [
    `<!--StartFragment--><b style="font-weight:normal;" id="docs-internal-guid-2"><span>Bild</span></b><br class="Apple-interchange-newline"><!--EndFragment-->`,
    '<p>Bild</p>',
  ],
  'this editor': [
    '<p data-pm-slice="1 1 []">Ein <span lang="en">Tooltip</span></p>',
    '<p>Ein <span lang="en">Tooltip</span></p>',
  ],
  'another editor of the same kind, which has tables': [
    '<table data-pm-slice="1 1 []"><tbody><tr><td><p>Montag</p></td><td><p>18 Uhr</p></td></tr></tbody></table>',
    '<p>Montag; 18 Uhr</p>',
  ],
  'a list in a list from such an editor': [
    '<ul data-pm-slice="3 3 []"><li><p>eins</p><ol><li><p>innen</p></li></ol></li><li><p>zwei</p></li></ul>',
    list('ul', 'eins', 'innen', 'zwei'),
  ],
  'struck-out words from such an editor': [
    '<h1 data-pm-slice="1 1 []">Titel</h1><h2>Teil</h2><p>Am <s>Montag</s> Dienstag</p>',
    '<h2>Titel</h2><h3>Teil</h3><p>Am Dienstag</p>',
  ],
}

/** What another editor has stored, and what this one makes of it. */
const OLD_PARTS: Record<string, [stored: string, text: string]> = {
  'a list in a list': [
    '<ol><li>eins<ul><li>innen</li></ul></li><li>zwei</li></ol>',
    list('ol', 'eins', 'innen', 'zwei'),
  ],
  'two paragraphs in an entry': [
    '<ul><li><p>eins</p><p>noch eins</p></li><li><p>zwei</p></li></ul>',
    list('ul', 'eins', 'noch eins', 'zwei'),
  ],
  'a heading in an entry': [
    '<ul><li><h3>Titel</h3><p>Text</p></li><li>zwei</li></ul>',
    `<h2>Titel</h2><p>Text</p>${list('ul', 'zwei')}`,
  ],
  'a table': [
    '<table><tbody><tr><td>Montag</td><td><a href="https://www.w3.org/">18 Uhr</a></td></tr><tr><td>Dienstag</td><td>20 Uhr</td></tr></tbody></table>',
    '<p>Montag; <a href="https://www.w3.org/">18 Uhr</a></p><p>Dienstag; 20 Uhr</p>',
  ],
  'terms and what they mean': [
    '<dl><dt>Ort</dt><dd>Nürnberg</dd></dl>',
    '<p>Ort</p><p>Nürnberg</p>',
  ],
  'an area that unfolds': [
    '<details><summary>Mehr</summary>Text</details>',
    '<p>Mehr</p><p>Text</p>',
  ],
  'a picture with a caption': [
    '<figure><img src="fest.jpg" alt="Fest"><figcaption>Unser Fest</figcaption></figure>',
    '<p>Unser Fest</p>',
  ],
  'other languages': [
    '<p lang="en">Rich <em lang="fr">mot</em></p><ul lang="en"><li>one</li></ul><div lang="en">two</div>',
    '<p><span lang="en">Rich </span><span lang="fr">mot</span></p><ul><li><p><span lang="en">one</span></p></li></ul><p><span lang="en">two</span></p>',
  ],
  'signs that our pages draw': [
    '<p>10<span class="thousands-separator"></span>670 Nutzer<span class="gender-colon"></span>innen</p>',
    '<p>10.670 Nutzer:innen</p>',
  ],
  'a link to a place in the same text': [
    '<p><a href="#anfahrt">Anfahrt</a></p><hr>',
    '<p><a href="#anfahrt">Anfahrt</a></p>',
  ],
  'a place to which links lead': [
    '<h2 id="anfahrt">Anfahrt</h2><p>Mit dem Bus</p>',
    '<h2>Anfahrt</h2><p>Mit dem Bus</p>',
  ],
  'a place with a name': ['<p><a name="bus"></a>Mit dem Bus</p>', '<p>Mit dem Bus</p>'],
  'a paragraph in another language': [
    '<p lang="en">Rich text</p>',
    '<p><span lang="en">Rich text</span></p>',
  ],
  'a list that goes on': ['<ol start="3"><li>drei</li></ol>', list('ol', 'drei')],
  'a number of its own': ['<ol><li value="5">fünf</li></ol>', list('ol', 'fünf')],
  'letters in the place of numbers': ['<ol type="a"><li>eins</li></ol>', list('ol', 'eins')],
  'three levels of headings': [
    '<h1>Titel</h1><h2>Teil</h2><h3>Tiefer</h3>',
    '<h2>Titel</h2><h3>Teil</h3><h3>Tiefer</h3>',
  ],
}

/** The same for what this editor would store in other words: nothing gets lost there. */
const FITTING_PARTS: Record<string, [stored: string, text: string]> = {
  'comments of a program': ['<!-- wp:paragraph --><p>Hallo</p>', '<p>Hallo</p>'],
  'words without a paragraph': ['eins<br>zwei', '<p>eins<br>zwei</p>'],
  'the language of the page': [
    '<p lang="de">Ein <span lang="DE-AT" style="color: red">Wort</span></p>',
    '<p>Ein Wort</p>',
  ],
}

/** Plain text, and what comes into the text. */
const PLAIN_COPIES: [plain: string, text: string][] = [
  ['1. Januar 2027: Neujahr', '<p>1. Januar 2027: Neujahr</p>'],
  ['- eins\n- zwei', '<p>- eins</p><p>- zwei</p>'],
  ['eins\n\n\nzwei', '<p>eins</p><p>zwei</p>'],
  ['**wichtig** und # Titel', '<p>**wichtig** und # Titel</p>'],
  ['Mehr auf www.w3.org', '<p>Mehr auf <a href="https://www.w3.org">www.w3.org</a></p>'],
  ['https://www.w3.org/', '<p><a href="https://www.w3.org/">https://www.w3.org/</a></p>'],
  [
    'Siehe AGENTS.md, z.B. Nr.12 auf https://www.w3.org/WAI/ oder name@example.org',
    '<p>Siehe AGENTS.md, z.B. Nr.12 auf <a href="https://www.w3.org/WAI/">https://www.w3.org/WAI/</a> oder <a href="mailto:name@example.org">name@example.org</a></p>',
  ],
]

/** Puts a text into the editor, with nothing marked and nothing to take back. */
const begin = (page: Page, html = '<p></p>'): Promise<void> =>
  textOf(page).evaluate((element, html) => {
    const { editor } = element as unknown as { editor: any }
    editor.chain().setMeta('addToHistory', false).setContent(html).setTextSelection(1).run()
    editor.view.focus()
  }, html)

/**
 * What somebody pastes keeps headings, lists, links and bold words, in the shape that this editor has for them, and
 * nothing else.
 *
 * @param page - The page.
 */
export async function checkEditorPasting(page: Page): Promise<void> {
  await openEditor(page, { field: FIELD_WITH_MORE })
  const copies = [
    ...Object.entries(COPIES).map(([source, [html, text]]) => ({ source, held: { html }, text })),
    ...PLAIN_COPIES.map(([text, result]) => ({ source: text, held: { text }, text: result })),
  ]
  for (const { source, held, text } of copies) {
    await begin(page)
    expect(await hand(page, 'paste', held), source).toBe(true)
    expect(await sentText(page), source).toBe(text)
  }

  // What somebody copies in this editor stays as it is.
  const own = `<h2>Titel</h2><p>Ein <a href="https://www.w3.org/">Link ins <span lang="en">Web</span></a><br>und <strong>mehr</strong></p><h3>Teil</h3>${list('ol', 'eins', 'zwei')}<p>Ende</p>`
  await begin(page, own)
  await page.keyboard.press('ControlOrMeta+a')
  const html = await textOf(page).evaluate((element) => {
    const data = new DataTransfer()
    const event = new ClipboardEvent('copy', { bubbles: true, cancelable: true })
    Object.defineProperty(event, 'clipboardData', { value: data })
    element.dispatchEvent(event)
    return data.getData('text/html')
  })
  expect(html).toContain('data-pm-slice')
  await begin(page)
  await hand(page, 'paste', { html })
  expect(await sentText(page), 'its own text').toBe(own)
}

/**
 * What another editor has stored loses no word, stays as it was until somebody changes it, and a message says before
 * that what does not fit.
 *
 * @param page - The page.
 */
export async function checkEditorOldParts(page: Page): Promise<void> {
  const warning = page.locator('.field > .notice-warning')
  for (const [parts, isOld] of [
    [OLD_PARTS, true],
    [FITTING_PARTS, false],
  ] as const)
    for (const [what, [stored, text]] of Object.entries(parts)) {
      await openEditor(page, { text: stored })
      await expect(warning, what).toBeVisible({ visible: isOld })
      expect(await sentText(page), `${what}, as it was`).toBe(stored)
      expect(await textOf(page).evaluate((element: any) => element.editor.getHTML()), what).toBe(
        text,
      )
    }
}

/**
 * An address becomes a link, or makes one out of the words that are marked. One that stands there already gives way to
 * it. Pasting is a step of its own.
 *
 * @param page - The page.
 */
export async function checkEditorPastedAddresses(page: Page): Promise<void> {
  await openEditor(page)
  const { keyboard } = page
  const [old, other] = ['https://alt.example/', 'https://neu.example/']
  const link = (words: string) => `<a href="${other}">${words}</a>`
  const same = `<a href="${old}">${old}</a>`
  for (const { text, marks, result, says } of [
    { text: 'Ein Bild hier', marks: 'Bild', result: `Ein ${link('Bild')} hier`, says: 'eingefügt' },
    { text: `Bei ${old} hier`, marks: old, result: `Bei ${link(other)} hier`, says: 'eingefügt' },
    { text: `Bei ${same} hier`, marks: old, result: `Bei ${link(other)} hier`, says: 'eingefügt' },
  ]) {
    await begin(page, `<p>${text}</p>`)
    await select(page, `|${marks}`, `${marks}|`)
    expect(await hand(page, 'paste', { text: other }), text).toBe(true)
    expect(await sentText(page), text).toBe(`<p>${result}</p>`)
    await expect(heard(page), text).toHaveText(`Link ${says}.`)
    // Whoever goes on writes behind the link and replaces nothing. „Rückgängig“ takes that away, and only then the link.
    await keyboard.type('!')
    expect(await sentText(page), text).toBe(`<p>${result.replace('</a>', '</a>!')}</p>`)
    await keyboard.press('ControlOrMeta+z')
    expect(await sentText(page), `${text}, a step back`).toBe(`<p>${result}</p>`)
    await keyboard.press('ControlOrMeta+z')
    expect(await sentText(page), `${text}, two steps back`).toBe(`<p>${text}</p>`)
  }

  // It takes the place of several paragraphs, because nobody wants all of them to be links.
  await begin(page, '<p>eins</p><p>zwei</p>')
  await select(page, '|eins', 'zwei|')
  expect(await hand(page, 'paste', { text: other })).toBe(true)
  expect(await sentText(page)).toBe(`<p>${link(other)}</p>`)

  // Also where somebody types right before and right behind it, faster than the editor would part two steps itself.
  await begin(page, '<p>Bei</p>')
  await textOf(page).evaluate(
    (element, [old, other]) => {
      const { editor } = element as unknown as { editor: any }
      const { view } = editor
      const type = (words: string) => view.dispatch(view.state.tr.insertText(words))
      editor.commands.setTextSelection(4)
      type(` ${old}`)
      editor.commands.setTextSelection({ from: 5, to: 5 + old.length })
      const data = new DataTransfer()
      data.setData('text/plain', other)
      const event = new ClipboardEvent('paste', { bubbles: true, cancelable: true })
      Object.defineProperty(event, 'clipboardData', { value: data })
      element.dispatchEvent(event)
      type('!')
    },
    [old, other],
  )
  for (const words of [`Bei ${link(other)}!`, `Bei ${link(other)}`, `Bei ${old}`, 'Bei']) {
    expect(await sentText(page), 'one step after the other').toBe(`<p>${words}</p>`)
    await keyboard.press('ControlOrMeta+z')
  }
}

/**
 * A picture stays out. Whoever sees notices that, and screen readers say how many are missing. A picture alone changes
 * nothing, also where words are marked, and no browser shows a dropped file in the place of the page.
 *
 * @param page - The page.
 */
export async function checkEditorLostPictures(page: Page): Promise<void> {
  const image = '<img src="data:image/png;base64,eA==" alt="Zwei Menschen">'
  const text = '<p>Ein Bild hier</p>'
  const one = 'Das Bild ist nicht mitgekommen.'
  const two = '2 Bilder sind nicht mitgekommen.'
  const cases: { kind: 'paste' | 'drop'; held: Contents; result: string; says: string }[] = [
    { kind: 'paste', held: { html: '<p>Foto</p>' }, result: '<p>Ein Foto hier</p>', says: '' },
    { kind: 'paste', held: { html: `Foto${image}` }, result: '<p>Ein Foto hier</p>', says: one },
    {
      kind: 'paste',
      held: { html: `${image}Foto${image}` },
      result: '<p>Ein Foto hier</p>',
      says: two,
    },
    { kind: 'paste', held: { html: image }, result: text, says: one },
    { kind: 'paste', held: { files: ['foto.png'] }, result: text, says: one },
    { kind: 'drop', held: { files: ['foto.png'] }, result: text, says: one },
    { kind: 'drop', held: { files: ['foto.png', 'plan.png'] }, result: text, says: two },
    {
      kind: 'paste',
      held: { files: ['plan.pdf'] },
      result: text,
      says: 'Die Datei ist nicht mitgekommen.',
    },
    {
      kind: 'drop',
      held: { files: ['foto.png', 'plan.pdf'] },
      result: text,
      says: '2 Dateien sind nicht mitgekommen.',
    },
  ]
  for (const { kind, held, result, says } of cases) {
    await openEditor(page, { text })
    await select(page, '|Bild', 'Bild|')
    const what = `${kind}: ${JSON.stringify(held)}`
    expect(await hand(page, kind, held), what).toBe(true)
    expect(await sentText(page), what).toBe(result)
    if (result === text) expect(await marked(page), what).toBe('Bild')
    await settled(page)
    expect(await heard(page).textContent(), what).toBe(says)
  }
}
