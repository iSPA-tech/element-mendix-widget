# iSPA Element widgets for Mendix

Pluggable web widgets for Mendix Studio Pro, built on [iSPA Element](https://github.com/iSPA-tech/ispa-element). Each widget is a separate `.mpk` file that brings its own styles. It needs no theme module and no Tailwind CSS in your app.

| Widget | Widget ID | What it shows |
| --- | --- | --- |
| [iSPA Action Bar](#action-bar) | `tech.ispa.element.actionbar.ActionBar` | A bar at the bottom of the window with a message and buttons |
| [iSPA Alert](#alert) | `tech.ispa.element.alert.Alert` | A message in a status colour that can be dismissed |
| [iSPA Badge](#badge) | `tech.ispa.element.badge.Badge` | A small label in a status colour |
| [iSPA Card](#card) | `tech.ispa.element.card.Card` | A box with a title bar around other widgets |
| [iSPA Countdown](#countdown) | `tech.ispa.element.countdown.Countdown` | The time left until a date |
| [iSPA Date Picker](#date-picker) | `tech.ispa.element.datepicker.DatePicker` | A field for a day, week, month, quarter or year |
| [iSPA Descriptions](#descriptions) | `tech.ispa.element.descriptions.Descriptions` | Labels and values in columns |
| [iSPA Drawer](#drawer) | `tech.ispa.element.drawer.Drawer` | A panel that slides in over the page |
| [iSPA Popover](#popover) | `tech.ispa.element.popover.Popover` | A panel beside a button, on click or hover |
| [iSPA Steps](#steps) | `tech.ispa.element.steps.Steps` | How far a process is, such as an approval |
| [iSPA Timeline](#timeline) | `tech.ispa.element.timeline.Timeline` | Events in order, each with a dot on a line |
| [iSPA Tree](#tree) | `tech.ispa.element.tree.Tree` | Nested objects that open and close, with selection |

The widgets are built with the Mendix 11.16 widget tools and React 19. They have unit tests and run in Chromium with Mendix properties replaced by test values. They have not been checked in Studio Pro yet.

## Install

1. Build the widgets (see [Development](#development)).
2. Copy the `.mpk` file from `packages/<widget>/dist/<version>/` to the `widgets` folder of your Mendix app.
3. In Studio Pro, choose **App > Synchronize App Directory**.
4. Find the widget in the toolbox under **iSPA Element**.

The widgets have to be inside a data container, such as a data view.

## Action Bar

| Property | Type | Description |
| --- | --- | --- |
| Show | Expression, Boolean | The bar is shown while this is true, for example while a form has changes |
| Message | Text template | |
| Buttons | Widgets | At the end of the bar |

The bar stays at the bottom of the window and lies over the page. Leave some room below the last widget of the page.

## Alert

| Property | Type | Description |
| --- | --- | --- |
| Colour | Expression, String | `'default'`, `'info'`, `'success'`, `'warning'` or `'danger'`. Any other value shows as `'default'`. |
| Title, Text | Text template | |
| Content | Widgets | Below the text |
| Buttons | Widgets | At the end of the message |
| Show icon, Coloured edge | Boolean | |
| Can be dismissed | Boolean | The message ends with a button that hides it. It shows again when the page opens again. |
| On dismiss | Action | Runs after the message is hidden, for example to remember that the user has read it |
| Name of the dismiss button | Text template | Read out by screen readers |

Screen readers read a `'warning'` or `'danger'` alert out at once, and the others when they are free.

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

## Card

| Property | Type | Description |
| --- | --- | --- |
| Title | Text template | |
| End of the title bar | Widgets | At the right of the title, such as a link |
| Content | Widgets | |
| Loading | Expression, Boolean | Shows grey lines in place of the content while this is true |
| Size | Enumeration | Default or Small |
| Show border | Boolean | |

## Countdown

| Property | Type | Description |
| --- | --- | --- |
| Date and time | Expression, Date and time | The moment to count down to. Without a value the widget shows nothing. |
| Look | Enumeration | Boxes or Flip cards |
| Show days, hours, minutes, seconds | Boolean | The largest unit that is shown takes the rest: 50 hours without days |
| Show the date | Boolean | Writes the date below the time |
| Texts | Text template | The names of the units, the text at the end and the texts for screen readers. `[time]` in "Time left" is replaced by the time. |
| Language | Text template | Language of the date, such as `en-GB`. Empty: the language of the page. |
| On end | Action | Runs when the time runs out while the page is open, not for a date in the past |

The countdown uses the clock of the user's device. Check the time on the server too before an action that depends on it.

## Date Picker

| Property | Type | Description |
| --- | --- | --- |
| Attribute | Attribute, Date and time | |
| Choose a | Enumeration | Day, Week, Month, Quarter or Year. The attribute gets the first day of the period. |
| With time | Boolean | Hours and minutes beside the calendar. Only for a day. |
| Format | String | Such as `DD/MM/YYYY` or `DD/MM/YYYY HH:mm`. These are not the letters of Mendix: the day is `DD` and the year `YYYY`. Empty: `YYYY-MM-DD`, and the like for the other choices. |
| Placeholder | Text template | |
| First day, Last day | Expression, Date and time | Days outside them cannot be chosen |
| Size | Enumeration | Small, Medium or Large |
| Show clear button | Boolean | |
| Texts | Text template | The buttons in the calendar and the names for screen readers |
| Language | Text template | Language of the months and days, such as `en-GB`. Empty: the language of the page. |
| On change | Action | |

The date can also be typed in the format of the field. The field shows the validation message of the attribute, and follows the label and the editability that you set in Studio Pro. It works in the time zone of the browser.

## Descriptions

| Property | Type | Description |
| --- | --- | --- |
| Items | List of items | See below |
| Show borders | Boolean | |
| Size | Enumeration | Default, Medium or Small |
| Desktop, Tablet, Phone | Integer | The number of columns from 992 px, from 576 px and below that |

Each item has a **Label**, a **Value** (text template), **Content** (widgets below the value, or in place of it), the number of **Columns** it takes and an expression for **Visible**.

## Drawer

| Property | Type | Description |
| --- | --- | --- |
| Open | Attribute, Boolean | The drawer is open while this is true. Closing the drawer sets it to false. |
| Title | Text template | |
| Content | Widgets | Created the first time the drawer opens, and kept after that |
| Footer | Widgets | Stay in view at the bottom, such as buttons |
| Edge | Enumeration | Right, Left, Top or Bottom |
| Size | Integer | Width in px at the left and right edge, height at the top and bottom edge |
| Show close button, Close on a click outside | Boolean | Escape always closes the drawer |
| Name of the close button | Text template | Read out by screen readers |
| On close | Action | Runs when the user closes the drawer, after the attribute is set to false |

Use an attribute of a non-persistable helper object for **Open**. The user needs write access to it; without that only the action runs.

The drawer is a native modal dialog, and the browser draws it above everything else. A pop-up page or a message box of Mendix that opens from the drawer is behind it, so set the attribute to false first.

## Popover

| Property | Type | Description |
| --- | --- | --- |
| Trigger | Widgets | The widget the panel opens beside. Use one button or link, so that it can be reached with the keyboard. |
| Title | Text template | |
| Content | Widgets | Created when the panel opens |
| Open on | Enumeration | Click, or Hover and keyboard focus |
| Placement | Enumeration | The panel moves to the other side when there is no room |

Escape and a click outside close the panel.

## Steps

| Property | Type | Description |
| --- | --- | --- |
| Data source | List | One object for each step, shown in the order of the data source |
| Title, Text beside the title, Description | Text template | |
| Status | Expression, String | `'wait'`, `'process'`, `'finish'` or `'error'`. Any other value, and an empty one, is decided by the current step. |
| Current step | Expression, Integer | Number of the step that is being worked on, from 1. The steps before it show as completed. |
| Size | Enumeration | Default or Small |
| Completed, Error | Text template | Read out by screen readers |

For an approval, take the status from the object of each step:

```
if $currentObject/Decision = Shop.Decision.Approved then 'finish'
else if $currentObject/Decision = Shop.Decision.Rejected then 'error'
else ''
```

The steps stand below each other where there is less than 448 px of room.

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

## Tree

| Property | Type | Description |
| --- | --- | --- |
| Data source | List | All objects of the tree, parents and children in one list |
| Key | Expression, String | Text that is different for each object, such as a code |
| Key of the parent | Expression, String | The key of the parent object. An object without a parent, or with one that is not in the list, is at the top. |
| Title | Text template | |
| Content | Widgets | In place of the title |
| Selection | Selection | Single: a click selects one object. Multi: each object has a checkbox, and a parent checks everything below it. |
| Open all at the start, Show lines, Full width rows | Boolean | |
| Name of the tree | Text template | Read out by screen readers |
| Text without objects | Text template | |
| On click | Action | Runs for the object that is clicked, or chosen with Enter |

With an association from a category to its parent, the two keys are:

```
$currentObject/Code
$currentObject/Shop.Category_Parent/Shop.Category/Code
```

The arrow keys move through the tree, open and close.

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
