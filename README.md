# iSPA Element widgets for Mendix

Pluggable web widgets for Mendix Studio Pro, built on [iSPA Element](https://github.com/iSPA-tech/ispa-element). Each widget is a separate `.mpk` file that brings its own styles. It needs no theme module and no Tailwind CSS in your app.

The guide in English and Vietnamese is at [element.ispa.tech/getting-started/mendix](https://element.ispa.tech/getting-started/mendix). This file lists every widget with its properties.

The 47 widgets in the toolbox of Studio Pro:

![Toolbox of Mendix Studio Pro with the iSPA Element group open: the icons and names of 47 widgets, from iSPA Action Bar to iSPA Usage Meter](docs/toolbox.png)

| Widget | Widget ID | What it shows |
| --- | --- | --- |
| [iSPA Action Bar](#action-bar) | `tech.ispa.element.actionbar.ActionBar` | A bar at the bottom of the window with a message and buttons |
| [iSPA Alert](#alert) | `tech.ispa.element.alert.Alert` | A message in a status colour that can be dismissed |
| [iSPA Attention Strip](#attention-strip) | `tech.ispa.element.attentionstrip.AttentionStrip` | The things that wait for the user, each with a count and a button |
| [iSPA Avatar](#avatar) | `tech.ispa.element.avatar.Avatar` | Picture of a person or an account, with the initials when there is no picture |
| [iSPA Avatar Group](#avatar-group) | `tech.ispa.element.avatargroup.AvatarGroup` | Overlapping pictures of the people on a task or a team, with a count of the rest |
| [iSPA Badge](#badge) | `tech.ispa.element.badge.Badge` | A small label in a status colour |
| [iSPA Badge Count](#badge-count) | `tech.ispa.element.badgecount.BadgeCount` | A count or a dot at the corner of another widget |
| [iSPA Breadcrumb](#breadcrumb) | `tech.ispa.element.breadcrumb.Breadcrumb` | The way from the first page to this one |
| [iSPA Card](#card) | `tech.ispa.element.card.Card` | A box with a title bar around other widgets |
| [iSPA Chip Group](#chip-group) | `tech.ispa.element.chipgroup.ChipGroup` | Pills to choose one or several objects, such as a category filter |
| [iSPA Collapse](#collapse) | `tech.ispa.element.collapse.Collapse` | Panels whose headers open and close their content |
| [iSPA Copy Button](#copy-button) | `tech.ispa.element.copybutton.CopyButton` | Button that copies a value to the clipboard and says so |
| [iSPA Countdown](#countdown) | `tech.ispa.element.countdown.Countdown` | The time left until a date |
| [iSPA Date Picker](#date-picker) | `tech.ispa.element.datepicker.DatePicker` | A field for a day, week, month, quarter or year |
| [iSPA Descriptions](#descriptions) | `tech.ispa.element.descriptions.Descriptions` | Labels and values in columns |
| [iSPA Divider](#divider) | `tech.ispa.element.divider.Divider` | Line between sections, with or without a text in it |
| [iSPA Drawer](#drawer) | `tech.ispa.element.drawer.Drawer` | A panel that slides in over the page |
| [iSPA Editable Text](#editable-text) | `tech.ispa.element.editabletext.EditableText` | Text with a pencil that turns it into a field |
| [iSPA Empty](#empty) | `tech.ispa.element.empty.Empty` | Placeholder for a list or a panel with nothing in it |
| [iSPA Input Number](#input-number) | `tech.ispa.element.inputnumber.InputNumber` | Number field with limits, a step and up and down buttons |
| [iSPA Lightbox](#lightbox) | `tech.ispa.element.lightbox.Lightbox` | Small pictures that open large, one after the other |
| [iSPA Popconfirm](#popconfirm) | `tech.ispa.element.popconfirm.Popconfirm` | A question beside a button before its action runs |
| [iSPA Popover](#popover) | `tech.ispa.element.popover.Popover` | A panel beside a button, on click or hover |
| [iSPA Progress](#progress) | `tech.ispa.element.progress.Progress` | How far a task has come, as a line or a ring |
| [iSPA QR Code](#qr-code) | `tech.ispa.element.qrcode.QrCode` | QR code of a link or a short text |
| [iSPA Range Picker](#range-picker) | `tech.ispa.element.rangepicker.RangePicker` | Field that chooses the first and the last day of a period |
| [iSPA Rate](#rate) | `tech.ispa.element.rate.Rate` | Row of stars that shows a score or lets the user give one |
| [iSPA Rating Summary](#rating-summary) | `tech.ispa.element.ratingsummary.RatingSummary` | The average score, the number of reviews and a bar for each number of stars |
| [iSPA Read More](#read-more) | `tech.ispa.element.readmore.ReadMore` | Long text cut to a number of lines, with a button that shows the rest |
| [iSPA Result](#result) | `tech.ispa.element.result.Result` | Outcome of an action, with an icon, a title, a line of text and buttons |
| [iSPA Segmented](#segmented) | `tech.ispa.element.segmented.Segmented` | Row of options for an enumeration or a Boolean, with the chosen one marked |
| [iSPA Skeleton](#skeleton) | `tech.ispa.element.skeleton.Skeleton` | Grey lines in place of widgets that are being loaded |
| [iSPA Slider](#slider) | `tech.ispa.element.slider.Slider` | Handle on a line that chooses a number |
| [iSPA Spin](#spin) | `tech.ispa.element.spin.Spin` | Loading ring, alone or over other widgets |
| [iSPA Stat Strip](#stat-strip) | `tech.ispa.element.statstrip.StatStrip` | Several figures side by side in one box |
| [iSPA Stat Tile](#stat-tile) | `tech.ispa.element.stattile.StatTile` | A figure for a dashboard, with its change, a status and a limit |
| [iSPA Statistic](#statistic) | `tech.ispa.element.statistic.Statistic` | A number with a title, formatted for the language |
| [iSPA Steps](#steps) | `tech.ispa.element.steps.Steps` | How far a process is, such as an approval |
| [iSPA Switch](#switch) | `tech.ispa.element.switch.Switch` | On and off control for a Boolean |
| [iSPA Tag](#tag) | `tech.ispa.element.tag.Tag` | Small label for a category in a chosen colour |
| [iSPA Time Picker](#time-picker) | `tech.ispa.element.timepicker.TimePicker` | Field that chooses a time of day |
| [iSPA Time Range Picker](#time-range-picker) | `tech.ispa.element.timerangepicker.TimeRangePicker` | Field that chooses the start and the end of a period in a day |
| [iSPA Timeline](#timeline) | `tech.ispa.element.timeline.Timeline` | Events in order, each with a dot on a line |
| [iSPA Toggle Button](#toggle-button) | `tech.ispa.element.togglebutton.ToggleButton` | Button that stays pressed, such as a like or a bookmark |
| [iSPA Tooltip](#tooltip) | `tech.ispa.element.tooltip.Tooltip` | Short text beside a widget on hover and keyboard focus |
| [iSPA Tree](#tree) | `tech.ispa.element.tree.Tree` | Nested objects that open and close, with selection |
| [iSPA Usage Meter](#usage-meter) | `tech.ispa.element.usagemeter.UsageMeter` | A bar split into parts that shows how much of a limit is used |

The widgets are built with the Mendix 11.16 widget tools and React 19. They have unit tests and run in Chromium with Mendix properties replaced by test values. They were tried in Studio Pro 11.11, though not with every setting. The structure mode shows each widget with its texts, its colours and the places for other widgets.

## Install

1. Download the `.mpk` file of a widget, or the zip file with all of them, from the [releases](https://github.com/iSPA-tech/element-mendix-widget/releases).
2. Copy the `.mpk` files to the `widgets` folder of your Mendix app.
3. In Studio Pro, choose **App > Synchronize App Directory**.
4. Find the widget in the toolbox under **iSPA Element**.

The widgets have to be inside a data container, such as a data view.

After a new version of a widget, right-click it in Studio Pro and choose **Update all widgets**.

A property is in the dialog only when it has an effect. **Class name**, for example, is there with the colour **Own class**, and **Pixels** with the size **Number of pixels**.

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
| Colour | Enumeration | Default, Success, Info, Warning, Danger, Own class or By expression |
| Expression for the colour | Expression, String | With **By expression**: `'default'`, `'success'`, `'info'`, `'warning'` or `'danger'`. Any other value shows as `'default'`. |
| Class name | String | With **Own class**, see [Own colours](#own-colours) |
| Title, Text | Text template | |
| Content | Widgets | Below the text |
| Buttons | Widgets | At the end of the message |
| Show icon, Coloured edge | Boolean | |
| Can be dismissed | Boolean | The message ends with a button that hides it. It shows again when the page opens again. |
| On dismiss | Action | With **Can be dismissed**. Runs after the message is hidden, for example to remember that the user has read it |
| Name of the dismiss button | Text template | Read out by screen readers |

Screen readers read a Warning or Danger alert out at once, and the others when they are free.

## Attention Strip

| Property | Type | Description |
| --- | --- | --- |
| Items | List of items | See below |
| Items shown | Integer | |
| Texts | Text template | Title and Button |

Each item has a **Label**, a **Count**, a **Text**, a **Colour** (Warning, Danger or By expression), a **Button** and an action. An item with Danger comes before the others. An item with a count of 0 is not shown, and the strip is not shown when no item is left.

## Avatar

| Property | Type | Description |
| --- | --- | --- |
| Name | Text template | Read out by screen readers. Its initials show when there is no picture. |
| Picture | Image | |
| Address of the picture | Expression, String | Used when no picture is chosen above |
| Size | Enumeration | Small, Medium, Large or Number of pixels |
| Pixels | Integer | With the size **Number of pixels** |
| Shape | Enumeration | Round or Square |

## Avatar Group

| Property | Type | Description |
| --- | --- | --- |
| Data source | List | One object for each person |
| Name | Text template | |
| Address of the picture | Expression, String | Empty: the initials of the name |
| People shown | Integer | The others are counted at the end |
| Size | Enumeration | Small, Medium or Large |
| Texts | Text template | Name of the group and The other people |

## Badge

| Property | Type | Description |
| --- | --- | --- |
| Text | Text template | The text of the badge |
| Colour | Enumeration | Default, Secondary, Primary, Success, Info, Warning, Danger, Own class or By expression |
| Expression for the colour | Expression, String | With **By expression**: `'default'`, `'secondary'`, `'primary'`, `'success'`, `'info'`, `'warning'` or `'danger'`. Any other value shows as `'default'`. |
| Class name | String | With **Own class**, see [Own colours](#own-colours) |
| Size | Enumeration | Small, Medium or Large |
| Show dot | Boolean | A dot before the text, in the colour of the text |
| On remove | Action | Adds a remove button. The action has to take the badge away, for example by deleting the object. The button is left out while the user may not run the action. |
| Name of the remove button | Text template | Read out by screen readers |

To colour a badge by status, choose **By expression** and use an expression such as:

```
if $currentObject/Status = Shop.OrderStatus.Paid then 'success' else 'warning'
```

## Badge Count

| Property | Type | Description |
| --- | --- | --- |
| Content | Widgets | The widget that gets the count at its corner, such as a button. Empty: the count stands alone. |
| Count | Expression, Integer | |
| Look | Enumeration | Number or Dot. The dot is there while the count is not 0 |
| Highest number | Integer | A higher count shows as 99+ |
| Show zero | Boolean | |
| Move to the right (px) | Integer | A negative number moves it to the left |
| Move down (px) | Integer | A negative number moves it up |
| Texts | Text template | Count |

With a count of 0 nothing is shown over the content, unless **Show 0** is on.

## Breadcrumb

| Property | Type | Description |
| --- | --- | --- |
| Pages | List of items | See below |
| Between the pages | Enumeration | Arrow or Slash |
| Texts | Text template | Name |

Each page has a **Text**, an expression for **Visible** and an action, which is usually **Show page**. The last page is the current one and is shown as text. Studio Pro gives a widget no access to the navigation menu, so the pages are entered here.

## Card

| Property | Type | Description |
| --- | --- | --- |
| Title | Text template | |
| End of the title bar | Widgets | At the right of the title, such as a link |
| Content | Widgets | |
| Loading | Expression, Boolean | Shows grey lines in place of the content while this is true |
| Size | Enumeration | Default or Small |
| Show border | Boolean | |

## Chip Group

| Property | Type | Description |
| --- | --- | --- |
| Data source | List | One pill for each object |
| Text | Text template | |
| Selection | Selection | |
| Name of the group | Text template | |
| Name only for screen readers | Boolean | |
| Size | Enumeration | Small or Medium |
| Use several rows | Boolean | Off: one row that scrolls sideways |
| On change | Action | |

Use the selection of this widget as the filter of a list, or read it in the action.

## Collapse

| Property | Type | Description |
| --- | --- | --- |
| Panels | List of items | See below |
| One panel at a time | Boolean | |
| Look | Enumeration | With border, Without border or Plain |
| Size | Enumeration | Small, Medium or Large |

Each panel has a **Header**, a text at the **End of the header**, **Content** (created the first time the panel opens, and kept after that), and expressions for **Open at the start** and **Visible**.

## Copy Button

| Property | Type | Description |
| --- | --- | --- |
| Value | Expression, String | The text that is copied |
| Size | Enumeration | Extra small, Small or Medium |
| On copy | Action | Runs after the value is copied |
| Texts | Text template | Button, After copying and When the browser refuses |

Browsers allow copying only on a page with https, or on localhost.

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
| With time | Boolean | Hours and minutes beside the calendar, for a day |
| Format | Enumeration | 2026-12-31, 31/12/2026, 31-12-2026, 31.12.2026, 12/31/2026 or Other. A month leaves the day out, and **With time** adds the hours and minutes. |
| Other format | String | With **Other**, and for a week, a quarter and a year. Such as `D MMM YYYY` or `DD/MM/YYYY hh:mm A`. These are not the letters of Mendix: the day is `DD` and the year `YYYY`. Empty: the usual format, such as `YYYY-MM-DD`. |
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

## Divider

| Property | Type | Description |
| --- | --- | --- |
| Text | Text template | |
| Position of the text | Enumeration | Left, Centre or Right |
| Direction | Enumeration | Horizontal or Vertical. A vertical line stands between widgets on one line and has no text |
| Dashed | Boolean | |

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

## Editable Text

| Property | Type | Description |
| --- | --- | --- |
| Attribute | Attribute, String | |
| Name of the field | Text template | Read out by screen readers |
| Placeholder | Text template | Shown while the attribute is empty |
| Required | Boolean | An empty text is not saved |
| Longest text | Integer | Number of characters. 0: no limit. |
| Show as | Enumeration | Text, Heading 1, Heading 2, Heading 3 or Heading 4. A heading has the look that the theme of the app gives it |
| On save | Action | Runs after the attribute is set |
| Texts | Text template | Pencil, Save button, Cancel button and Empty text |

Enter or the button saves, Escape cancels. The attribute is set when the user saves, not on each key. The action **On save** should commit the object.

## Empty

| Property | Type | Description |
| --- | --- | --- |
| Title | Text template | |
| Text | Text template | One sentence on why it is empty or what to do next |
| Button | Widgets | Below the text |
| Small | Boolean | |

## Input Number

| Property | Type | Description |
| --- | --- | --- |
| Attribute | Attribute, Integer, Long or Decimal | |
| Minimum | Expression, Decimal | |
| Maximum | Expression, Decimal | |
| Step | Expression, Decimal | |
| Decimals | Integer | Set it for a Decimal attribute. -1 keeps the decimals as they are typed. |
| Placeholder | Text template | |
| Look | Enumeration | Buttons in the field or Minus and plus beside the field |
| Size | Enumeration | Small, Medium or Large |
| Before the field | Text template | Such as a currency sign |
| After the field | Text template | Such as a unit |
| On change | Action | |
| Texts | Text template | Up button and Down button |

A number outside the limits becomes the nearest limit. The arrow keys change the number by one step.

## Lightbox

| Property | Type | Description |
| --- | --- | --- |
| Data source | List | One picture for each object |
| Address | Expression, String | The web address of the picture |
| Address of the small picture | Expression, String | Empty: the picture itself |
| Description | Text template | What the picture shows, for screen readers |
| Caption | Text template | Below the large picture |
| Pictures | List of items | See below |
| Columns | Integer | From 2 to 4. A phone shows two. |
| Shape of the small pictures | Enumeration | 4 : 3, 3 : 2, 16 : 9, 1 : 1 (square), 3 : 4 (upright) or Other |
| Other shape | String | With **Other**: the width and the height, such as 21/9 |
| Texts | Text template | Close button, Zoom button, Previous button, Next button and Counter |

Mendix does not let an image property use a list. For pictures from a list, give the address of each one as an expression, for example from an attribute that holds a link. Images of the app are added under **Pictures**, one by one.

## Popconfirm

| Property | Type | Description |
| --- | --- | --- |
| Trigger | Widgets | A button or a link without an action of its own |
| Question | Text template | |
| Text | Text template | Below the question |
| Dangerous | Boolean | Makes the icon and the OK button red |
| Placement | Enumeration | Top, Top, start, Top, end, Bottom, Bottom, start, Bottom, end, Left or Right. The panel moves to the other side when there is no room |
| On OK | Action | |
| On cancel | Action | |
| Texts | Text template | OK button and Cancel button |

The question closes at once on OK. Mendix shows the progress and the errors of the action itself.

## Popover

| Property | Type | Description |
| --- | --- | --- |
| Trigger | Widgets | The widget the panel opens beside. Use one button or link, so that it can be reached with the keyboard. |
| Title | Text template | |
| Content | Widgets | Created when the panel opens |
| Open on | Enumeration | Click, or Hover and keyboard focus |
| Placement | Enumeration | The panel moves to the other side when there is no room |

Escape and a click outside close the panel.

## Progress

| Property | Type | Description |
| --- | --- | --- |
| Value | Expression, Decimal | |
| Maximum | Expression, Decimal | The value at which the task is done |
| Colour | Enumeration | Automatic (blue, and green when the task is done), Primary, Success, Info, Warning, Danger or By expression |
| Expression for the colour | Expression, String | With **By expression**: `'primary'`, `'success'`, `'info'`, `'warning'` or `'danger'`. Any other value is the automatic colour. |
| Look | Enumeration | Line or Ring |
| Size | Enumeration | Default or Small |
| Show percentage | Boolean | |
| Texts | Text template | Name |

## QR Code

| Property | Type | Description |
| --- | --- | --- |
| Value | Expression, String | The link or the text in the code |
| Name | Text template | Read out by screen readers |
| Show download button | Boolean | |
| Size (px) | Integer | |
| Error correction | Enumeration | Low, Medium, High or Highest. A higher level can still be read when a part of the code is covered |
| Colour | Enumeration | Text colour or Primary colour |
| Texts | Text template | Download button and Value too long |

## Range Picker

| Property | Type | Description |
| --- | --- | --- |
| Start | Attribute, Date and time | Gets the first day of the first period |
| End | Attribute, Date and time | Gets the first day of the last period |
| Choose a | Enumeration | Day, Week, Month, Quarter or Year |
| With time | Boolean | Hours and minutes beside the calendar, for a day |
| Format | Enumeration | 2026-12-31, 31/12/2026, 31-12-2026, 31.12.2026, 12/31/2026 or Other. A month leaves the day out, and **With time** adds the hours and minutes. |
| Other format | String | With **Other**, and for a week, a quarter and a year. Such as `D MMM YYYY` or `DD/MM/YYYY hh:mm A`. These are not the letters of Mendix: the day is `DD` and the year `YYYY`. Empty: the usual format, such as `YYYY-MM-DD`. |
| First day | Expression, Date and time | Days before it cannot be chosen |
| Last day | Expression, Date and time | Days after it cannot be chosen |
| Size | Enumeration | Small, Medium or Large |
| Show clear button | Boolean | |
| Language | Text template | Language of the names of months and days, such as `'en-GB'` or `'vi-VN'`. Empty: the language of the page. |
| On change | Action | Runs once, after both attributes are set |
| Texts | Text template | Start, End, OK, Clear and Calendar |

Both attributes hold the start of a day: a period from 1 to 3 December ends on 3 December at 00:00. Compare with the day after it to include all of the last day. It works in the time zone of the browser.

## Rate

| Property | Type | Description |
| --- | --- | --- |
| Attribute | Attribute, Integer, Long or Decimal | |
| Stars | Integer | |
| Half stars | Boolean | Only for a Decimal attribute |
| Can be cleared | Boolean | A second click on the same star sets the score to 0 |
| On change | Action | |
| Texts | Text template | Score |

The label and the editability come from Studio Pro, and the validation message of the attribute is shown.

## Rating Summary

| Property | Type | Description |
| --- | --- | --- |
| Average | Expression, Decimal | |
| Number of reviews | Expression, Integer | |
| 5 stars | Expression, Integer | |
| 4 stars | Expression, Integer | |
| 3 stars | Expression, Integer | |
| 2 stars | Expression, Integer | |
| 1 star | Expression, Integer | |
| Attribute of the filter | Attribute, Integer or Long | Optional. A click on a row sets it to the number of stars, and a second click empties it. |
| Language | Text template | Language of the numbers, such as `'en-GB'` or `'vi-VN'`. Empty: the language of the page. |
| On filter | Action | |
| Texts | Text template | Number of reviews and Name of a row |

## Read More

| Property | Type | Description |
| --- | --- | --- |
| Text | Text template | |
| Content | Widgets | Below the text, or in place of it |
| Lines | Integer | |
| Texts | Text template | Show the rest and Show less |

## Result

| Property | Type | Description |
| --- | --- | --- |
| Status | Enumeration | Success, Info, Warning, Error or By expression |
| Expression for the status | Expression, String | With **By expression**: `'success'`, `'info'`, `'warning'` or `'error'`. Any other value shows as `'info'`. |
| Title | Text template | |
| Text | Text template | |
| Buttons | Widgets | |
| Content | Widgets | In a box below the buttons |

## Segmented

| Property | Type | Description |
| --- | --- | --- |
| Attribute | Attribute, Enumeration or Boolean | Best with two to five values |
| Size | Enumeration | Small or Medium |
| On change | Action | |

The names of the values are the captions of the enumeration in the language of the user.

## Skeleton

| Property | Type | Description |
| --- | --- | --- |
| Loading | Expression, Boolean | The lines are shown while this is true |
| Content | Widgets | Shown when the loading is done |
| Lines | Integer | |
| Show a round picture | Boolean | |
| Texts | Text template | Loading |

## Slider

| Property | Type | Description |
| --- | --- | --- |
| Attribute | Attribute, Integer, Long or Decimal | |
| Minimum | Expression, Decimal | |
| Maximum | Expression, Decimal | |
| Step | Expression, Decimal | |
| Show value | Boolean | |
| On change | Action | |

The attribute is set when the user lets go of the handle or the key, so the action does not run on each step.

## Spin

| Property | Type | Description |
| --- | --- | --- |
| Loading | Expression, Boolean | The ring is shown while this is true |
| Content | Widgets | Stays in view, dimmed and out of reach while it loads |
| Text | Text template | Below the ring |
| Size | Enumeration | Small, Medium or Large |
| Texts | Text template | Loading |

Without content the ring stands alone, and nothing is shown when the loading is done.

## Stat Strip

| Property | Type | Description |
| --- | --- | --- |
| Figures | List of items | See below |
| Columns | Integer | On a wide screen, from 2 to 6. A phone shows one or two. |
| Currency | Enumeration | With the format **Currency**: VND, USD, EUR, GBP, JPY, CNY, KRW, THB, SGD, AUD or Other |
| Other currency | String | With **Other**: three letters, such as CHF |
| Short large numbers | Boolean | From one million up, such as 192.9M |
| Language | Text template | Language of the numbers, such as `'en-GB'` or `'vi-VN'`. Empty: the language of the page. |

Each figure has the properties of a **Stat Tile**, without the chart and the filled part, and an expression for **Visible**.

## Stat Tile

| Property | Type | Description |
| --- | --- | --- |
| Label | Text template | |
| Value | Expression, Decimal | |
| Format | Enumeration | Number, Currency or Percent |
| Decimals | Integer | With the format **Number** |
| Currency | Enumeration | With the format **Currency**: VND, USD, EUR, GBP, JPY, CNY, KRW, THB, SGD, AUD or Other |
| Other currency | String | With **Other**: three letters, such as CHF |
| Short large numbers | Boolean | From one million up, such as 192.9M |
| After the value | Text template | Such as a unit or / 1,000 |
| Change (%) | Expression, Decimal | Empty: worked out from the earlier value |
| Earlier value | Expression, Decimal | |
| Lower is better | Boolean | An increase is red and a decrease is green |
| Colour | Enumeration | Neutral, Success, Info, Warning, Danger or By expression. Warning and Danger colour the figure and the status text, Success and Info the status text only. |
| Expression for the colour | Expression, String | With **By expression**: `'success'`, `'info'`, `'warning'` or `'danger'`. Any other value is neutral. |
| Status text | Text template | |
| Filled part (%) | Expression, Decimal | A thin bar from 0 to 100, such as how much of a limit is used |
| Text | Text template | At the bottom |
| Chart | Widgets | Below the value, such as a small line chart |
| Loading | Expression, Boolean | |
| Language | Text template | Language of the numbers, such as `'en-GB'` or `'vi-VN'`. Empty: the language of the page. |
| On click | Action | Makes the whole tile a button |

The change is worked out from the earlier value when it is not given. The chart area takes any widget, such as a chart from the Marketplace. Put several figures in a **Stat Strip** to get one row with lines between them.

## Statistic

| Property | Type | Description |
| --- | --- | --- |
| Title | Text template | |
| Value | Expression, Decimal | |
| Decimals | Integer | -1 keeps the decimals of the value, three at most |
| Before the number | Text template | Such as a currency sign |
| After the number | Text template | Such as a unit |
| Language | Text template | Language of the numbers, such as `'en-GB'` or `'vi-VN'`. Empty: the language of the page. |

## Steps

| Property | Type | Description |
| --- | --- | --- |
| Data source | List | One object for each step, shown in the order of the data source |
| Title, Text beside the title, Description | Text template | |
| Status of the steps | Enumeration | By the current step or By expression |
| Expression for the status | Expression, String | With **By expression**: `'wait'`, `'process'`, `'finish'` or `'error'`. Any other value, and an empty one, is decided by the current step. |
| Current step | Expression, Integer | Number of the step that is being worked on, from 1. The steps before it show as completed. |
| Size | Enumeration | Default or Small |
| Completed, Error | Text template | Read out by screen readers |

For an approval, choose **By expression** and take the status from the object of each step:

```
if $currentObject/Decision = Shop.Decision.Approved then 'finish'
else if $currentObject/Decision = Shop.Decision.Rejected then 'error'
else ''
```

The steps stand below each other where there is less than 448 px of room.

## Switch

| Property | Type | Description |
| --- | --- | --- |
| Attribute | Attribute, Boolean | |
| Text when on | Text template | Beside the switch |
| Text when off | Text template | Beside the switch |
| Size | Enumeration | Small or Default |
| Colour when on | Enumeration | Green, Primary, Info, Warning or Danger |
| Show check and cross | Boolean | |
| On change | Action | |

## Tag

| Property | Type | Description |
| --- | --- | --- |
| Text | Text template | |
| Colour | Enumeration | Default, Success, Processing, Warning, Error, Red, Volcano, Orange, Yellow, Lime, Green, Cyan, Blue, Geekblue, Purple, Magenta, Pink, Own colour, Own class or By expression |
| Expression for the colour | Expression, String | With **By expression**: one of the names in small letters, such as `'green'`, or a hex or rgb colour. Any other value shows as `'default'`. |
| Colour value | String | With **Own colour**: a hex or rgb colour, such as `#1e3a8a` |
| Class name | String | With **Own class**, see [Own colours](#own-colours) |
| Show border | Boolean | |
| On remove | Action | Adds a remove button. The action has to take the tag away. |
| Texts | Text template | Name of the remove button |

## Time Picker

| Property | Type | Description |
| --- | --- | --- |
| Attribute | Attribute, Date and time | The day of the attribute stays. Without a value it becomes today. |
| Format | Enumeration | 14:30, 14:30:05, 02:30 PM or Other |
| Other format | String | With **Other**, such as `HH.mm` or `hh:mm:ss A` |
| Placeholder | Text template | |
| Hours | Integer | |
| Minutes | Integer | |
| Seconds | Integer | With a format that has seconds |
| Size | Enumeration | Small, Medium or Large |
| Show clear button | Boolean | |
| On change | Action | |
| Texts | Text template | Now, OK and Clear |

The time can also be typed. It works in the time zone of the browser.

## Time Range Picker

| Property | Type | Description |
| --- | --- | --- |
| Start | Attribute, Date and time | The day of the attribute stays. Without a value it becomes today. |
| End | Attribute, Date and time | The day of the attribute stays. Without a value it becomes today. |
| Format | Enumeration | 14:30, 14:30:05, 02:30 PM or Other |
| Other format | String | With **Other**, such as `HH.mm` or `hh:mm:ss A` |
| Hours | Integer | |
| Minutes | Integer | |
| Seconds | Integer | With a format that has seconds |
| Size | Enumeration | Small, Medium or Large |
| Show clear button | Boolean | |
| On change | Action | Runs once, after both attributes are set |
| Texts | Text template | Start, End, OK and Clear |

Each attribute keeps its date and gets only a new time. A range over midnight is not possible: the earlier time becomes the start. It works in the time zone of the browser.

## Timeline

| Property | Type | Description |
| --- | --- | --- |
| Data source | List | One object for each event, shown in the order of the data source |
| Title, Time, Text | Text template | The texts of an event |
| Colour | Enumeration | The colour of the dots: Blue, Green, Red, Grey, Processing, Success, Warning, Error, Own colour or By expression |
| Expression for the colour | Expression, String | With **By expression**, for each event: `'blue'`, `'green'`, `'red'`, `'gray'`, `'processing'`, `'success'`, `'warning'` or `'error'`, or a hex or rgb colour. Any other value shows as `'blue'`. |
| Colour value | String | With **Own colour**: a hex or rgb colour, such as `#1e3a8a` |
| Content | Widgets | Widgets below the texts of each event |
| Follow the scroll | Boolean | The line fills and the events light up while the user scrolls past them. The colours of the events are not used then. For users who asked for less motion, all events are lit. |
| Name of the list | Text template | Read out by screen readers, for example "Order history" |
| Text without events | Text template | Shown when the data source has no objects |

## Toggle Button

| Property | Type | Description |
| --- | --- | --- |
| Attribute | Attribute, Boolean | |
| Text | Text template | The same whether it is pressed or not. Screen readers hear which it is. |
| Icon | Enumeration | Heart, Bookmark or Star |
| Count | Expression, Integer | After the text |
| Size | Enumeration | Extra small, Small or Medium |
| On change | Action | |

The count is not changed by the widget. Let the action change it, for example with a nanoflow that also saves the object.

## Tooltip

| Property | Type | Description |
| --- | --- | --- |
| Widget | Widgets | The widget the text belongs to. Use a button or a link, so that it can be reached with the keyboard. |
| Text | Text template | |
| Placement | Enumeration | Top, Top, start, Top, end, Bottom, Bottom, start, Bottom, end, Left or Right. The text moves to the other side when there is no room |

A disabled button does not get the focus or the pointer, so it shows no tooltip.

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

## Usage Meter

| Property | Type | Description |
| --- | --- | --- |
| Parts | List of items | See below |
| Title | Text template | |
| Limit | Expression, Decimal | |
| Unit | Text template | Written after the numbers, such as GB |
| Warn from (%) | Integer | The part of the limit from which the meter warns |
| Language | Text template | Language of the numbers, such as `'en-GB'` or `'vi-VN'`. Empty: the language of the page. |
| Texts | Text template | Used, Near the limit and At the limit |

Each part has a **Label**, a **Value** and a **Colour**: Automatic (by how much of the limit is used), Neutral, Primary, Success, Info, Warning, Danger or By expression.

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

### Own colours

A Badge, an Alert and a Tag also take a class of your theme. Choose **Own class** as the colour and enter the class name, without a dot. The widget keeps its shape and leaves all colours to the class, whichever file loads first:

```css
.badge-gold {
  background: #fef3c7;
  color: #92400e;
  border-color: #f59e0b;
}
```

Without `border-color` there is no border. For a class that depends on the data, choose **Own class**, leave the class name empty and use **Dynamic classes** on the Appearance tab.

## Development

You need Node.js 24 and pnpm 10.

```bash
pnpm install
pnpm build
pnpm lint
pnpm test
```

`pnpm build` writes each package to `packages/<widget>/dist/<version>/`. `pnpm release` does the same without source maps, for a small file.

`pnpm pictures` draws the icons and tiles of the toolbox again from `scripts/pictures.mjs`. The structure mode of a widget is `getPreview` in its `editorConfig.ts`.

## License

[MIT](LICENSE)
