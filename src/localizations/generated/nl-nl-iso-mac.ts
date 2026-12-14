// Base keyboard data © Unicode, Inc. See LICENSE-UNICODE.txt.
// https://www.unicode.org/cldr/cldr-aux/production/keyboards/osx/nl-t-k0-osx.xml
import type {KeyboardLayout, LogicalLayout} from '../../types.js';
import {isoMacPhysicalLayout} from '../../physicalLayouts/isoMac';
import data from './nl-nl-iso-mac.json';

export const nlNlIsoMac: KeyboardLayout = {
  id: 'nl-nl-iso-mac', label: "Dutch · ISO (macOS)",
  languageCode: 'nl-nl', language: "Dutch", os: 'mac',
  physical: isoMacPhysicalLayout,
  logical: data.logical as LogicalLayout,
  compositions: data.compositions,
};
