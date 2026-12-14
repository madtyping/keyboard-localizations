import {jisPhysicalLayout} from '../physicalLayouts/jis';
import type {KeyboardLayout, LogicalLayout} from '../types.js';
import data from './ja-jp-jis-windows.json';

// Latin output with Japanese IME mode keys available as named actions.
export const jaJpJisWindows: KeyboardLayout = {
  id: 'ja-jp-jis-windows',
  label: 'Japanese - JIS 109 (Windows)',
  languageCode: 'ja-jp',
  language: 'Japanese',
  os: 'windows',
  physical: jisPhysicalLayout,
  logical: data.logical as LogicalLayout,
  bindings: {
    Backquote: {base: {kind: 'action', code: 'ZenkakuHankaku'}},
    Digit0: {shift: {kind: 'text', text: ''}},
  },
};
