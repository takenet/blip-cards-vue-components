# blip-cards

[![Build Status](https://dev.azure.com/curupira/BLiP/_build?definitionId=1295 )

> Reusable BLiP cards using Vue

- No need to render the cards yourself
- One simple blip-card tag


## Usage

### NPM

```
$ npm install blip-cards
```

Just import or require like so:

```
var Vue = require('vue');
var blipCards = require("blip-cards");

var components = blipCards.install(Vue);
```

Then, reference the cards via <blip-card> tag as following

```html
<blip-card :document="document" :position="'left'" :date="13:00 PM" :on-selected="function" :on-save="function" :editable="true" :hide-options="false" :disable-link="false"/>
```

| Attribute   |      Description      |  Type |
|----------|:-------------:|------:|
| document | BLiP JSON envelope (REQUIRED) | Object |
| position |  Card position, possible values are 'left' and 'right'. Default: 'left' | String |
| date |    Date that will be shown below the card (OPTIONAL)   |   String |
| on-selected | callback function that will be called when the user interacts with the card (OPTIONAL) | Function (text, option)|
| on-save | callback function that will be called when the user saves the card after editing (OPTIONAL) | Function (document) |
| on-deleted | callback function that will be called when the user delete the card (OPTIONAL) | Function (document) |
| deletable| make the card deletable (OPTIONAL) | Boolean |
| editable| make the card editable (OPTIONAL) | Boolean |
| readonly | Currently being used only in the quick reply. Could be implemented in other components too. This is used to avoid click actions in the quick reply options. If this attribute is true, than the <em>editable</em> and <em>deletable</em> should be false (OPTIONAL) | Boolean |
| hide-options | Used only only in the quick reply. This is used to hide the quick reply options (OPTIONAL) | Boolean |
| disable-link | Used only in the plain text. This is used to do not render tag 'a' (OPTIONAL) | Boolean |

### Select menu options (`application/vnd.lime.select+json` and `application/vnd.blip.rich-select+json`)

Besides the standard Lime fields, the select content accepts these optional fields:

> **Which type to send:** the platform deserializes `application/vnd.lime.select+json` into Lime's fixed `Select`/`SelectOption` types (options only carry `order`, `text`, `type` and `value`), so every field below is dropped before it reaches the client. To use them, send the same content under `application/vnd.blip.rich-select+json`, which the platform forwards untouched and this library renders exactly like a select menu. Only Blip Chat renders it; other channels (e.g. WhatsApp) do not know this type, so keep a regular select menu for them. What the bot receives when an option is picked is the same as with the regular select.

| Field | Description | Type |
|----------|:-------------:|------:|
| content.optionPreviewSize | Maximum number of characters shown for each option before it is truncated with `...`. Applies to quick replies (`scope: "immediate"`); list menus always show the full text. The component also honors it for `application/vnd.lime.document-select+json`, but the platform drops the field for that type, so it only takes effect where the card is rendered directly. Missing or invalid values (null, 0, negative, non-integer) fall back to the default. Default: 34 | Number |
| content.options[].imageUri | URL of a small image (20x20px) rendered before the option text, in both quick reply and list menus. Options without it, or whose image fails to load, render as text only (or with `emoji`, if provided) | String |
| content.options[].emoji | Emoji (e.g. `"💳"`) rendered as the option icon, in the same 20x20px slot, in both quick reply and list menus. Plain text, never HTML. Used when the option has no `imageUri` or when its image fails to load; if both are set, the image wins | String |
| content.options[].description | Subtitle shown below the option text (plain text, never HTML). Quick replies grow into a small card and lists show a second line | String |
| content.options[].badge | Short label (e.g. "New", "24h") shown as a pill next to the option text. Plain text, never HTML | String |
| content.options[].section | Section name for list menus. A header is shown when the value changes between consecutive options, so options of the same section must be sent together. Ignored in quick replies | String |
| content.visibleOptions | List menus only. Number of options shown before the list is collapsed behind a "Show more (N)" button (label taken from `translations.showMore`). Expanding shows all options. Missing or invalid values (null, 0, negative, non-integer) or values greater than or equal to the number of options show the full list. Ignored in quick replies | Number |

```json
{
  "type": "application/vnd.blip.rich-select+json",
  "content": {
    "text": "Como podemos ajudar?",
    "scope": "immediate",
    "optionPreviewSize": 60,
    "options": [
      { "text": "Segunda via da conta", "description": "Fatura de julho", "badge": "Rapido", "imageUri": "https://example.com/bill.png" },
      { "text": "Falta de energia", "description": "Registrar ocorrencia", "badge": "24h", "emoji": "⚡" }
    ]
  }
}
```

List menu with sections, collapsed after 2 options:

```json
{
  "type": "application/vnd.blip.rich-select+json",
  "content": {
    "text": "Escolha o servico desejado:",
    "visibleOptions": 2,
    "options": [
      { "order": 1, "section": "Mais usados", "text": "Segunda via", "description": "Fatura de julho", "badge": "Rapido" },
      { "order": 2, "section": "Mais usados", "text": "Falta de energia", "badge": "24h" },
      { "order": 3, "section": "Outros", "text": "Falar com atendente" }
    ]
  }
}
```

## Group Card
Is possible to group your cards using any rule you want. For that use the <blip-group-card> tag as following

```html
<blip-group-card :documents="documentList" :compare-messages="function" :on-selected="function" :on-save="function" :editable="true" :hide-options="false" :disable-link="false"/>
```

| Attribute   |      Description      |  Type |
|----------|:-------------:|------:|
| documents | Array of BLiP JSON envelopes with the content, position and date (REQUIRED) | Array |
| compare-messages | callback function to determine if two messages are in the same group | Function (msg1, msg2) |
| on-selected | callback function that will be called when the user interacts with the card (OPTIONAL) | Function (text, option)|
| on-save | callback function that will be called when the user saves the card after editing (OPTIONAL) | Function (document) |
| on-deleted | callback function that will be called when the user delete the card (OPTIONAL) | Function (document) |
| deletable| make the card deletable (OPTIONAL) | Boolean |
| editable| make the card editable (OPTIONAL) | Boolean |
| readonly | Currently being used only in the quick reply. Could be implemented in other components too. This is used to avoid click actions in the quick reply options. If this attribute is true, than the <em>editable</em> and <em>deletable</em> should be false (OPTIONAL) | Boolean |
| hide-options | Used only only in the quick reply. This is used to hide the quick reply options (OPTIONAL) | Boolean |
| disable-link | Used only in the plain text. This is used to do not render tag 'a' (OPTIONAL) | Boolean |
| translation | Renders host-provided translations in the bubbles, with a toggle on the timestamp row. See [Message translation](#message-translation) (OPTIONAL) | Object |

## Conversation routing dividers

`<blip-card>` displays `messaging_handovers` events and `thread_control` actions as conversation
dividers. The existing `translations` prop can override their pt-BR defaults:

| Key | Source | When it appears | Default |
|---|---|---|---|
| `threadDividerControlTaken` | `messaging_handovers` | Another provider, such as the escalation partner, takes the thread | Provedor externo assumiu controle da conversa |
| `threadDividerControlTakenMetaAgent` | `messaging_handovers` | Meta Business Agent takes the thread | Meta Business Agent assumiu controle da conversa |
| `threadDividerControlPassed` | `messaging_handovers` | An external provider passes control to the integration | Conversa recebida de provedor externo |
| `threadDividerControlPassedMetaAgent` | `messaging_handovers` | Meta Business Agent passes control to the integration | Conversa recebida de Meta Business Agent |
| `threadDividerControlTake` | `thread_control` | The integration takes control | A Blip assumiu o controle da conversa |
| `threadDividerControlPass` | `thread_control` | The integration passes control to a target other than `ai_agent` | Conversa transferida para provedor externo |
| `threadDividerControlPassMetaAgent` | `thread_control` | The integration passes control to `ai_agent` | Conversa transferida para Meta Business Agent |
| `threadDividerControlRelease` | `thread_control` | The integration releases control | A Blip liberou o controle da conversa |

## Message translation
`<blip-group-card>` and `<blip-card>` accept an optional `translation` prop that renders translated content inside the bubble and a small translation control below it, on the same row as the message time:

```
          10:12 · [icon] Ver original em espanhol      (received message, left aligned)
10:17 · [icon] Ver envio em espanhol                    (sent message, right aligned)
```

The library never translates anything by itself: the host owns the translation requests and the cache, and the cards only render what `getTranslation` returns.

When the prop is absent or `enabled` is not `true`, the rendered markup is identical to the version without this feature (no extra elements, classes, comment nodes or callbacks).

```html
<blip-group-card :documents="documents" :translations="translations" :translation="translation" />
```

```js
translation: {
  enabled: true,
  // Global default. Each bubble may override it locally through the toggle
  // (requesting a translation through "Traduzir" also shows it once it is done);
  // changing this value resets every local override.
  showOriginal: false,
  // Must be synchronous and read reactive state (e.g. Vuex getters) so the cards re-render on updates.
  getTranslation: (fullDocument) => ({
    status: 'done', // 'pending' | 'done' | 'error'
    sourceLanguage: 'espanhol', // customer language, human-readable and already in the case to display
    targetLanguage: 'português', // attendant language, human-readable and already in the case to display
    text: 'Olá, tudo bem?', // optional
    title: undefined, // optional
    options: undefined, // optional, string[]
    direction: 'received' // optional, 'received' | 'sent'
  }), // or null when there is no translation for the message
  onTranslate: (fullDocument) => {}, // optional, may return a Promise; called by the "Traduzir"/"Tentar novamente" actions
  onToggleOriginal: (fullDocument, showingOriginal) => {}, // optional; called when the footer action switches between the translation and the original (state "done")
  canTranslate: (fullDocument) => true // optional, defaults to `position === 'left'` (received messages)
}
```

`fullDocument` is the original message envelope (`id`, `type`, `content`, ...).

`onToggleOriginal` is called only when the footer action is clicked in the `done` state, after the local toggle was applied, in both directions. `showingOriginal` is `true` when the bubble switched to the original content (for sent messages, the content actually sent) and `false` when it switched back to the translation. It is not called in the `translate`, `pending` or `error` states (those use `onTranslate` or nothing). Errors thrown or promises rejected by the callback are swallowed by the cards.

| Field returned by `getTranslation` | Replaces (while the translation is shown) |
|---|---|
| `text` | Plain text (`text/plain`) content, select header text, media caption (image and file `text`) and the text of a received reply (`application/vnd.lime.reply+json` with a `text/plain` replied value) |
| `title` | Image title |
| `options[i]` | Displayed label of the select option `i`. Display only: the payload sent when an option is selected is always the original one |

**Direction.** `direction` from `getTranslation` when it is `'received'` or `'sent'`; otherwise `fullDocument.direction` when it is one of these values; otherwise `'sent'` for `position === 'right'` and `'received'` for any other position.

- **Received** messages: `text` is the customer message translated to the attendant language. The bubble shows it by default and the toggle reads "Ver original em {sourceLanguage}"; showing the original switches it to "Ver em {targetLanguage}".
- **Sent** messages: `text` is the attendant's original text (before it was translated and sent). The bubble shows it by default and the toggle reads "Ver envio em {sourceLanguage}"; showing the content actually sent (`document`) switches it to "Ver em {targetLanguage}". Sent messages are only evaluated when `canTranslate` is provided (the default only allows `position === 'left'`).

Toggle states (rendered after the time, or after the group time for the last bubble of a `<blip-group-card>` group):

| State | When | Toggle |
|---|---|---|
| none | prop absent, `enabled !== true`, `canTranslate` false, card being edited, `getTranslation` throws, or no translation and no `onTranslate` | not rendered |
| translate | no translation (or `done` without content) and `onTranslate` provided | "Traduzir" |
| pending | `status: 'pending'` | "Traduzindo..." as plain text (the button stays focusable with `aria-disabled="true"`) |
| error | `status: 'error'` | "Não foi possível traduzir · Tentar novamente" (retry only with `onTranslate`) |
| done | `status: 'done'` with a non-empty `text`, `title` or option | "Ver original em {language}" / "Ver envio em {language}" / "Ver em {language}" (see Direction); "Ver original" / "Ver envio" / "Ver tradução" when the language is missing |

The control becomes an `aria-live="polite"` region right after it is mounted, so bubbles rendered on load are not announced but later state changes (e.g. "Traduzindo..." → "Ver original em espanhol") are. The icon is `aria-hidden`.

Placement:
- Standalone cards render the control in their own time row (`10:12 · ...`). Without `date`, the control is rendered without the leading `·`.
- In `<blip-group-card>`, only the last bubble of a group has a time row (the group one), so its control is rendered there; the other bubbles of the group render the control on a row of their own below the bubble, without the time. A message is matched to its group row by `fullDocument.id`; messages without `id`, or whose `id` is repeated in `documents`, always use their own row.
- List menus (non-`immediate` selects) have no time row and always use their own row.
- The link color defaults to `#006e78`, a teal darker than the design one (`#00838F`) so that small text keeps a WCAG AA contrast of at least 4.5:1 on white (6.0:1) and on light-gray chat backgrounds such as `#ededed` (5.1:1) or `#e7e7e7` (4.9:1). Hosts can override it with the `--blip-cards-translation-link-color` CSS custom property; check the contrast against their own background when doing so.

Supported cards: `text/plain` (the `#blip.payload.text` metadata variant is not translated), `application/vnd.lime.select+json`, `application/vnd.blip.rich-select+json`, image and file `application/vnd.lime.media-link+json` and text replies. Other cards ignore the prop.

### Labels
Labels come from the existing `translations` prop under `messageTranslation`. Missing keys fall back to the pt-BR defaults below. `{language}` is replaced by the language name exactly as returned by the host (the library never changes its case, so pass e.g. "espanhol" for pt-BR sentences). When the language is missing or empty, the matching `*NoLanguage` label is used instead (if a host sets it to an empty string, the `{language}` placeholder is dropped from the regular label). Hosts that translate the regular labels should also translate the `*NoLanguage` ones, otherwise the pt-BR defaults are shown.

```js
translations: {
  messageTranslation: {
    viewOriginal: 'Ver original em {language}', // received, translation shown; {language} = sourceLanguage
    viewTranslation: 'Ver em {language}', // original shown; {language} = targetLanguage
    viewSent: 'Ver envio em {language}', // sent, attendant text shown; {language} = sourceLanguage
    viewOriginalNoLanguage: 'Ver original', // viewOriginal without sourceLanguage
    viewTranslationNoLanguage: 'Ver tradução', // viewTranslation without targetLanguage
    viewSentNoLanguage: 'Ver envio', // viewSent without sourceLanguage
    translate: 'Traduzir',
    translating: 'Traduzindo...',
    failed: 'Não foi possível traduzir',
    retry: 'Tentar novamente'
  }
}
```

### Rules for hosts
- **Do not swap the message content.** Never replace `document.content` (or any field of the envelope) with the translated text. Pass the original messages in `documents` and provide the translation only through `getTranslation`. Reply, edit and selection payloads always use the original document.
- `getTranslation` must be cheap and side-effect free: it runs on every render of a supported card. Trigger requests only from `onTranslate`.
- Report failures through `getTranslation` (`status: 'error'`). Errors thrown or promises rejected by `onTranslate` are swallowed by the cards.

### Security notes
- Translated strings are treated as untrusted input and go through the same sanitization pipeline as the original field of each card. Footer labels and languages are rendered with text interpolation only (never `v-html`).
- Translating sends message content to the host's translation provider. The host is responsible for consent, data-protection rules and for not sending content that must not leave the platform.

## Native Form Card
A structured form (several fields answered in a single interaction, optionally split in steps) is rendered when the bot sends an `application/vnd.blip.form+json` message.

> **Which type to send:** the platform deserializes `application/vnd.lime.input+json` into Lime's fixed `Input` type, which only keeps `label` and `validation.rule`/`type`/`regex`/`error`, so `fields`, `steps`, `submitLabel` and every other property below are dropped before the message reaches the client (the card then shows only the opening text and a default "Enviar" button). To use the form, send the same content under `application/vnd.blip.form+json`, which the platform forwards untouched. No backend change is needed: the content is authored in the bot flow. The card still also renders an `application/vnd.lime.input+json` whose `validation.type` is `application/vnd.lime.form+json` for hosts that deliver the content without the platform filtering, but flows should use `application/vnd.blip.form+json`. Only Blip Chat renders this type; other channels (e.g. WhatsApp) do not know it. What the bot receives is an `application/json` message, as described below.

```json
{
  "type": "application/vnd.blip.form+json",
  "content": {
    "label": { "type": "text/plain", "value": "Please fill in the fields below:" },
    "validation": {
      "submitLabel": "Send",
      "fields": [
        { "id": "name", "label": "Full name", "type": "text", "required": true, "minLength": 3 },
        { "id": "email", "label": "E-mail", "type": "email", "required": true, "helpText": "We will send the protocol here." },
        { "id": "phone", "label": "Phone", "type": "tel", "mask": "(00) 00000-0000" },
        { "id": "cpf", "label": "CPF", "type": "text", "mask": "000.000.000-00", "required": true },
        { "id": "account", "label": "Account number", "type": "number", "min": 1 },
        { "id": "visit", "label": "Visit date", "type": "date", "min": "2026-01-01" },
        { "id": "reason", "label": "Reason", "type": "select", "required": true, "options": [{ "value": "bill", "label": "Bill copy" }] },
        { "id": "state", "label": "State", "type": "select", "required": true, "searchable": true, "options": [{ "value": "MT", "label": "Mato Grosso" }, { "value": "SP", "label": "São Paulo" }] },
        { "id": "city", "label": "City", "type": "select", "required": true, "searchable": true, "dependsOn": "state", "options": { "MT": [{ "value": "5103403", "label": "Cuiabá" }], "SP": [{ "value": "3550308", "label": "São Paulo" }] } },
        { "id": "topics", "label": "Topics", "type": "checkbox", "options": [{ "value": "bill", "label": "Bill" }, { "value": "meter", "label": "Meter" }] },
        { "id": "photo", "label": "Meter photo", "type": "file", "accept": "image/*,application/pdf", "maxSizeMb": 5 },
        { "id": "comprovantes", "label": "Supporting documents", "type": "file", "multiple": true, "maxFiles": 5, "accept": "image/*,application/pdf" }
      ]
    }
  }
}
```

**Form properties** (`validation`)

| Property | Description |
| --- | --- |
| `fields` | Fields of a single-step form. |
| `steps` | `[{ "title"?: string, "fields": Field[] }]`. When present and non-empty, `fields` is ignored. Steps left without valid fields are dropped. |
| `submitLabel` / `nextLabel` / `backLabel` | Button labels. Defaults: `Enviar`, `Continuar`, `Voltar`. |
| `messages` | Overrides the default (pt-BR) validation messages by key: `required`, `email`, `tel`, `minLength`, `maxLength`, `min`, `max`, `pattern`, `mask`, `fileType`, `fileSize`, `uploadFailed`, `uploading`, `maxFiles`, `option`, `dependsOn`, `noOptions`, `noResults`, `lookupLoading`, `lookupPending`, `lookupNotFound`, `lookupFailed`. `{min}`, `{max}`, `{mask}` and `{field}` (label of the field a dependent field waits for) are replaced. |

**Field types** (unknown types are rendered as `text`)

| `type` | Rendered as | Value sent |
| --- | --- | --- |
| `text` | text input | string |
| `number` | number input (`min`/`max`) | string |
| `email` | e-mail input (e-mail keyboard/autocomplete) | string |
| `tel` | phone input; without `mask`, 8 to 15 digits are required | string |
| `date` | date input (`min`/`max` as `YYYY-MM-DD`) | `YYYY-MM-DD` |
| `textarea` | multi-line text | string |
| `select` | dropdown (`options`); with `searchable: true`, a text box that filters the options while typing | option `value` |
| `radio` | radio group (`options`) | option `value` |
| `checkbox` | checkbox group (`options`) | array of option `value`s (`[]` when none) |
| `file` | file picker (`accept`, `maxSizeMb`, default 20) — requires `on-upload-file`. With `multiple: true`, a list of files (`maxFiles`, default 10) | uploaded media URI; with `multiple: true`, array of uploaded media URIs in the order the files were picked (`[]` when none) |

**Field properties**: `id` and `label` (required; ids must be unique across all steps), `required`, `placeholder`, `helpText`, `minLength`/`maxLength` (text, email, tel, textarea), `min`/`max` (number, date), `pattern` (JS regex source that must match the whole value; invalid expressions are ignored), `mask` (text and tel), `errorMessage` (replaces any validation message of the field, except the "wait for the upload", "too many files", dependent field and postal code lookup notices, which can only be changed with `messages.uploading`, `messages.maxFiles`, `messages.dependsOn`/`noOptions`/`noResults` and the `messages.lookup*` keys), `options` (`[{ "value", "label" }]`, or grouped by the value of another field with `dependsOn`, see below), `searchable` (select: the boolean `true` shows a search box instead of the native dropdown), `dependsOn` (select, radio, checkbox: `id` of the field whose value chooses the options), `accept` and `maxSizeMb` (file, checked for each file), `multiple` (file: the boolean `true` accepts several files in the same field; any other value, including the string `"true"`, is ignored. Turning it on or off on an existing id resets the field, like a type change) and `maxFiles` (file with `multiple`: maximum number of files, rounded down; missing, invalid or below 1 means 10), `lookup` (text and tel with `mask`: fills other fields from a web service, see "Postal code lookup" below), `value` (pre-fill, see below), `showWhen` (conditional field, see below).

- **Pre-fill** (`value`): fills a field with data the bot already knows, usually a Builder variable such as `{{contact.extras.cpf}}`. Pre-filled values are editable, validated like typed values and sent in the content and summary.
  - `text`, `number`, `email`, `tel`, `date`, `textarea`: a string, trimmed (numbers are converted to strings). With a `mask`, the value is formatted with it (`"12345678909"` → `123.456.789-09`). `number` values must follow the HTML number format (`42`, `-1.5`, `2.5e1`; not `+5`, `0x10` or `1.`) and `date` values must be a valid `YYYY-MM-DD`; anything else is ignored.
  - `select` / `radio`: used only when it matches one option `value`; otherwise the field starts empty.
  - `checkbox`: an array (or a single string) of option values; values that are not options are dropped and the result follows the options order.
  - `file`: not supported, `value` is ignored.
  - A string that still contains an unresolved variable (`{{...}}` anywhere, e.g. `"{{contact.extras.cpf}}"` or `"Rua {{contact.street}}"` when the contact has no such data) is treated as empty. In a `checkbox` array, only those items are dropped.
  - A pre-filled value that is invalid (e.g. `"maria@email"` in an `email` field) is not flagged on load. It shows its error and blocks sending when the user tries to continue.
  - Pre-fills are applied when the card is created. If the same card later receives an updated document, only newly added fields are pre-filled; values of existing fields (including the user's edits) are kept. A field that keeps its `id` but changes `type` keeps its current value only if it is valid for the new type under these same rules (e.g. a text `"abc"` does not survive a change to a `select` without such option); otherwise it gets the pre-fill of its new type. A `select`/`radio` value that is no longer among the `options` counts as empty (required error, or sent as `""`), and `checkbox` values keep only existing options.
  - **Privacy**: pre-fill only the data the user needs to confirm or that the form needs (data minimisation). Pre-filled values are part of the bot message: they remain visible in the conversation history and transcripts, and in older cards that are shown disabled.
- **Valid state**: text inputs, selects and textareas holding a valid, non-empty value get a green border (`$color-positive`) once left (or after the user tries to continue), and pre-filled fields get it right away. Empty fields, radio/checkbox groups and `file` fields (which show ✓ after the upload) keep the neutral style. Error style takes precedence.

```json
{ "id": "cpf", "label": "CPF do titular", "type": "text", "mask": "000.000.000-00", "required": true, "value": "{{contact.extras.cpf}}" }
```

- **Searchable select** (`"searchable": true`, select only): for long lists such as cities. The user types and the list shows the options whose label contains the text, ignoring case and accents (`sao` finds `São Paulo`): the exact label first, then the ones that start with the text, then the others. Arrow keys move through the options, Enter or a tap chooses one, Escape closes the list. At most 50 options are listed at a time, with "Mostrando 50 de N. Digite para filtrar."; typing narrows the list down. Typing an exact label (ignoring case and accents) chooses it. Text that is not an option is not an answer: it shows the `option` error ("Escolha uma opção da lista.") and blocks sending. The value sent is the option `value`, as in a plain select. Any other value of `searchable` keeps the native dropdown.
- **Options that depend on another field** (`dependsOn`, select, radio and checkbox): `options` is an object whose keys are the values of the field named in `dependsOn` and whose values are the option lists for each one (e.g. cities grouped by state). The field shows only the group of the current value of that field:
  - Until that field has a valid value, the field shows the `dependsOn` notice ("Escolha primeiro: Estado.") and cannot be answered (a select is disabled; radio and checkbox groups show no options). When the user tries to continue, the focus goes to the field it waits for. When the flow sent no group for the chosen value, the field shows the `noOptions` notice ("Nenhuma opção disponível."), does not block sending and is sent empty.
  - When that field changes, the answer of the dependent field is cleared (unless it is also an option of the new group), without showing an error before the user answers again. Dependencies can be chained (state → city → district).
  - The field it depends on must come before it (same or earlier step) and hold a single value (`text`, `number`, `email`, `tel`, `date`, `textarea`, `select` or `radio`); its value is matched to the keys as text (`"SP"`, `"5103403"`). A field with grouped `options` but without such a `dependsOn` is ignored, and `dependsOn` is ignored when `options` is a list.
  - A `value` pre-fill may be an option of any group: it counts only while it belongs to the group of the current value of the field it depends on, and when that value changes it is kept only if it belongs to the new group (like any answer). Pre-fill both fields together (e.g. the state and the city of the contact).
  - Every group travels in the bot message: for very long lists (e.g. every city of Brazil), send only the states/regions the journey needs.

```json
{ "id": "cidade", "label": "Cidade", "type": "select", "required": true, "searchable": true, "dependsOn": "estado",
  "options": { "MT": [{ "value": "5103403", "label": "Cuiabá" }, { "value": "5108402", "label": "Várzea Grande" }],
               "MS": [{ "value": "5002704", "label": "Campo Grande" }] } }
```

- **Masks**: `0` is a digit, `A` a letter, `*` a letter or digit; any other character is a literal inserted automatically, e.g. `000.000.000-00`, `(00) 00000-0000`, `00000-000`. The value is formatted while typing and is sent as displayed. A masked field is valid only when completely filled.
- **Postal code lookup** (`lookup`): when the `mask` of the field is complete, the card looks the value up in a web service chosen by the bot flow and fills other fields of the same form with the answer, so the address is asked in a single form.

```json
{ "id": "cep", "label": "CEP", "type": "text", "mask": "00000-000", "required": true,
  "lookup": { "provider": "viacep", "fill": { "rua": "logradouro", "bairro": "bairro", "cidade": "localidade", "uf": "uf" } } }
```

  - `provider: "viacep"` uses `https://viacep.com.br/ws/{value}/json/`. Another service is set with `url` (which wins over `provider`), e.g. `"url": "https://api.example.com/cep/{value}"`. The address must be `https` and contain `{value}`, which is replaced by the characters typed in the mask slots (`01001-000` → `01001000`). The request is a `GET` with `Accept: application/json`, without cookies (`credentials: 'omit'`) nor referrer, and gives up after 8 seconds. Nothing is looked up while the value is incomplete or invalid (e.g. it does not match `pattern`), in fields without `mask`, nor when `hide-options` is true.
  - `fill` maps the id of a field of the same form (any step) to the property of the JSON answer that fills it; nested properties use dots (`"endereco.rua"`). Only `text`, `number`, `email`, `tel`, `date`, `textarea` and `select` fields are filled; the found text (control characters turned into spaces, trimmed) goes through the same rules as a pre-fill `value` (mask formatting, `select` only when it matches an option `value`). A lookup without any usable entry is ignored.
  - Filled fields that are valid stay fixed (`readonly`, `select` disabled, grey background) and are sent as found. Fields left empty by the answer (e.g. a city-wide postal code without street) and invalid values stay editable. A field the user edits while the lookup runs keeps what the user typed. Editing the looked-up value again clears and unlocks what it filled; answers of a previous value are ignored.
  - A `400`/`404` answer, an answer with `"erro": true` (ViaCEP) or without a value for any mapped field shows `lookupNotFound` under the looked-up field; a network error, another HTTP error, a timeout or a service blocked by the host page shows `lookupFailed`. In both cases the fields stay free and nothing blocks sending. While the lookup runs, `lookupLoading` is shown and the form waits for it before moving on (`lookupPending`).
  - A pre-filled `value` is looked up when the card is created only when every mapped field is empty, so an address the flow already sent is kept on load; looking up another value typed by the user replaces it.
  - With `showWhen`, a hidden looked-up field is not looked up on load and does not lock the fields it filled, and a hidden filled field is sent empty, like any hidden field.
  - The service is called from the user's browser: it must accept cross-origin requests (CORS) and be allowed by the host page's `Content-Security-Policy` `connect-src` (Blip Chat allows `https://viacep.com.br`). Do not put secrets in the address: the message content is visible to the user. A service that needs credentials cannot be called by the card: it has to be reached through a backend that keeps the credentials (not provided by the card). Only the typed value is sent to the service; the answer itself is not sent to the bot, only the field values.
- **Validation** happens in real time: errors are shown under a field after it is left (or after the user tries to continue) and update while typing. The form cannot be advanced/sent while there are errors in the current step; focus goes to the first invalid field.
- **Steps**: with more than one step, a "Etapa n de N" header with a progress bar is shown; `Voltar` keeps the values and only the current step is validated before moving on. Single-step forms have no header nor back button.
- **Conditional fields** (`showWhen`): `{ "field": "<id of another field, any step>", "in": [values] }` or `{ "field": "…", "equals": value }` (string, number or boolean) shows the field only while that field holds one of the values (`in` is used when it has string, number or boolean values, others being ignored, otherwise `equals`; values are compared as strings; a `checkbox` source matches when any selected option is one of them). The field appears and disappears as the answer changes, keeping its position.
  - A hidden field is not validated (`required` and every other rule apply only while it is shown, and a pending or failed upload does not block), is sent empty (`""`, `[]` for `checkbox` and `file` with `multiple`) whatever was typed, and is left out of the summary text and of the read-only summary. What was typed is kept while the card is open and comes back if the field is shown again; it shows no error until it is left or the user tries to continue.
  - A field whose source is hidden is hidden too (chains collapse). The same applies to a field with `dependsOn` whose parent is hidden: it could not be answered, so it is hidden and sent empty. Invalid conditions are ignored and the field is always shown: not an object, unknown source (including ignored fields), the field itself, a `file` source, no values, or a cycle (A → B → A, also through `dependsOn`, e.g. a state shown only for a city that depends on that state).
  - With `steps`, a step whose fields are all hidden is skipped by `Continuar`/`Voltar` and not counted in "Etapa n de N"; the last visible step shows the submit button. The "Etapa n de N" header, its count and the back button follow the visible steps, so they may change as the user answers (a step that appears before the current one does not move the user).
  - In Builder, a hidden field reads as empty (`{{formulario@nome_conjuge}}` → empty).

```json
{ "id": "estado_civil", "label": "Estado civil", "type": "select", "required": true, "options": [{ "value": "solteiro", "label": "Solteiro(a)" }, { "value": "casado", "label": "Casado(a)" }, { "value": "uniao_estavel", "label": "União estável" }] },
{ "id": "nome_conjuge", "label": "Nome do cônjuge", "type": "text", "required": true, "showWhen": { "field": "estado_civil", "in": ["casado", "uniao_estavel"] } },
{ "id": "orgao_expedidor", "label": "Órgão expedidor", "type": "select", "options": [{ "value": "ssp", "label": "SSP" }, { "value": "outro", "label": "Outro" }] },
{ "id": "outro_orgao", "label": "Outro órgão expedidor", "type": "text", "required": true, "showWhen": { "field": "orgao_expedidor", "equals": "outro" } }
```
- Fields without an `id`, `select`/`radio`/`checkbox` fields without `options` (or with grouped `options` without a valid `dependsOn`) and `file` fields when the host does not provide `on-upload-file` are ignored. Labels are rendered as plain text.
- **Upload**: hosts enable `file` fields by passing `on-upload-file` to `blip-card`/`blip-group-card`: `(file: File) => Promise<string | { uri: string }>`. The file type (`accept`, MIME type or extension, wildcards such as `image/*`) and size are checked before calling it; the form cannot be sent while an upload is pending, and a rejected promise shows an error so the user can choose another file.
  - With `multiple: true`, several files can be picked at once or added one by one (`Escolher arquivos` / `Adicionar arquivo`, with a "n de N arquivos" counter). Each file is checked and uploaded on its own, at most 3 at a time per form (the others are shown as `Enviando…` and start when an upload finishes), is listed with its status (with the reason when it failed) and a `Remover` button, and the picker is disabled once `maxFiles` is reached. Files picked beyond the limit are left out with the `maxFiles` notice, which does not block sending. A file that failed (type, size or upload) blocks sending until it is removed; if the card receives a lower `maxFiles` after the files were picked, the extra files block sending (with the `maxFiles` message) until they are removed; `required` means at least one uploaded file.
- After the form is sent, the read-only summary shows the file name of each `file` field as a link (one link per file, separated by `, `, with `multiple`). It calls `on-media-selected(uri)` when the host provides it (blip-chat renews an expired link before opening it) and otherwise opens the address in a new tab. Only `http(s)` addresses are linked.
- `on-selected` is called with a summary text with one `label: value` line per visible field, separated by line breaks (`\n`), which message bubbles keep, so the answer reads as a list. Empty fields show `—` (also in the card's read-only summary), and line breaks inside a value (e.g. a `textarea`) become ` / `, so each line is a field. Values use the display format (dates formatted with the browser locale, option labels for `select`/`radio`/`checkbox`, the file name as a link (`[name](https://…)`) for `file`, one per file separated by `, ` with `multiple`, so the file can still be opened from the conversation history). The second argument is `{ type: 'application/json', content: { [field.id]: value } }` containing the fields of all steps. Empty optional fields are sent as `""` (`[]` for `checkbox` and `file` with `multiple`). In the message bubble each link shows only the file name, and the collapsed preview ("Ver mais") counts only that name and never cuts a link in half. Once sent, the card shows a read-only summary.
- When `hide-options` is true, the fields and all buttons are disabled. Hosts such as blip-chat set it on every card that is not the latest message of the conversation.
- **Tracking**: pass `tracking-handlers` to `blip-card`/`blip-group-card`, an object with one optional function per tracked action. The host chooses the event names and where to send them. An error thrown by a handler is logged and does not affect the form.
  - `onFormFieldUsed`: once per field when the form is shown, including fields of other steps and fields hidden by `showWhen`. Ignored fields are not reported.
  - `onFormFieldFilled`: once per filled field when the user confirms it with `Continuar` or the submit button (pre-filled values included; empty and hidden fields are not reported).
  - Each function receives a single object: `{ messageId, fieldId, fieldType, required, step, stepCount }`. `messageId` is the `id` of the document (`undefined` when it has none), and `step`/`stepCount` count every step of the form, including the ones hidden by `showWhen`. Answers, pre-filled values, labels and options are never included, since they may hold customer data; do not write customer data in field ids.
  - Nothing is reported while `hide-options` is true. "Once" applies to each card instance: a form that is rendered again reports its events again.

```html
<blip-card :document="document" :tracking-handlers="trackingHandlers" />
```

```js
trackingHandlers: {
  onFormFieldUsed: (data) => analytics.track('<event name>', data),
  onFormFieldFilled: (data) => analytics.track('<event name>', data)
}
```

**Reading the answers in Builder** (no backend change is required; verified against Take.Blip.Builder 0.7.524 and on HMG):

- Save the user input of the state that waits for the form in a variable (e.g. `formulario`). It holds the JSON content, and each field is read with `{{formulario@<field id>}}` (e.g. `{{formulario@cpf}}`).
- Leave the input validation of that state empty or set it to type `application/json`. A type validation of `application/vnd.lime.form+json` or `application/vnd.blip.form+json` rejects the answer, because the reply is `application/json`.
- Use only letters, digits and `_` in field ids (`data_visita`, not `data-visita`): the variable property syntax does not accept `-`, and `.` is read as a nested property.
- `checkbox` values are returned as a JSON array (`{{formulario@topicos}}` → `["conta","medidor"]`); indexes such as `@topicos[0]` are not supported, so use a script to split them.
- `file` fields with `multiple` are returned as a JSON array of links, like `checkbox` (`{{formulario@comprovantes}}` → `["https://…","https://…"]`); each link is signed for a limited time, as below.
- Fields filled by a postal code lookup are read like any other field (`{{formulario@rua}}`): the bot receives the postal code, the found address and what the user typed in the same answer.
- `file` values are media links signed for a limited time (30 minutes for blip-chat uploads on HMG). Forward or store the file within that window, or renew the link with the `set /refresh-media-uri` command to `postmaster@media.msging.net`.

## Contributions

Any contribution to the code via pull request would be nice and any idea and/or suggestion are very welcome.

However, please do not feel bad if your pull requests or contributions do not get merged or implemented into `blip-cards`.

### Building #

```bash
# install dependencies
npm install

# serve with hot reload at localhost:8081
npm run dev

# build for production with minification
npm run bundle:min
```

<a id="license"></a>
## License
`blip-cards` is open-sourced software licensed under the [MIT license](http://opensource.org/licenses/MIT).

### MUST READ TO COMMIT AND TO GENERATE A PULL REQUEST #

We follow some rules to create commits and generate pull request, those rules can be found here: (https://www.conventionalcommits.org/en/v1.0.0-beta.2/) and it is something that **YOU MUST DO**, if you don't, messages
like this one will be show on semantic release pipeline (https://dev.azure.com/curupira/BLiP/, takenet.blip-cards-vue-components pipeline): **There are no relevant changes, so no new version is released**.

e.g.:
<type>[optional scope]: <description>
- feat: blip cards update audio
- feat(blipCards): create a new component
- fix: survey card component is not show correctly
- fix(BlipCards): text component should accept hiphen

### Steps to generate a version manually: #

1 - Create a Branch with the name following the semantic releases pattern (https://github.com/semantic-release/semantic-release/blob/master/docs/usage/configuration.md#branches) to generate versions from any branch.
e.g.: 2.11.x


2 - Make your changes on the project


3 - Add the semantic releases configurations on the project's package.json file. e.g.:
```json
"release": {
  "branch": "2.11.x"
}
```


4 - Commit then using the semantic release as showed above. e.g:

  ```shell
  git commit "fix(BlipCards): text component should accept hiphen"
  ```


5 - Push your changes.


6 - Run your pipeline manually using your branch as origin


7 - If succeed your build will run correctly and the version will be generated following the version sequence.

  e.g.: Previous Version: 2.11.3. New Version: 2.11.4.


8 - After generate your version, before merge into the master, undo the modification on the **package.json** file, because the semantic release branch configuration can not be send to the master branch.

