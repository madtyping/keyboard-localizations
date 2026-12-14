import type {KeyDefinition, PhysicalLayout} from '../types.js';
import {desktopKeys} from './desktopKeys';

function legends(row: number, codes: string[], kana: string): KeyDefinition[] {
  const labels = [...kana];
  return codes.map((code, index) => ({code, row, secondaryLabel: labels[index]}));
}

function letters(row: number, keys: string, kana: string): KeyDefinition[] {
  return legends(row, [...keys].map(key => `Key${key}`), kana);
}

// NEC's 109-key Windows board and the W3C positions for Japanese 106/109.
const writingKeys: KeyDefinition[] = [
  {code: 'Backquote', row: 0, label: '半角/全角', secondaryLabel: '漢字'},
  ...legends(0, [...'1234567890'].map(digit => `Digit${digit}`), 'ぬふあうえおやゆよわ'),
  ...legends(0, ['Minus', 'Equal', 'IntlYen'], 'ほへー'),
  {code: 'Backspace', label: 'Backspace', row: 0},

  {code: 'Tab', label: 'Tab', row: 1, widthFactor: 1.5},
  ...letters(1, 'QWERTYUIOP', 'たていすかんなにらせ'),
  ...legends(1, ['BracketLeft', 'BracketRight'], '゛゜'),
  {code: 'Enter', label: 'Enter', row: 1, enterShape: 'iso-l'},

  {code: 'CapsLock', label: '英数', secondaryLabel: 'Caps Lock', row: 2, widthFactor: 1.75},
  ...letters(2, 'ASDFGHJKL', 'ちとしはきくまのり'),
  ...legends(2, ['Semicolon', 'Quote', 'Backslash'], 'れけむ'),

  {code: 'ShiftLeft', label: 'Shift', row: 3, widthFactor: 2.25},
  ...letters(3, 'ZXCVBNM', 'つさそひこみも'),
  ...legends(3, ['Comma', 'Period', 'Slash', 'IntlRo'], 'ねるめろ'),
  {code: 'ShiftRight', label: 'Shift', row: 3, widthFactor: 1.75},

  {code: 'ControlLeft', label: 'Ctrl', row: 4, widthFactor: 1.25},
  {code: 'MetaLeft', label: 'Win', row: 4, widthFactor: 1.25},
  {code: 'AltLeft', label: 'Alt', row: 4, widthFactor: 1.25},
  {code: 'NonConvert', label: '無変換', row: 4, widthFactor: 1.5},
  {code: 'Space', label: 'Space', row: 4, widthFactor: 3},
  {code: 'Convert', label: '変換', row: 4, widthFactor: 1.5},
  {code: 'KanaMode', label: 'かな', secondaryLabel: 'カタカナ', row: 4, widthFactor: 1.5},
  {code: 'AltRight', label: 'Alt', row: 4},
  {code: 'MetaRight', label: 'Win', row: 4, widthFactor: 0.75},
  {code: 'ContextMenu', label: 'Menu', row: 4, widthFactor: 0.75},
  {code: 'ControlRight', label: 'Ctrl', row: 4, widthFactor: 1.25},
];

export const jisPhysicalLayout: PhysicalLayout = {
  id: 'jis',
  label: 'JIS',
  definition: desktopKeys(writingKeys),
};
