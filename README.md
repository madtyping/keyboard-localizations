# @madtyping/keyboard-localizations

Keyboard physical layouts and localization definitions for Mad Typing tools, with full TypeScript support. The package includes reusable physical layouts, regional keyboard localizations, base key metadata for custom layout builders, and helpers for validating and composing layouts.

## Installation

```bash
npm install @madtyping/keyboard-localizations
```

## Usage

### Importing Types

```typescript
import type {
  KeyboardLayout,
  KeyboardLocalization,
  PhysicalLayout,
  LogicalLayout,
  KeyDefinition,
  KeyMapping,
  CharacterMapping,
  EnterShapeId,
  OSType
} from '@madtyping/keyboard-localizations';
```

### Working With Layouts

```typescript
import {
  getKeyboardLayout,
  getKeyboardLocalizationById,
  keyboardLocalizations,
  physicalLayouts,
  ansiPhysicalLayout,
  isoPhysicalLayout,
  ansiMacPhysicalLayout,
  isoMacPhysicalLayout,
  jisPhysicalLayout,
  baseKeyCodes,
  baseKeyGroups,
  baseKeyByCode,
  enterShapeSpecs,
  computeEnterGeometry,
  renderEnterShape,
  extendKeyboardLayout,
  mergeLogicalLayouts,
  createKeyboardLayout,
  validateKeyboardLayout,
  getDeadKeys,
  getCharactersForKey,
  modifierCodes
} from '@madtyping/keyboard-localizations';

const usLayout = getKeyboardLayout('en-us-iso-windows');
const allLocalizations = keyboardLocalizations;
const allPhysicalLayouts = physicalLayouts;

const enterGeometry = computeEnterGeometry('iso-l');
const spaceDefaults = baseKeyByCode.get('Space');
```

For a single preset, use the lazy entry point. The `/core` entry point contains physical templates, types and utilities.

```typescript
import {loadKeyboardPreset} from '@madtyping/keyboard-localizations/presets';

const dutch = await loadKeyboardPreset('nl-nl-ansi-windows');
const acuteE = dutch?.compositions?.["'"]?.e; // é
```

All three entry points support ESM and CommonJS. Unknown IDs return `undefined`.

## Layout Model

### Physical Layouts

Physical layouts define the physical grid of keys: `KeyboardEvent.code`, row placement, optional label overrides, optional size factors, optional absolute positions, and optional Enter key shape presets.

Included layouts:

- `ansiPhysicalLayout` - Standard ANSI layout
- `isoPhysicalLayout` - Standard ISO layout with shaped ISO Enter
- `ansiMacPhysicalLayout` - ANSI layout for Mac
- `isoMacPhysicalLayout` - ISO layout for Mac with shaped ISO Enter
- `jisPhysicalLayout` - Windows JIS 109 with Japanese IME keys
- `jisMacPhysicalLayout` - Apple JIS writing block with Eisu and Kana keys
- `abnt2PhysicalLayout` - Brazilian ABNT2 keyboard
- `physicalLayouts` - Array containing all included physical layouts

### Custom Physical Layouts

Custom layouts use the same `PhysicalLayout` and `KeyDefinition` types as the bundled layouts. `row` is required. Size and position fields are optional:

- `widthFactor` - horizontal slot span; defaults to `1`
- `heightFactor` - vertical slot span; defaults to `1`, ignored when `enterShape` is set
- `xOffset` - explicit horizontal position in slot units from the row start
- `yOffset` - explicit vertical position in slot units from the layout top
- `enterShape` - preset shaped Enter geometry: `'ansi-bar' | 'iso-l' | 'iso-l-stepped' | 'bae'`

Slot units are renderer-neutral: one slot corresponds to `baseSize + gap` in the consuming app. A width of `1.5` means `1.5 * baseSize + 0.5 * gap`.

```typescript
import type {PhysicalLayout} from '@madtyping/keyboard-localizations';

export const customPhysicalLayout: PhysicalLayout = {
  label: 'Custom Split ISO',
  id: 'custom-split-iso',
  definition: [
    {code: 'KeyQ', row: 1, xOffset: 0},
    {code: 'KeyW', row: 1},
    {code: 'Enter', label: 'Enter', row: 1, enterShape: 'iso-l'},
    {code: 'Space', label: 'Space', row: 4, widthFactor: 3, xOffset: 4.5},
    {code: 'AltRight', label: 'AltGr', row: 4, widthFactor: 1.25}
  ]
};
```

### General Definitions

The package exports general key and Enter shape metadata used by custom layout builders:

- `baseKeyCodes` - curated base `KeyboardEvent.code` list for letters, digits, punctuation, modifiers, whitespace, editing, and international/IME keys
- `baseKeyGroups` - display groups for the base key list
- `baseKeyByCode` - lookup map for base key metadata
- `searchKeyCodes(query)` - looks up codes, labels and aliases, with exact matches first
- `enterShapeSpecs` / `enterShapeIds` - available Enter key shape presets
- `computeEnterGeometry()` - returns shape bounds and rect offsets in base units
- `renderEnterShape()` - returns renderer-friendly dimensions and clip path data

### Localization Layouts

Localization layouts define regional/language-specific character mappings:

- Base characters and shifted variants
- AltGr combinations
- Dead key sequences for accented characters
- OS-specific modifier combinations

Each `CharacterMapping` is character-first: one entry per produced character, with `modifiers` listing every modifier path that can produce it.

For the static JSON maps, read entries without `sequence` for direct strokes. A pending accent has `isDead: true`. A sequence such as `ShiftLeft+Digit6+KeyE` gives the prefix stroke followed by the final key. The entry's `modifiers` apply to that final key.

Where two routes give the same character on the same key, the direct mapping takes priority. The optional `compositions` table preserves all supported pairs, indexed by the prefix's `char` and the next input text. This includes spacing accents on Space and alternate ways to type the same character. For example, US-International has both AltGr+E and apostrophe followed by E for `é`. An absent pair leaves fallback behavior to the OS.

### Complete Layouts

A `KeyboardLayout` combines localization metadata, one physical layout, one logical character map, and an OS type:

```typescript
type KeyboardLayout = {
  label: string;
  id: string;
  languageCode: string;
  language: string;
  physical: PhysicalLayout;
  logical: LogicalLayout;
  compositions?: Record<string, Record<string, string>>;
  os: OSType;
};
```

## Available Keyboard Localizations

The package includes 60 presets. The following 20 localizations each have a Windows and a macOS preset. The table gives the exact ID for each.

| Input source | Windows | macOS |
| --- | --- | --- |
| Russian | `ru-ru-ansi-windows` | `ru-ru-iso-mac` |
| Italian / Italian Pro (QWERTY) | `it-it-iso-windows` | `it-it-iso-mac` |
| Polish Programmers / Polish Pro | `pl-pl-ansi-windows` | `pl-pl-iso-mac` |
| Turkish Q / Turkish QWERTY | `tr-tr-iso-windows` | `tr-tr-iso-mac` |
| Persian (Iran) | `fa-ir-ansi-windows` | `fa-ir-ansi-mac` |
| Bangla (Bangladesh) | `bn-bd-ansi-windows` | `bn-bd-ansi-mac` |
| Urdu (Pakistan) | `ur-pk-ansi-windows` | `ur-pk-ansi-mac` |
| Thai Kedmanee / Thai | `th-th-ansi-windows` | `th-th-ansi-mac` |
| Telugu | `te-in-ansi-windows` | `te-in-ansi-mac` |
| Dutch (Netherlands), US-International / Dutch | `nl-nl-ansi-windows` | `nl-nl-iso-mac` |
| Ukrainian Enhanced / Ukrainian | `uk-ua-iso-windows` | `uk-ua-iso-mac` |
| Romanian Standard | `ro-ro-iso-windows` | `ro-ro-iso-mac` |
| Greek | `el-gr-iso-windows` | `el-gr-iso-mac` |
| Hungarian | `hu-hu-iso-windows` | `hu-hu-iso-mac` |
| Swedish | `sv-se-iso-windows` | `sv-se-iso-mac` |
| Bulgarian | `bg-bg-iso-windows` | `bg-bg-iso-mac` |
| Slovak | `sk-sk-iso-windows` | `sk-sk-iso-mac` |
| Danish | `da-dk-iso-windows` | `da-dk-iso-mac` |
| Norwegian Bokmål | `nb-no-iso-windows` | `nb-no-iso-mac` |
| Portuguese (Portugal) | `pt-pt-iso-windows` | `pt-pt-iso-mac` |

These are static maps based on the [Unicode keyboard archive](https://www.unicode.org/cldr/cldr-aux/production/keyboards/) for Windows 10 and OS X 10.9. The 20 Windows maps include corrections checked against Windows 11 keyboard tables. The Mac maps remain historical references pending checks on current macOS.

Each CLDR-based JSON map has a TypeScript registration that identifies the source XML. The Windows mappings follow the [Microsoft keyboard catalog](https://learn.microsoft.com/en-us/globalization/windows-keyboard-layouts), including Caps Lock corrections for [US-International](https://learn.microsoft.com/en-us/globalization/keyboards/kbdusx.html) and [Bulgarian](https://learn.microsoft.com/en-us/globalization/keyboards/kbdbulg.html).

### Input method presets

| Input keys | Windows | macOS |
| --- | --- | --- |
| Simplified Chinese, mainland Pinyin | `zh-cn-pinyin-ansi-windows` | `zh-cn-pinyin-ansi-mac` |
| Traditional Chinese, Taiwan Zhuyin (Standard Bopomofo) | `zh-tw-zhuyin-ansi-windows` | `zh-tw-zhuyin-ansi-mac` |
| Japanese JIS Latin keys for Romaji | `ja-jp-jis-windows` | `ja-jp-jis-mac` |
| Japanese JIS Kana | `ja-jp-kana-jis-windows` | `ja-jp-kana-jis-mac` |

Pinyin uses QWERTY input codes. Zhuyin maps the 37 symbols and four printed tones, with Space for the first tone. Romaji gives the Latin input letters. Kana gives hiragana, small kana and marks. These maps describe keystrokes and legends before conversion. The OS handles mode switching, punctuation preferences, composition, candidate selection and committing Hanzi or kanji. For Apple JIS the preset assumes ¥ on the yen key and a backslash with Option.

The Chinese maps follow [Apple Pinyin](https://support.apple.com/guide/chinese-input-method/cimpys11836/mac), [Apple Zhuyin](https://support.apple.com/guide/chinese-input-method/cimzt15531/mac) and [Microsoft Standard Bopomofo](https://support.microsoft.com/en-us/windows/hardware/input-devices/microsoft-traditional-chinese-ime). Japanese key labels and positions follow [W3C key codes](https://www.w3.org/TR/uievents-code/), [Microsoft Japanese IME](https://support.microsoft.com/en-us/windows/hardware/input-devices/microsoft-japanese-ime) and [Apple's JIS mode keys](https://support.apple.com/guide/japanese-input-method/jpimf6ffb247/mac).

### Other presets

- `ar-sa-ansi-windows` - Arabic (101)
- `hi-in-ansi-windows` - Hindi (Devanagari INSCRIPT)
- `pt-br-abnt2-windows` - Portuguese (Brazil)
- `azerty-fr-iso-windows` - AZERTY (French) with ISO physical layout for Windows
- `cs-cz-iso-windows` - Czech (Czech Republic) with ISO physical layout for Windows
- `de-de-iso-windows` - German (Germany) with ISO physical layout for Windows
- `en-us-ansi-mac` - English (US) with ANSI physical layout for macOS
- `en-us-ansi-windows` - English (US) with ANSI physical layout for Windows
- `en-us-iso-mac` - English (US) with ISO physical layout for macOS
- `en-uk-iso-windows` - English (UK) with ISO physical layout for Windows
- `en-us-iso-windows` - English (US) with ISO physical layout for Windows
- `es-es-iso-windows` - Spanish (Spain) with ISO physical layout for Windows

The Arabic and Hindi maps use the Unicode Windows archive with ANSI positions. The Windows 11 tables for Arabic 101, Devanagari INSCRIPT, Brazilian ABNT2 and Japanese 106/109 were used to check the writing keys and modifier states. The Arabic map includes the [Saudi riyal sign](https://www.unicode.org/versions/Unicode17.0.0/core-spec/chapter-22/) on AltGr+S. The Brazilian map includes the extra slash key, numeric keypad separators and 54 dead-key pairs.

The older TypeScript maps use a smaller set of modifier paths and may represent accent keys as combining marks. Only layouts with a `compositions` table provide the full list of pairs for their source.

## Utility Functions

- `extendKeyboardLayout()` - Extend a layout with additional character mappings
- `mergeLogicalLayouts()` - Merge two logical layouts
- `createKeyboardLayout()` - Create a complete keyboard layout with language metadata
- `validateKeyboardLayout()` - Remove logical mappings for keys not present in the physical definition
- `getDeadKeys()` - Get all dead keys from a layout
- `getCharactersForKey()` - Get all characters for a specific key
- `modifierCodes` - Map of available modifier key codes

`createKeyboardLayout()` signature:

```typescript
createKeyboardLayout(
  id,
  label,
  languageCode,
  language,
  physical,
  logical,
  os
);
```

## Types Reference

### KeyDefinition

```typescript
type KeyDefinition = {
  code: string;
  row: number;
  label?: string;
  widthFactor?: number;
  heightFactor?: number;
  xOffset?: number;
  yOffset?: number;
  enterShape?: EnterShapeId;
};
```

### CharacterMapping

```typescript
type CharacterMapping = {
  char: string;
  modifiers: string[][];
  sequence?: string;
  isDead?: true;
};
```

### KeyMapping

```typescript
type KeyMapping = {
  chars: CharacterMapping[];
};
```

### PhysicalLayout

```typescript
type PhysicalLayout = {
  label: string;
  id: string;
  definition: KeyDefinition[];
};
```

### LogicalLayout

```typescript
type LogicalLayout = Record<string, KeyMapping>;
```

## Contributing

The repository includes the static maps and their registrations. Builds and tests work offline after installing the package dependencies.

1. Fork the repository.
2. Record your keyboard layout as JSON using the [Keyboard Layout Builder](https://keyboard.madtyping.com/) or write the map directly.
3. Add the map and its TypeScript registration to the appropriate directory.
   - `src/physicalLayouts/` for reusable physical layouts
   - `src/localizations/` for complete keyboard localizations
4. Register new physical layouts in `src/physicalLayouts/index.ts`.
5. Register new localizations in `src/localizations/index.ts` and `src/presets.ts`.
6. Run `npm test`.
7. Submit a pull request.

## License

Code is covered by the MIT License in `LICENSE`. Keyboard data derived from Unicode CLDR is © Unicode, Inc. and is distributed under the Unicode License v3 in `LICENSE-UNICODE.txt`.

## Repository

https://github.com/madtyping/keyboard-localizations
