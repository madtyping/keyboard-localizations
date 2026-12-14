// Base keyboard data © Unicode, Inc. See LICENSE-UNICODE.txt.
// https://www.unicode.org/cldr/cldr-aux/production/keyboards/windows/zh-t-k0-windows.xml
import type {KeyboardLayout, LogicalLayout} from '../../types.js';
import {ansiPhysicalLayout} from '../../physicalLayouts/ansi';
import data from './zh-cn-pinyin-ansi-windows.json';

export const zhCnPinyinAnsiWindows: KeyboardLayout = {
  id: 'zh-cn-pinyin-ansi-windows', label: "Chinese (Simplified, Mainland) - Pinyin · ANSI (Windows)",
  languageCode: 'zh-cn', language: "Chinese (Simplified)", os: 'windows',
  physical: ansiPhysicalLayout,
  logical: data.logical as LogicalLayout,
};
