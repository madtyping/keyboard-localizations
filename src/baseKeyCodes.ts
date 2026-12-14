/**
 * Common and optional physical positions from https://www.w3.org/TR/uievents-code/.
 * Vendor entries are manually assignable even when the browser cannot observe them.
 */

export type BaseKeyGroup = 'letters' | 'digits' | 'punctuation' | 'modifiers' | 'whitespace' |
  'editing' | 'intl' | 'navigation' | 'function' | 'numpad' | 'media' | 'vendor';

export type BaseKeyCode = {
  code: string;
  defaultLabel?: string;
  group: BaseKeyGroup;
  defaultWidthFactor?: number;
  aliases?: string[];
};

const letters: BaseKeyCode[] = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(ch => ({
  code: `Key${ch}`,
  group: 'letters',
  aliases: [ch],
}));

const digits: BaseKeyCode[] = '0123456789'.split('').map(d => ({
  code: `Digit${d}`,
  group: 'digits',
  aliases: [d],
}));

const punctuation: BaseKeyCode[] = [
  {code: 'Backquote', group: 'punctuation', aliases: ['`', '~', 'grave', 'tilde', '半角/全角', 'hankaku zenkaku']},
  {code: 'Minus', group: 'punctuation', aliases: ['-', '_', 'hyphen', 'underscore']},
  {code: 'Equal', group: 'punctuation', aliases: ['=', '+', 'plus']},
  {code: 'BracketLeft', group: 'punctuation', aliases: ['[', '{', 'left bracket']},
  {code: 'BracketRight', group: 'punctuation', aliases: [']', '}', 'right bracket']},
  {code: 'Backslash', group: 'punctuation', aliases: ['\\', '|', 'pipe']},
  {code: 'Semicolon', group: 'punctuation', aliases: [';', ':', 'colon', 'ç', 'cedilha']},
  {code: 'Quote', group: 'punctuation', aliases: ["'", '"', 'apostrophe']},
  {code: 'Comma', group: 'punctuation', aliases: [',', '<', 'vírgula']},
  {code: 'Period', group: 'punctuation', aliases: ['.', '>', 'full stop', 'dot']},
  {code: 'Slash', group: 'punctuation', aliases: ['/', '?', 'solidus']},
];

const modifiers: BaseKeyCode[] = [
  {code: 'ShiftLeft', defaultLabel: 'Shift', group: 'modifiers', defaultWidthFactor: 2.25},
  {code: 'ShiftRight', defaultLabel: 'Shift', group: 'modifiers', defaultWidthFactor: 2.75},
  {code: 'ControlLeft', defaultLabel: 'Ctrl', group: 'modifiers', defaultWidthFactor: 1.25},
  {code: 'ControlRight', defaultLabel: 'Ctrl', group: 'modifiers', defaultWidthFactor: 1.25},
  {code: 'AltLeft', defaultLabel: 'Alt', group: 'modifiers', defaultWidthFactor: 1.25, aliases: ['Option', '⌥']},
  {code: 'AltRight', defaultLabel: 'Alt', group: 'modifiers', defaultWidthFactor: 1.25, aliases: ['AltGr', 'Alt Graph', 'Option', '⌥']},
  {code: 'MetaLeft', defaultLabel: 'Meta', group: 'modifiers', defaultWidthFactor: 1.25, aliases: ['Command', 'Win', 'Windows', '⌘']},
  {code: 'MetaRight', defaultLabel: 'Meta', group: 'modifiers', defaultWidthFactor: 1.25, aliases: ['Command', 'Win', 'Windows', '⌘']},
  {code: 'CapsLock', defaultLabel: 'Caps Lock', group: 'modifiers', defaultWidthFactor: 1.75},
  {code: 'ContextMenu', defaultLabel: 'Menu', group: 'modifiers', defaultWidthFactor: 1.25},
];

const whitespace: BaseKeyCode[] = [
  {code: 'Space', defaultLabel: 'Space', group: 'whitespace', defaultWidthFactor: 6.25, aliases: ['Spacebar', '␣']},
  {code: 'Tab', defaultLabel: 'Tab', group: 'whitespace', defaultWidthFactor: 1.5},
  {code: 'Enter', defaultLabel: 'Enter', group: 'whitespace', defaultWidthFactor: 2.25, aliases: ['Return', '↵']},
];

const editing: BaseKeyCode[] = [
  {code: 'Backspace', defaultLabel: 'Backspace', group: 'editing', defaultWidthFactor: 2, aliases: ['⌫', 'Rücktaste', 'Retour arrière', '退格']},
  {code: 'Delete', defaultLabel: 'Delete', group: 'editing', aliases: ['Del', '⌦', 'Entf', 'Suppr']},
  {code: 'Insert', defaultLabel: 'Insert', group: 'editing', aliases: ['Ins', 'Einfg']},
  ...['Again', 'Copy', 'Cut', 'Find', 'Open', 'Paste', 'Props', 'Select', 'Undo']
    .map((code): BaseKeyCode => ({code, group: 'editing'})),
];

const intl: BaseKeyCode[] = [
  {code: 'IntlBackslash', defaultLabel: 'Intl \\', group: 'intl', aliases: ['OEM 102', 'ISO backslash']},
  {code: 'IntlYen', defaultLabel: '¥', group: 'intl', aliases: ['Yen', '円']},
  {code: 'IntlRo', defaultLabel: 'Intl ろ', group: 'intl', aliases: ['JIS Ro', 'ABNT C1', 'ABNT2 slash']},
  {code: 'Convert', defaultLabel: '変換', group: 'intl', defaultWidthFactor: 1.25, aliases: ['Henkan', 'IME convert']},
  {code: 'NonConvert', defaultLabel: '無変換', group: 'intl', defaultWidthFactor: 1.25, aliases: ['Muhenkan', 'IME non-convert']},
  {code: 'KanaMode', defaultLabel: 'かな', group: 'intl', aliases: ['カタカナ/ひらがな/ローマ字', 'kana mode']},
  {code: 'Lang1', defaultLabel: 'カナ', group: 'intl', defaultWidthFactor: 1.25, aliases: ['かな', '한/영', 'Hangul']},
  {code: 'Lang2', defaultLabel: '한', group: 'intl', defaultWidthFactor: 1.25, aliases: ['英数', '한자', 'Hanja', 'Eisu']},
  {code: 'Lang3', defaultLabel: 'Katakana', group: 'intl', aliases: ['カタカナ']},
  {code: 'Lang4', defaultLabel: 'Hiragana', group: 'intl', aliases: ['ひらがな']},
  {code: 'Lang5', defaultLabel: 'Zenkaku/Hankaku', group: 'intl', aliases: ['全角/半角']},
  {code: 'Hiragana', defaultLabel: 'ひらがな', group: 'intl'},
  {code: 'Katakana', defaultLabel: 'カタカナ', group: 'intl'},
  {code: 'ZenkakuHankaku', defaultLabel: '半角/全角', group: 'intl', aliases: ['Full-width / Half-width', 'IME toggle']},
];

const navigation: BaseKeyCode[] = [
  {code: 'ArrowLeft', defaultLabel: '←', group: 'navigation', aliases: ['Left Arrow']},
  {code: 'ArrowRight', defaultLabel: '→', group: 'navigation', aliases: ['Right Arrow']},
  {code: 'ArrowUp', defaultLabel: '↑', group: 'navigation', aliases: ['Up Arrow']},
  {code: 'ArrowDown', defaultLabel: '↓', group: 'navigation', aliases: ['Down Arrow']},
  {code: 'Home', defaultLabel: 'Home', group: 'navigation', aliases: ['Pos1', 'Début']},
  {code: 'End', defaultLabel: 'End', group: 'navigation', aliases: ['Ende', 'Fin']},
  {code: 'PageUp', defaultLabel: 'PgUp', group: 'navigation', aliases: ['Page Up']},
  {code: 'PageDown', defaultLabel: 'PgDn', group: 'navigation', aliases: ['Page Down']},
];

const functions: BaseKeyCode[] = [
  {code: 'Escape', defaultLabel: 'Esc', group: 'function', aliases: ['⎋', 'Échap']},
  ...Array.from({length: 24}, (_, index): BaseKeyCode => ({code: `F${index + 1}`, group: 'function'})),
  {code: 'PrintScreen', defaultLabel: 'PrtSc', group: 'function', aliases: ['Print Screen', 'SysRq']},
  {code: 'ScrollLock', defaultLabel: 'Scroll Lock', group: 'function'},
  {code: 'Pause', defaultLabel: 'Pause', group: 'function', aliases: ['Break']},
  {code: 'Fn', defaultLabel: 'Fn', group: 'function', aliases: ['Hardware function']},
  {code: 'FnLock', defaultLabel: 'Fn Lock', group: 'function', aliases: ['F Lock']},
];

const numpad: BaseKeyCode[] = [
  ...Array.from({length: 10}, (_, index): BaseKeyCode => ({
    code: `Numpad${index}`, defaultLabel: String(index), group: 'numpad', aliases: [`Keypad ${index}`],
  })),
  {code: 'NumLock', defaultLabel: 'Num Lock', group: 'numpad'},
  {code: 'NumpadEnter', defaultLabel: 'Enter', group: 'numpad', aliases: ['Numpad Return', 'Keypad Enter']},
  {code: 'NumpadAdd', defaultLabel: '+', group: 'numpad'},
  {code: 'NumpadSubtract', defaultLabel: '−', group: 'numpad', aliases: ['-', 'Numpad Minus']},
  {code: 'NumpadMultiply', defaultLabel: '×', group: 'numpad', aliases: ['*']},
  {code: 'NumpadDivide', defaultLabel: '÷', group: 'numpad', aliases: ['/']},
  {code: 'NumpadDecimal', defaultLabel: '.', group: 'numpad', aliases: ['Decimal separator']},
  {code: 'NumpadComma', defaultLabel: ',', group: 'numpad', aliases: ['ABNT C2', 'Thousands separator']},
  {code: 'NumpadEqual', defaultLabel: '=', group: 'numpad'},
  {code: 'NumpadHash', defaultLabel: '#', group: 'numpad'},
  {code: 'NumpadStar', defaultLabel: '*', group: 'numpad'},
  {code: 'NumpadParenLeft', defaultLabel: '(', group: 'numpad'},
  {code: 'NumpadParenRight', defaultLabel: ')', group: 'numpad'},
  ...['Backspace', 'Clear', 'ClearEntry', 'MemoryAdd', 'MemoryClear', 'MemoryRecall', 'MemoryStore',
    'MemorySubtract'].map((suffix): BaseKeyCode => ({code: `Numpad${suffix}`, group: 'numpad'})),
];

const media: BaseKeyCode[] = [
  {code: 'AudioVolumeUp', defaultLabel: 'Volume Up', group: 'media', aliases: ['VolumeUp']},
  {code: 'AudioVolumeDown', defaultLabel: 'Volume Down', group: 'media', aliases: ['VolumeDown']},
  {code: 'AudioVolumeMute', defaultLabel: 'Mute', group: 'media', aliases: ['VolumeMute']},
  {code: 'MediaPlayPause', defaultLabel: 'Play / Pause', group: 'media'},
  {code: 'MediaTrackNext', defaultLabel: 'Next Track', group: 'media'},
  {code: 'MediaTrackPrevious', defaultLabel: 'Previous Track', group: 'media'},
  {code: 'LaunchApp1', defaultLabel: 'Launch App 1', group: 'media', aliases: ['My Computer']},
  {code: 'LaunchApp2', defaultLabel: 'Launch App 2', group: 'media', aliases: ['Calculator']},
  ...['BrowserBack', 'BrowserFavorites', 'BrowserForward', 'BrowserHome', 'BrowserRefresh',
    'BrowserSearch', 'BrowserStop', 'Eject', 'LaunchMail', 'MediaSelect', 'MediaStop', 'Power',
    'Sleep', 'WakeUp'].map((code): BaseKeyCode => ({code, group: 'media'})),
];

const vendor: BaseKeyCode[] = [
  ...['Hyper', 'Super', 'Turbo', 'Abort', 'Resume', 'Suspend', 'BrightnessUp', 'BrightnessDown',
    'KeyboardLayoutSelect', 'MicrophoneMute', 'Unidentified'].map((code): BaseKeyCode => ({code, group: 'vendor'})),
];

export const baseKeyCodes: BaseKeyCode[] = [
  ...letters,
  ...digits,
  ...punctuation,
  ...modifiers,
  ...whitespace,
  ...editing,
  ...navigation,
  ...functions,
  ...numpad,
  ...media,
  ...intl,
  ...vendor,
];

export const baseKeyGroups: {id: BaseKeyGroup; label: string}[] = [
  {id: 'letters', label: 'Letters'},
  {id: 'digits', label: 'Digits'},
  {id: 'punctuation', label: 'Punctuation'},
  {id: 'modifiers', label: 'Modifiers'},
  {id: 'whitespace', label: 'Whitespace'},
  {id: 'editing', label: 'Editing'},
  {id: 'navigation', label: 'Navigation'},
  {id: 'function', label: 'Function'},
  {id: 'numpad', label: 'Numpad'},
  {id: 'media', label: 'Media'},
  {id: 'intl', label: 'International / IME'},
  {id: 'vendor', label: 'Vendor / special'},
];

export const baseKeyByCode = new Map(baseKeyCodes.map(k => [k.code, k]));

function normalizeSearch(value: string) {
  return value.normalize('NFKD').toLowerCase().replace(/\p{M}/gu, '').replace(/\s+/gu, '');
}

export function searchKeyCodes(query: string): BaseKeyCode[] {
  const search = normalizeSearch(query);
  if (!search) return baseKeyCodes.slice();
  const exact: BaseKeyCode[] = [];
  const partial: BaseKeyCode[] = [];
  for (const key of baseKeyCodes) {
    const terms = [key.code, key.defaultLabel ?? '', ...key.aliases ?? []].map(normalizeSearch);
    if (terms.includes(search)) exact.push(key);
    else if (terms.some(term => term.includes(search))) partial.push(key);
  }
  return [...exact, ...partial];
}
