// Japanese input legends and W3C JIS positions. See the input method notes in README.md.
import type {KeyboardLayout, LogicalLayout} from '../../types.js';
import {jisMacPhysicalLayout} from '../../physicalLayouts/jisMac';
import data from './ja-jp-kana-jis-mac.json';

export const jaJpKanaJisMac: KeyboardLayout = {
  id: 'ja-jp-kana-jis-mac', label: "Japanese - Kana · JIS (macOS)",
  languageCode: 'ja-jp', language: "Japanese", os: 'mac',
  physical: jisMacPhysicalLayout,
  logical: data.logical as LogicalLayout,
  bindings: {"Lang1":{"base":{"kind":"action","code":"Lang1"}},"Lang2":{"base":{"kind":"action","code":"Lang2"}}},
};
