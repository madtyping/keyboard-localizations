import {baseKeyByCode} from '../baseKeyCodes';
import type {KeyDefinition} from '../types.js';

/** Place the function, navigation and numeric clusters around a 15-unit writing block. */
export function desktopKeys(writingKeys: KeyDefinition[], abnt2 = false): KeyDefinition[] {
  const place = (code: string, row: number, xOffset: number, widthFactor = 1, heightFactor = 1): KeyDefinition => ({
    code, row, xOffset, yOffset: row === 0 ? 0 : row + 0.25, widthFactor, heightFactor,
    label: code.startsWith('Numpad') && !['NumpadEnter', 'NumpadBackspace'].includes(code)
      ? undefined : baseKeyByCode.get(code)?.defaultLabel ?? code,
  });
  const entries = writingKeys.map(key => ({...key, row: key.row + 1, yOffset: key.row + 1.25}));
  const numbers = Array.from({length: 12}, (_, index) =>
    place(`F${index + 1}`, 0, index + 2.5 + Math.floor(index / 4) * 0.5));
  const navigation = [
    ['PrintScreen', 'ScrollLock', 'Pause'],
    ['Insert', 'Home', 'PageUp'],
    ['Delete', 'End', 'PageDown'],
    [],
    ['', 'ArrowUp'],
    ['ArrowLeft', 'ArrowDown', 'ArrowRight'],
  ].flatMap((codes, row) => codes.flatMap((code, index) => code ? [place(code, row, 15.5 + index)] : []));
  const numpad = [
    place('NumLock', 1, 19), place('NumpadDivide', 1, 20), place('NumpadMultiply', 1, 21), place('NumpadSubtract', 1, 22),
    place('Numpad7', 2, 19), place('Numpad8', 2, 20), place('Numpad9', 2, 21),
    place('NumpadAdd', 2, 22, 1, abnt2 ? 1 : 2),
    place('Numpad4', 3, 19), place('Numpad5', 3, 20), place('Numpad6', 3, 21),
    ...(abnt2 ? [place('NumpadComma', 3, 22)] : []),
    place('Numpad1', 4, 19), place('Numpad2', 4, 20), place('Numpad3', 4, 21), place('NumpadEnter', 4, 22, 1, 2),
    place('Numpad0', 5, 19, 2), place('NumpadDecimal', 5, 21),
  ];
  return [place('Escape', 0, 0), ...numbers, ...entries, ...navigation, ...numpad];
}
