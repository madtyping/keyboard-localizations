// Base keyboard data © Unicode, Inc. See LICENSE-UNICODE.txt.
// https://www.unicode.org/cldr/cldr-aux/production/keyboards/osx/ru-t-k0-osx.xml
import type {KeyboardLayout, LogicalLayout} from '../../types.js';
import {isoMacPhysicalLayout} from '../../physicalLayouts/isoMac';
import data from './ru-ru-iso-mac.json';

export const ruRuIsoMac: KeyboardLayout = {
  id: 'ru-ru-iso-mac', label: "Russian · ISO (macOS)",
  languageCode: 'ru-ru', language: "Russian", os: 'mac',
  physical: isoMacPhysicalLayout,
  logical: data.logical as LogicalLayout,
};
