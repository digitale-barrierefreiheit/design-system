# @digitale-barrierefreiheit/css

The design system of [Digitale Barrierefreiheit e.V.](https://digitale-barrierefreiheit.org/) for websites and web apps, built with Tailwind CSS 4: design tokens, base styles, layout bricks, components and symbols.

What every class does, how it looks and when to use it, is explained in the manual (in German): <https://design.digitale-barrierefreiheit.org/>.

## Use it

The package is not on npm yet. Clone the [repository](https://github.com/digitale-barrierefreiheit/design-system) and install its folder, for example from a project beside it:

```sh
npm install tailwindcss ../design-system/packages/css
```

Import Tailwind CSS once, then this package:

```css
@import 'tailwindcss';
@import '@digitale-barrierefreiheit/css';
```

Your markup then uses the classes of the design system, not the utilities of Tailwind CSS:

```html
<label class="field-choice">
  <input class="field-checkbox" type="checkbox">
  Newsletter
</label>
```

- **Light and dark mode** follow the setting of the device. A switch on your page sets `data-dbf-color-scheme="light"` or `"dark"` on the `<html>` element.
- **More contrast:** people who have asked their device for it get stronger colors in both modes, and clearer signs on some controls. You do nothing for it. A button on your page switches these colors on for everybody else with `data-dbf-contrast="more"` on the `<html>` element.
- **Some components need a script** to be usable by everybody, for example so that Enter switches a switch. The Vue components bring it. For other websites the manual shows it on the page of the component.
- **Images from `data:` addresses:** the symbols are masks in the CSS. A Content Security Policy that restricts images needs `img-src 'self' data:`; the ring of the logo is a file of its own.
- **Typefaces and the ring** are files beside the CSS. A bundler such as Vite copies them. The command line of Tailwind CSS does not: put the folders `fonts/` and `motifs/` of this package beside your style sheet.

## Licence

MIT for the CSS. The typefaces and the symbols from Tabler Icons have licences of their own, and all rights to the ring of the logo are reserved, except for its use in five places of this package: see [LICENSE.md](LICENSE.md). No use may look as if it came from the association or as if the association endorsed it.
