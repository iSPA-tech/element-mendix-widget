# iSPA Element widgets for Mendix

Pluggable web widgets for Mendix Studio Pro, built on [iSPA Element](https://github.com/iSPA-tech/ispa-element). Each widget is a separate `.mpk` file that brings its own styles. It needs no theme module and no Tailwind CSS in your app.

| Widget | Widget ID | What it shows |
| --- | --- | --- |
| [iSPA Badge](#badge) | `tech.ispa.element.badge.Badge` | A small label in a status colour |
| [iSPA Timeline](#timeline) | `tech.ispa.element.timeline.Timeline` | Events in order, each with a dot on a line |

The widgets are built with the Mendix 11.16 widget tools and React 19. They have unit tests and run in Chromium with Mendix properties replaced by test values. They have not been checked in Studio Pro yet.

## Install

1. Build the widgets (see [Development](#development)).
2. Copy the `.mpk` file from `packages/<widget>/dist/<version>/` to the `widgets` folder of your Mendix app.
3. In Studio Pro, choose **App > Synchronize App Directory**.
4. Find the widget in the toolbox under **iSPA Element**.

Both widgets have to be inside a data container, such as a data view.

## Badge

| Property | Type | Description |
| --- | --- | --- |
| Text | Text template | The text of the badge |
| Colour | Expression, String | `'default'`, `'secondary'`, `'primary'`, `'success'`, `'warning'`, `'danger'` or `'info'`. Any other value shows as `'default'`. |
| Size | Enumeration | Small, Medium or Large |
| Show dot | Boolean | A dot before the text, in the colour of the text |
| On remove | Action | Adds a remove button. The action has to take the badge away, for example by deleting the object. The button is left out while the user may not run the action. |
| Name of the remove button | Text template | Read out by screen readers |

To colour a badge by status, use an expression such as:

```
if $currentObject/Status = Shop.OrderStatus.Paid then 'success' else 'warning'
```

## Timeline

| Property | Type | Description |
| --- | --- | --- |
| Data source | List | One object for each event, shown in the order of the data source |
| Title, Time, Text | Text template | The texts of an event |
| Colour | Expression, String | Colour of the dot: `'blue'`, `'green'`, `'red'`, `'gray'`, `'processing'`, `'success'`, `'warning'`, `'error'`, or a hex or rgb colour. Any other value shows as `'blue'`. |
| Content | Widgets | Widgets below the texts of each event |
| Follow the scroll | Boolean | The line fills and the events light up while the user scrolls past them. The colours of the events are not used then. For users who asked for less motion, all events are lit. |
| Name of the list | Text template | Read out by screen readers, for example "Order history" |
| Text without events | Text template | Shown when the data source has no objects |

## Colours

The widgets read their colours from CSS variables. Set a variable on `:root` in the styles of your app and it wins, whichever file loads first:

```css
:root {
  --color-primary: #c2410c;
  --color-primary-soft: #ffe4b5;
  --color-primary-ink: #7c2d12;
}
```

The same names exist for `success`, `warning`, `danger` and `info`. Text and lines use `--color-ink`, `--color-ink-muted`, `--color-surface` and `--color-border`. Font and font size come from the page.

Dark mode is on inside an element with the class `dark` or the attribute `data-theme="dark"`, usually `<html>`. A colour set on `:root` also applies there, so set its dark value on `.dark` as well.

## Development

You need Node.js 24 and pnpm 10.

```bash
pnpm install
pnpm build
pnpm lint
pnpm test
```

`pnpm build` writes each package to `packages/<widget>/dist/<version>/`.

## License

[MIT](LICENSE)
