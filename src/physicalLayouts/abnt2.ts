import type {PhysicalLayout} from '../types.js';
import {desktopKeys} from './desktopKeys';
import {isoPhysicalLayout} from './iso';

const writingKeys = isoPhysicalLayout.definition.flatMap(key => {
  if (key.code === 'ShiftRight') {
    return [{code: 'IntlRo', row: key.row}, {...key, widthFactor: 1.75}];
  }
  if (key.code === 'AltRight') return [{...key, label: 'AltGr'}];
  return [{...key}];
});

export const abnt2PhysicalLayout: PhysicalLayout = {
  id: 'abnt2',
  label: 'ABNT2',
  definition: desktopKeys(writingKeys, true),
};
