// Base keyboard data © Unicode, Inc. See LICENSE-UNICODE.txt.
// https://www.unicode.org/cldr/cldr-aux/production/keyboards/windows/sk-t-k0-windows.xml
import type {KeyboardLayout, LogicalLayout} from '../../types.js';
import {isoPhysicalLayout} from '../../physicalLayouts/iso';
import data from './sk-sk-iso-windows.json';

export const skSkIsoWindows: KeyboardLayout = {
  id: 'sk-sk-iso-windows', label: "Slovak · ISO (Windows)",
  languageCode: 'sk-sk', language: "Slovak", os: 'windows',
  physical: isoPhysicalLayout,
  logical: data.logical as LogicalLayout,
  compositions: data.compositions,
};
