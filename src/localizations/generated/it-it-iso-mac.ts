// Base keyboard data © Unicode, Inc. See LICENSE-UNICODE.txt.
// https://www.unicode.org/cldr/cldr-aux/production/keyboards/osx/it-t-k0-osx-extended.xml
import type {KeyboardLayout, LogicalLayout} from '../../types.js';
import {isoMacPhysicalLayout} from '../../physicalLayouts/isoMac';
import data from './it-it-iso-mac.json';

export const itItIsoMac: KeyboardLayout = {
  id: 'it-it-iso-mac', label: "Italian - Pro · ISO (macOS)",
  languageCode: 'it-it', language: "Italian", os: 'mac',
  physical: isoMacPhysicalLayout,
  logical: data.logical as LogicalLayout,
  compositions: data.compositions,
};
