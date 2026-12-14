// Japanese input legends and W3C JIS positions. See the input method notes in README.md.
import type {KeyboardLayout, LogicalLayout} from '../../types.js';
import {jisMacPhysicalLayout} from '../../physicalLayouts/jisMac';
import data from './ja-jp-jis-mac.json';

export const jaJpJisMac: KeyboardLayout = {
  id: 'ja-jp-jis-mac', label: "Japanese - Romaji · JIS (macOS)",
  languageCode: 'ja-jp', language: "Japanese", os: 'mac',
  physical: jisMacPhysicalLayout,
  logical: data.logical as LogicalLayout,
  bindings: {"Lang1":{"base":{"kind":"action","code":"Lang1"}},"Lang2":{"base":{"kind":"action","code":"Lang2"}}},
};
