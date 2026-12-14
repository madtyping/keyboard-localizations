# @madtyping/keyboard-localizations

Static keyboard maps and physical layouts for Windows and macOS. Look up what a physical key types, display keyboard legends, or build a custom layout. The package includes TypeScript declarations and has no runtime dependencies.

[Quick start](#quick-start) · [Preset IDs](#available-keyboard-localizations) · [Reading a map](#reading-a-map) · [Custom layouts](#custom-layouts) · [Sources and limitations](#sources-and-limitations)

## Quick start

Requires Node.js 26.14.0 or later.

```sh
npm install @madtyping/keyboard-localizations
```

To load one layout, pass an ID from the [catalog](#available-keyboard-localizations) to `loadKeyboardPreset`. Importing from `/presets` lets you load the selected map on demand.

```ts
import { loadKeyboardPreset } from '@madtyping/keyboard-localizations/presets';
import { getCharactersForKey } from '@madtyping/keyboard-localizations/core';

const czech = await loadKeyboardPreset('cs-cz-iso-windows');
if (czech) {
  console.log(getCharactersForKey(czech, 'Digit2')); // ['ě', '2', 'Ě']
}
```

For a layout picker or synchronous lookup, import the full catalog from the package root.

```ts
import { getKeyboardLayout, keyboardLocalizations } from '@madtyping/keyboard-localizations';

const macLayouts = keyboardLocalizations.filter(layout => layout.os === 'mac');
const us = getKeyboardLayout('en-us-ansi-mac');
console.log(us?.physical.id); // 'ansi-mac'
```

All three entry points support ESM and CommonJS. The root also exports the lazy loader and everything in `/core`. Both `getKeyboardLayout` and `getKeyboardLocalizationById` return `undefined` for an unknown ID. The async loader resolves to `undefined` in that case.

## Available Keyboard Localizations

The table lists all 60 presets. Each row pairs the corresponding layouts, even when the physical keyboard differs. A dash (—) means the package has no preset for that platform.

| Layout and variant | Windows | macOS |
| --- | --- | --- |
| Arabic (Saudi Arabia, 101) | `ar-sa-ansi-windows` | — |
| Bangla (Bangladesh) | `bn-bd-ansi-windows` | `bn-bd-ansi-mac` |
| Bulgarian | `bg-bg-iso-windows` | `bg-bg-iso-mac` |
| Chinese (Simplified, mainland China) · Pinyin | `zh-cn-pinyin-ansi-windows` | `zh-cn-pinyin-ansi-mac` |
| Chinese (Traditional, Taiwan) · Zhuyin (Bopomofo) | `zh-tw-zhuyin-ansi-windows` | `zh-tw-zhuyin-ansi-mac` |
| Czech (Czech Republic) | `cs-cz-iso-windows` | — |
| Danish | `da-dk-iso-windows` | `da-dk-iso-mac` |
| Dutch (Netherlands, US-International on Windows) | `nl-nl-ansi-windows` | `nl-nl-iso-mac` |
| English (UK, ISO) | `en-uk-iso-windows` | — |
| English (US, ANSI) | `en-us-ansi-windows` | `en-us-ansi-mac` |
| English (US, ISO) | `en-us-iso-windows` | `en-us-iso-mac` |
| French (France, AZERTY) | `azerty-fr-iso-windows` | — |
| German (Germany) | `de-de-iso-windows` | — |
| Greek | `el-gr-iso-windows` | `el-gr-iso-mac` |
| Hindi (India, Devanagari INSCRIPT) | `hi-in-ansi-windows` | — |
| Hungarian | `hu-hu-iso-windows` | `hu-hu-iso-mac` |
| Italian (QWERTY, Italian Pro on macOS) | `it-it-iso-windows` | `it-it-iso-mac` |
| Japanese (JIS, Kana) | `ja-jp-kana-jis-windows` | `ja-jp-kana-jis-mac` |
| Japanese (JIS, Romaji) | `ja-jp-jis-windows` | `ja-jp-jis-mac` |
| Norwegian Bokmål | `nb-no-iso-windows` | `nb-no-iso-mac` |
| Persian (Iran) | `fa-ir-ansi-windows` | `fa-ir-ansi-mac` |
| Polish (Programmers on Windows, Pro on macOS) | `pl-pl-ansi-windows` | `pl-pl-iso-mac` |
| Portuguese (Brazil, ABNT2) | `pt-br-abnt2-windows` | — |
| Portuguese (Portugal) | `pt-pt-iso-windows` | `pt-pt-iso-mac` |
| Romanian (Standard) | `ro-ro-iso-windows` | `ro-ro-iso-mac` |
| Russian | `ru-ru-ansi-windows` | `ru-ru-iso-mac` |
| Slovak | `sk-sk-iso-windows` | `sk-sk-iso-mac` |
| Spanish (Spain) | `es-es-iso-windows` | — |
| Swedish | `sv-se-iso-windows` | `sv-se-iso-mac` |
| Telugu (India) | `te-in-ansi-windows` | `te-in-ansi-mac` |
| Thai (Kedmanee on Windows) | `th-th-ansi-windows` | `th-th-ansi-mac` |
| Turkish (Q on Windows, QWERTY on macOS) | `tr-tr-iso-windows` | `tr-tr-iso-mac` |
| Ukrainian (Enhanced on Windows) | `uk-ua-iso-windows` | `uk-ua-iso-mac` |
| Urdu (Pakistan) | `ur-pk-ansi-windows` | `ur-pk-ansi-mac` |

## Reading a map

A `KeyboardLayout` combines an ID, label, language and OS with two views of the same keys.

- `physical.definition` contains the key positions, dimensions and printed legends. Identify a key by its [`KeyboardEvent.code`](https://www.w3.org/TR/uievents-code/), such as `KeyE`.
- `logical[code].chars` lists the possible outputs. Each `CharacterMapping` has a `char` string, which can contain multiple characters, and a list of alternative `modifiers` paths. An empty path means no modifiers. For example, `[['ShiftLeft'], ['ShiftRight']]` accepts either Shift key.

### Direct strokes and dead keys

For a single stroke, look for a mapping without `sequence`. A mapping with `isDead: true` starts a pending accent. Use `getDeadKeys(layout)` to find these keys. A sequence such as `ShiftLeft+Digit6+KeyE` means Shift+6 followed by E. The mapping's modifiers apply to the final key.

On US-International, AltGr+E and apostrophe followed by E can both produce `é`. The direct mapping stays on `KeyE`. The optional `compositions` table preserves alternate results, indexed by the accent and the following text.

```ts
import { loadKeyboardPreset } from '@madtyping/keyboard-localizations/presets';

const dutch = await loadKeyboardPreset('nl-nl-ansi-windows');
const acute = dutch?.compositions?.["'"];
console.log(acute?.e);     // 'é'
console.log(acute?.[' ']); // "'" after apostrophe and Space
```

Some older maps list fewer modifier paths and use combining marks for accents. A missing pair leaves fallback behavior to the operating system.

### Chinese and Japanese input

The maps describe the keys before conversion. Pinyin and Romaji use Latin letters. Standard Zhuyin maps 37 symbols and four printed tones, with Space for the first tone. Kana maps hiragana, small kana and marks. The Apple JIS Romaji preset assumes ¥ on the yen key and a backslash with Option.

The operating system's input method editor (IME) handles mode switching, composition, candidate selection and conversion to Hanzi or kanji. The package supplies static data, including named actions in `bindings` where applicable.

## Custom layouts

Import types, physical templates and helpers from `@madtyping/keyboard-localizations/core` to work without loading the preset catalog. The seven templates in `physicalLayouts` cover Windows and Mac ANSI, ISO and JIS keyboards, plus Brazilian ABNT2.

```ts
import { createKeyboardLayout, type PhysicalLayout } from '@madtyping/keyboard-localizations/core';

const physical: PhysicalLayout = {
  id: 'three-keys',
  label: 'Three keys',
  definition: [
    { code: 'ShiftLeft', row: 0, widthFactor: 1.5 },
    { code: 'KeyA', row: 0 },
    { code: 'Space', row: 0, widthFactor: 2 },
  ],
};

const layout = createKeyboardLayout('demo', 'Demo', 'en-us', 'English (US)', physical, {
  KeyA: { chars: [
    { char: 'a', modifiers: [[]] },
    { char: 'A', modifiers: [['ShiftLeft']] },
  ] },
  Space: { chars: [{ char: ' ', modifiers: [[]] }] },
}, 'windows');
```

Each `KeyDefinition` needs a `code` and a zero-based `row`. Width, height and offsets use slots. One slot equals a key's base size plus the gap between keys. Use `enterShape` for a shaped Enter key.

- **Edit a layout.** `extendKeyboardLayout` adds new characters to each key. `mergeLogicalLayouts` replaces entire key mappings with those from the overlay. `validateKeyboardLayout` returns a copy with mappings for absent keys removed.
- **Look up keys.** `searchKeyCodes` matches codes, labels and aliases. Use `baseKeyByCode` for an exact code or `baseKeyCodes` and `baseKeyGroups` to build a picker.
- **Render Enter.** Choose a shape from `enterShapeIds` or `enterShapeSpecs`. Use `computeEnterGeometry('iso-l')` for slot dimensions or `renderEnterShape('iso-l', baseSize, gap)` for dimensions and a clip path.

## Sources and limitations

The [Unicode CLDR keyboard archive](https://www.unicode.org/cldr/cldr-aux/production/keyboards/) provides Windows 10 and OS X 10.9 reference data. Each CLDR-based map's TypeScript registration links to its source XML. **The archived Mac layouts have not been verified on current macOS.** The Chinese and Japanese maps have not been tested with live IMEs.

Windows checks used installed Windows 11 keyboard tables and the [Microsoft keyboard catalog](https://learn.microsoft.com/en-us/globalization/windows-keyboard-layouts). The maps include Caps Lock corrections for [US-International](https://learn.microsoft.com/en-us/globalization/keyboards/kbdusx.html) and [Bulgarian](https://learn.microsoft.com/en-us/globalization/keyboards/kbdbulg.html). Arabic 101 includes the [Saudi riyal sign](https://www.unicode.org/versions/Unicode17.0.0/core-spec/chapter-22/) on AltGr+S.

Input method references include [Apple Pinyin](https://support.apple.com/guide/chinese-input-method/cimpys11836/mac), [Apple Zhuyin](https://support.apple.com/guide/chinese-input-method/cimzt15531/mac), [Microsoft Standard Bopomofo](https://support.microsoft.com/en-us/windows/hardware/input-devices/microsoft-traditional-chinese-ime), [Microsoft Japanese IME](https://support.microsoft.com/en-us/windows/hardware/input-devices/microsoft-japanese-ime) and [Apple JIS mode keys](https://support.apple.com/guide/japanese-input-method/jpimf6ffb247/mac).

## Contributing

In the [repository](https://github.com/madtyping/keyboard-localizations), add the static map and its registration under `src/localizations/`. Register the preset in both `src/localizations/index.ts` and `src/presets.ts`. If it needs a new physical template, add it under `src/physicalLayouts/` and export it from that directory's `index.ts`. Update the catalog and run `npm ci` followed by `npm test` to build and test the package.

## License

Code is covered by the [MIT License](LICENSE). Keyboard data derived from Unicode CLDR is © Unicode, Inc. and is distributed under the [Unicode License v3](LICENSE-UNICODE.txt).
