// Base keyboard data © Unicode, Inc. See LICENSE-UNICODE.txt.
// https://www.unicode.org/cldr/cldr-aux/production/keyboards/windows/it-t-k0-windows.xml
import type {KeyboardLayout, LogicalLayout} from '../../types.js';
import {isoPhysicalLayout} from '../../physicalLayouts/iso';
import data from './it-it-iso-windows.json';

export const itItIsoWindows: KeyboardLayout = {
  id: 'it-it-iso-windows', label: "Italian · ISO (Windows)",
  languageCode: 'it-it', language: "Italian", os: 'windows',
  physical: isoPhysicalLayout,
  logical: data.logical as LogicalLayout,
};
