// Japanese input legends and W3C JIS positions. See the input method notes in README.md.
import type {KeyboardLayout, LogicalLayout} from '../../types.js';
import {jisPhysicalLayout} from '../../physicalLayouts/jis';
import data from './ja-jp-kana-jis-windows.json';

export const jaJpKanaJisWindows: KeyboardLayout = {
  id: 'ja-jp-kana-jis-windows', label: "Japanese - Kana · JIS (Windows)",
  languageCode: 'ja-jp', language: "Japanese", os: 'windows',
  physical: jisPhysicalLayout,
  logical: data.logical as LogicalLayout,
  bindings: {"Backquote":{"base":{"kind":"action","code":"ZenkakuHankaku"}},"NonConvert":{"base":{"kind":"action","code":"NonConvert"}},"Convert":{"base":{"kind":"action","code":"Convert"}},"KanaMode":{"base":{"kind":"action","code":"KanaMode"}}},
};
